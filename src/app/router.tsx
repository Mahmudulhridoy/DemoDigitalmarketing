import { createBrowserRouter } from 'react-router-dom';
import { RouteErrorBoundary } from '@/components/ui/RouteErrorBoundary';
import AboutPage from '@/pages/AboutPage';
import BlogPage from '@/pages/BlogPage';
import BlogPostPage from '@/pages/BlogPostPage';
import CartPage from '@/pages/CartPage';
import CatalogPage from '@/pages/CatalogPage';
import CategoriesPage from '@/pages/CategoriesPage';
import ContactPage from '@/pages/ContactPage';
import FAQPage from '@/pages/FAQPage';
import FeedbackPage from '@/pages/FeedbackPage';
import HomePage from '@/pages/HomePage';
import LegalPage from '@/pages/LegalPage';
import NotFoundPage from '@/pages/NotFoundPage';
import ProductPage from '@/pages/ProductPage';
import ServiceDetailPage from '@/pages/ServiceDetailPage';
import ServicesPage from '@/pages/ServicesPage';
import { RootLayout } from './RootLayout';

/**
 * All lightweight page routes are bundled together so navigating between Home,
 * Catalog, Product, Blog, Reviews, FAQ, About, and Contact is instant and can
 * never fail with "Failed to fetch dynamically imported module" after deploys.
 * Heavy 3D Three.js code (PendulumScene) remains lazy-loaded inside PendulumHero.
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'catalog', element: <CatalogPage /> },
      { path: 'product/:slug', element: <ProductPage /> },
      { path: 'categories', element: <CategoriesPage /> },
      { path: 'categories/:slug', element: <CategoriesPage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'services/:slug', element: <ServiceDetailPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'blog', element: <BlogPage /> },
      { path: 'blog/:slug', element: <BlogPostPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'faq', element: <FAQPage /> },
      { path: 'feedback', element: <FeedbackPage /> },
      { path: 'reviews', element: <FeedbackPage /> },
      { path: 'terms', element: <LegalPage kind="terms" /> },
      { path: 'privacy', element: <LegalPage kind="privacy" /> },
      { path: 'refund', element: <LegalPage kind="refund" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
