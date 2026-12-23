-- Add the Faith category for ebooks (run this on its own before the next migration)
alter type public.category_type add value if not exists 'faith';
