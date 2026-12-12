import { lazy, Suspense, useEffect, useRef } from 'react';
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Nav from './components/layout/Nav.jsx';
import LazySection from './components/common/LazySection.jsx';
import ErrorBoundary from './components/common/ErrorBoundary.jsx';
import { AuthProvider } from './auth/AuthContext.tsx';
import ProtectedRoute from './auth/ProtectedRoute.tsx';
import LoadingSpinner from './components/common/LoadingSpinner.jsx';
import EnquiryDialog from './features/enquiry/EnquiryDialog.jsx';
import { EnquiryContext } from './features/enquiry/enquiry.js';
import { ToastProvider } from './context/ToastContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { RealEstateAccessProvider } from './features/realEstate/access/RealEstateAccessProvider.tsx';
import HomePage from './pages/HomePage.jsx';
import useReveal from './hooks/useReveal.js';
import HelpButton from './components/layout/HelpButton.jsx';
import { LOCAL_SLUGS } from './data/localSlugs.js';
import { initAnalytics, trackPageView } from './services/analytics.js';

// Every screen except the home page is its own chunk.
const pages = {
  Login: lazy(() => import('./pages/auth/LoginPage.tsx')),
  Register: lazy(() => import('./pages/auth/RegisterPage.jsx')),
  Forgot: lazy(() => import('./pages/auth/ForgotPasswordPage.jsx')),
  Reset: lazy(() => import('./pages/auth/ResetPasswordPage.jsx')),
  Profile: lazy(() => import('./pages/account/ProfilePage.jsx')),
  Workshops: lazy(() => import('./pages/workshops/WorkshopsPage.jsx')),
  WorkshopDetail: lazy(() => import('./pages/workshops/WorkshopDetailPage.jsx')),
  CampaignDetail: lazy(() => import('./pages/workshops/CampaignDetailPage.jsx')),
  Events: lazy(() => import('./pages/events/EventsPage.jsx')),
  Community: lazy(() => import('./pages/community/CommunityPage.jsx')),
  Learn: lazy(() => import('./pages/learn/LearnPage.jsx')),
  Article: lazy(() => import('./pages/learn/ArticlePage.jsx')),
  LearnWorkshop: lazy(() => import('./pages/learn/LearnWorkshopPage.jsx')),
  Heritage: lazy(() => import('./pages/heritage/HeritagePage.jsx')),
  ElderDiy: lazy(() => import('./pages/elderly/ElderDiyPage.jsx')),
  Incubator: lazy(() => import('./pages/incubator/IncubatorPage.jsx')),
  Studio: lazy(() => import('./pages/studio/DesignStudioPage.jsx')),
  DiyIdeas: lazy(() => import('./pages/ideas/DiyIdeasPage.jsx')),
  DiyIdea: lazy(() => import('./pages/ideas/DiyIdeaPage.jsx')),
  Transform: lazy(() => import('./pages/ideas/TransformPage.jsx')),
  TransformDetail: lazy(() => import('./pages/ideas/TransformDetailPage.jsx')),
  Local: lazy(() => import('./pages/local/LocalPage.jsx')),
  Search: lazy(() => import('./pages/search/SearchPage.jsx')),
  Gallery: lazy(() => import('./pages/gallery/GalleryPage.jsx')),
  Project: lazy(() => import('./pages/projects/ProjectPage.jsx')),
  Shop: lazy(() => import('./pages/shop/ShopPage.jsx')),
  Product: lazy(() => import('./pages/shop/ProductPage.jsx')),
  Cart: lazy(() => import('./pages/shop/CartPage.jsx')),
  Checkout: lazy(() => import('./pages/shop/CheckoutPage.jsx')),
  Contact: lazy(() => import('./pages/contact/ContactPage.jsx')),
  Admin: lazy(() => import('./pages/admin/AdminPage.jsx')),
  AdminViz: lazy(() => import('./pages/admin/AdminVisualizationsPage.jsx')),
  Membership: lazy(() => import('./pages/membership/MembershipPage.jsx')),
  Benefits: lazy(() => import('./pages/membership/BenefitsPage.jsx')),
  ImageGen: lazy(() => import('./pages/imageGenerator/ImageGeneratorPage.jsx')),
  Outdoor: lazy(() => import('./pages/sections/OutdoorPage.jsx')),
  Seniors: lazy(() => import('./pages/sections/SeniorsPage.jsx')),
  Kids: lazy(() => import('./pages/sections/KidsPage.jsx')),
  BuildTogether: lazy(() => import('./pages/sections/BuildTogetherPage.jsx')),
  NotFound: lazy(() => import('./pages/NotFoundPage.jsx')),
  // Isolated Real Estate module (src/features/realEstate); gated by GET /realestate/access.
  RealEstate: lazy(() => import('./features/realEstate/routes/realEstateRoutes.tsx')),
};
const loadFooter = () => import('./components/layout/Footer.jsx');
const WelcomeModal = lazy(() => import('./features/membership/WelcomeModal.jsx'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => { if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);
  return null;
}

// One page view per route change (path only: query strings can hold typed text). The short delay lets
// the page set its title first.
function PageViews() {
  const { pathname, search } = useLocation();
  useEffect(() => { initAnalytics(); }, []);
  useEffect(() => {
    const t = setTimeout(() => trackPageView(pathname, { search }), 400);
    return () => clearTimeout(t);
  }, [pathname]);
  return null;
}

function Layout() {
  useReveal();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ErrorBoundary inline name="menu"><Nav /></ErrorBoundary>
      <ErrorBoundary inline name="page">
        <Suspense fallback={<div className="page-loading"><LoadingSpinner size="lg" text="Loading…" /></div>}>
          <Outlet />
        </Suspense>
      </ErrorBoundary>
      <LazySection name="footer" anchor="contact" minHeight={420} load={loadFooter} />
      <HelpButton />
      <ErrorBoundary inline name="welcome"><Suspense fallback={null}><WelcomeModal /></Suspense></ErrorBoundary>
    </>
  );
}

const auth = (el, admin = false) => <ProtectedRoute admin={admin}>{el}</ProtectedRoute>;

export default function App() {
  const enquiry = useRef(null);
  const P = pages;
  return (
    <BrowserRouter>
      <AuthProvider>
      <RealEstateAccessProvider>
      <ToastProvider>
        <CartProvider>
          <EnquiryContext.Provider value={enquiry}>
            <ScrollToTop />
            <PageViews />
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="login" element={<P.Login />} />
                <Route path="register" element={<P.Register />} />
                <Route path="forgot-password" element={<P.Forgot />} />
                <Route path="reset-password" element={<P.Reset />} />
                <Route path="profile" element={auth(<P.Profile />)} />
                <Route path="my-designs" element={auth(<P.Profile tab="designs" />)} />
                <Route path="workshops" element={<P.Workshops />} />
                <Route path="outdoor" element={<P.Outdoor />} />
                <Route path="seniors" element={<P.Seniors />} />
                <Route path="kids" element={<P.Kids />} />
                <Route path="build-together" element={<P.BuildTogether />} />
                <Route path="workshops/:id" element={<P.WorkshopDetail />} />
                <Route path="campaigns/:id" element={<P.CampaignDetail />} />
                <Route path="events" element={<P.Events />} />
                <Route path="community" element={<P.Community />} />
                <Route path="learn" element={<P.Learn />} />
                <Route path="learn/workshops/:id" element={<P.LearnWorkshop />} />
                <Route path="learn/:slug" element={<P.Article />} />
                <Route path="heritage" element={<P.Heritage />} />
                <Route path="elderly-diy" element={<P.ElderDiy />} />
                <Route path="incubator" element={<P.Incubator />} />
                {/* Open to everyone: signed-out visitors use the Studio as guests (backend STUDIO_GUEST_ENABLED). */}
                <Route path="design-studio" element={<P.Studio />} />
                {/* DIY Ideas and Transform My Space: open to everyone; their buttons feed Design Studio. */}
                <Route path="diy-ideas" element={<P.DiyIdeas />} />
                <Route path="diy-ideas/:slug" element={<P.DiyIdea />} />
                <Route path="transform-my-space" element={<P.Transform />} />
                <Route path="transform-my-space/:slug" element={<P.TransformDetail />} />
                <Route path="weekend-transformations" element={<P.Gallery />} />
                {/* Local SEO pages: /pergola-design-bhubaneswar, /outdoor-living-odisha, ... */}
                {LOCAL_SLUGS.map(([slug]) => <Route key={slug} path={slug} element={<P.Local slug={slug} />} />)}
                <Route path="projects/:id" element={<P.Project />} />
                <Route path="shop" element={<P.Shop />} />
                <Route path="shop/:id" element={<P.Product />} />
                <Route path="cart" element={<P.Cart />} />
                <Route path="checkout" element={auth(<P.Checkout />)} />
                <Route path="search" element={<P.Search />} />
                <Route path="contact" element={<P.Contact />} />
                <Route path="admin" element={auth(<P.Admin />, true)} />
                <Route path="admin/ai-visualizations" element={auth(<P.AdminViz />, true)} />
                <Route path="membership" element={<P.Membership />} />
                <Route path="membership/benefits" element={auth(<P.Benefits />)} />
                <Route path="image-generator" element={auth(<P.ImageGen />)} />
                <Route path="real-estate/*" element={auth(<P.RealEstate />)} />
                <Route path="*" element={<P.NotFound />} />
              </Route>
            </Routes>
            <EnquiryDialog ref={enquiry} />
          </EnquiryContext.Provider>
        </CartProvider>
      </ToastProvider>
      </RealEstateAccessProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
