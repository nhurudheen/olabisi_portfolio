import { Routes, Route, useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { CartProvider } from "./lib/cart";
import { AuthProvider } from "./lib/auth";
import { Toaster } from "@/components/ui/sonner";
import HomePage from "./routes/index";
import RogePage from "./routes/roge";
import AboutPage from "./routes/about";
import ShopPage from "./routes/shop";
import BlogPage from "./routes/blog";
import BlogPostPage from "./routes/blog-post";
import PrivacyPage from "./routes/privacy";
import ContactPage from "./routes/contact";
import CheckoutPage from "./routes/checkout";
import AdminLogin from "./routes/admin/login";
import AdminLayout from "./components/admin/admin-layout";
import AdminProtected from "./components/admin/protected-route";
import AdminDashboard from "./routes/admin/dashboard";
import AdminOrders from "./routes/admin/orders";
import AdminServices from "./routes/admin/services";
import AdminMeetings from "./routes/admin/meetings";
import AdminEbooks from "./routes/admin/ebooks";
import AdminMessages from "./routes/admin/messages";
import AdminProfile from "./routes/admin/profile";
import AdminVentures from "./routes/admin/ventures";
import AdminRogeServices from "./routes/admin/roge-services";
import AdminBlog from "./routes/admin/blog";
import AdminSubscribers from "./routes/admin/subscribers";
import PaymentSuccess from "./routes/payment-success";
import PaymentCancel from "./routes/payment-cancel";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const t = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return () => window.clearTimeout(t);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <p className="mt-4 text-muted-foreground">The page you're looking for doesn't exist.</p>
        <Link to="/" className="mt-6 inline-flex bg-gold text-primary-foreground font-semibold text-xs tracking-[0.16em] uppercase px-6 py-3">
          Go home
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ScrollToTop />
        <Toaster richColors position="top-right" />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/roge" element={<RogePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-cancel" element={<PaymentCancel />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <AdminProtected>
                <AdminLayout />
              </AdminProtected>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="services" element={<AdminServices />} />
            <Route path="roge-services" element={<AdminRogeServices />} />
            <Route path="ventures" element={<AdminVentures />} />
            <Route path="blog" element={<AdminBlog />} />
            <Route path="subscribers" element={<AdminSubscribers />} />
            <Route path="meetings" element={<AdminMeetings />} />
            <Route path="ebooks" element={<AdminEbooks />} />
            <Route path="messages" element={<AdminMessages />} />
            <Route path="profile" element={<AdminProfile />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
}
