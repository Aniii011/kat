import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/context/theme-context";
import { AuthProvider } from "@/context/auth-context";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import ListingDetail from "@/pages/listing-detail";
import ThriftDrops from "@/pages/thrift-drops";
import Boards from "@/pages/boards";
import BoardDetail from "@/pages/board-detail";
import Cart from "@/pages/cart";
import Search from "@/pages/search";
import Me from "@/pages/me";
import Seller from "@/pages/seller";
import Admin from "@/pages/admin";
import AdminOrderDetail from "@/pages/admin-order-detail";
import ResetPassword from "@/pages/reset-password";
import BottomNav from "@/components/bottom-nav";
import AiAssistant from "@/components/ai-assistant";
import CookieBanner from "@/components/cookie-banner";
import FlyerBanner from "@/components/flyer-banner";
import AuthCallback from "@/pages/AuthCallback";
import SellerOrders from "@/pages/seller-orders";
import Store from "@/pages/store";
import Checkout from "@/pages/checkout";
import OrderConfirmation from "@/pages/order-confirmation";
import Orders from "@/pages/orders";
import WishlistPage from "@/pages/wishlist";
import WishlistAdd from "@/pages/wishlist-add";
import WishlistView from "@/pages/wishlist-view";
import MyGifts from "@/pages/my-gifts";
import ShopByStore from "@/pages/shop-by-store";
import Inbox from "@/pages/inbox";
import Reviews from "@/pages/reviews";
import Following from "@/pages/following";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import { initAnalytics, trackPageView } from "@/lib/analytics";
import { InstallPrompt } from "@/components/install-prompt";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/listing/:id" component={ListingDetail} />
      <Route path="/thrift-drops" component={ThriftDrops} />
      <Route path="/boards" component={Boards} />
      <Route path="/boards/:id" component={BoardDetail} />
      <Route path="/cart" component={Cart} />
      <Route path="/search" component={Search} />
      <Route path="/me" component={Me} />
      <Route path="/seller" component={Seller} />
      <Route path="/store/:sellerId" component={Store} />
      <Route path="/shop/:storeId" component={ShopByStore} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/order-confirmation" component={OrderConfirmation} />
      <Route path="/orders" component={Orders} />
      <Route path="/wishlists" component={WishlistPage} />
      <Route path="/wishlists/:id/add" component={WishlistAdd} />
      <Route path="/wishlist/:id" component={WishlistView} />
      <Route path="/my-gifts" component={MyGifts} />
      <Route path="/inbox" component={Inbox} />
      <Route path="/reviews" component={Reviews} />
      <Route path="/following" component={Following} />
      <Route path="/admin" component={Admin} />
      <Route path="/admin/orders/:id" component={AdminOrderDetail} />
      <Route path="/reset-password" component={ResetPassword} />
      <Route path="/auth/callback" component={AuthCallback} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      {/* Kept so the link already saved in Google Cloud (/term) doesn't 404 */}
      <Route path="/term" component={Terms} />
      <Route component={NotFound} />
    </Switch>
  );
}

// Routes that manage their own navigation and shouldn't show the
// buyer-facing bottom nav — it's confusing clutter on dashboard-style pages.
const HIDE_BOTTOM_NAV_PREFIXES = ["/seller", "/admin", "/checkout"];

// Starts every new page at the top, so a listing never opens scrolled down because the
// previous page was. The home page is left alone: it restores its own scroll position.
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    if (location === "/") return;
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

// Reports a GA page view on every client-side route change.
function AnalyticsTracker() {
  const [location] = useLocation();
  useEffect(() => {
    initAnalytics();
    trackPageView(location);
  }, [location]);
  return null;
}

function AppShell() {
  const [location] = useLocation();
  const hideBottomNav = HIDE_BOTTOM_NAV_PREFIXES.some((prefix) => location.startsWith(prefix));

  return (
    <>
      <AnalyticsTracker />
      <ScrollToTop />
      {!hideBottomNav && <BottomNav />}
      <main className="min-h-screen">
        <Router />
      </main>
      <AiAssistant />
      <InstallPrompt />
      <CookieBanner />
      <FlyerBanner />
      <Toaster />
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <WouterRouter>
              <AppShell />
            </WouterRouter>
          </TooltipProvider>
        </QueryClientProvider>
      </AuthProvider>
      <Analytics />
    </ThemeProvider>
  );
}

export default App;
