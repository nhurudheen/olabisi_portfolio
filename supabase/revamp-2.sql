-- Site revamp: ROGE services, ventures, ebook buy links and seed content

alter table public.ebooks add column if not exists purchase_url text;

-- ROGE services (admin managed, shown on /roge and the home page card)
create table if not exists public.roge_services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  price_label text,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.roge_services to anon, authenticated;
grant insert, update, delete on public.roge_services to authenticated;
grant all on public.roge_services to service_role;
alter table public.roge_services enable row level security;

drop policy if exists "anyone can read roge services" on public.roge_services;
create policy "anyone can read roge services" on public.roge_services for select to anon, authenticated using (true);
drop policy if exists "admins manage roge services" on public.roge_services;
create policy "admins manage roge services" on public.roge_services for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

drop trigger if exists roge_services_updated_at on public.roge_services;
create trigger roge_services_updated_at before update on public.roge_services
  for each row execute function public.set_updated_at();

-- Ventures (admin managed, shown on the home page)
create table if not exists public.ventures (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  description text,
  link_url text,
  link_label text,
  image_url text,
  is_flagship boolean not null default false,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.ventures to anon, authenticated;
grant insert, update, delete on public.ventures to authenticated;
grant all on public.ventures to service_role;
alter table public.ventures enable row level security;

drop policy if exists "anyone can read ventures" on public.ventures;
create policy "anyone can read ventures" on public.ventures for select to anon, authenticated using (true);
drop policy if exists "admins manage ventures" on public.ventures;
create policy "admins manage ventures" on public.ventures for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

drop trigger if exists ventures_updated_at on public.ventures;
create trigger ventures_updated_at before update on public.ventures
  for each row execute function public.set_updated_at();

-- Seed ROGE services when the table is empty
insert into public.roge_services (title, description, price_label, sort_order)
select v.title, v.description, v.price_label, v.sort_order
from (values
  ('AI Discovery Session', E'A 60-minute conversation about how your business uses AI or plans to, followed by a one-page summary of practical next steps.\nLength: 60 minutes, online\nYou get: a one-page summary of next steps', '60 minutes', 1),
  ('AI Awareness Training', E'Practical AI education for business owners, teams and professionals: AI basics, generative versus agentic AI, common risks and responsible use.\nLeadership briefing: 60 minutes\nTeam session: 90 minutes, up to 20 people', '60 or 90 minutes', 2),
  ('Responsible AI Workshop', E'An interactive session for organisations introducing AI: identifying use cases, understanding risks, human oversight and basic governance practices.\nShort workshop: 90 minutes, up to 20 people\nHalf day: up to 15 people', '90 minutes or half day', 3),
  ('AI Governance Review (ROGE Check)', E'A structured advisory review of one AI tool or agent against the four ROGE questions, with a scorecard and what to fix first.\nScope: one AI tool or agent\nDelivered in: 10 working days', '10 working days', 4)
) as v(title, description, price_label, sort_order)
where not exists (select 1 from public.roge_services);

-- Seed ventures when the table is empty
insert into public.ventures (name, role, description, link_url, link_label, is_flagship, sort_order)
select v.name, v.role, v.description, v.link_url, v.link_label, v.is_flagship, v.sort_order
from (values
  ('ROGE', 'Founder', 'My AI governance and assurance practice. ROGE helps organisations adopt AI tools and agents safely, through training, reviews and practical governance.', '/roge', 'Visit ROGE', true, 1),
  ('Gidira', 'Founder', 'A home for trustworthy, reliable vendors in Nigeria. 700+ businesses joined in its first month.', 'https://gidira.com/', 'Visit gidira.com', false, 2),
  ('Big Career Network', 'Co-founder', 'A career community for professionals who want to grow with intention.', null, null, false, 3),
  ('Lamp & Light 2027', 'Author', '365 King James verses, one for every day of the year. A Kindle ebook.', '/shop', 'See the book', false, 4)
) as v(name, role, description, link_url, link_label, is_flagship, sort_order)
where not exists (select 1 from public.ventures);

-- Seed the 2027 Bible verse ebook. It sells on Amazon, so it has a buy link and no cart button.
insert into public.ebooks (title, slug, subtitle, description, price, is_free, category, purchase_url)
select 'Lamp & Light 2027',
       'lamp-and-light-2027',
       '365 King James verses for every day of the year',
       'A daily devotional with 365 King James verses, one for every day of the year, with a short reflection for each day and twelve monthly themes. Kindle ebook.',
       0,
       false,
       'faith',
       'https://www.amazon.co.uk/s?k=Lamp+%26+Light+2027+Olabisi+Olaigbe'
where not exists (select 1 from public.ebooks where slug = 'lamp-and-light-2027');
