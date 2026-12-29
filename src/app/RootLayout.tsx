import { Suspense, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Footer } from '@/components/layout/Footer';
import { MobileNavigation } from '@/components/layout/MobileNavigation';
import { Navbar } from '@/components/layout/Navbar';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { BackToTop } from '@/components/ui/BackToTop';
import { CommandSearchModal } from '@/components/ui/CommandSearchModal';
import { FloatingContacts } from '@/components/ui/FloatingContacts';
import { InquiryModal } from '@/components/ui/InquiryModal';
import { OrderDispatchModal } from '@/components/ui/OrderDispatchModal';
import { ToastNotification } from '@/components/ui/ToastNotification';

function RouteLoader() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center bg-[#F5EFE6]">
      <div
        className="h-8 w-8 animate-spin rounded-full border-2 border-[#E2D5C4] border-t-[#A66B42]"
        role="status"
        aria-label="Loading page"
      />
    </div>
  );
}

export function RootLayout() {
  const { pathname } = useLocation();
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div
      className={`flex min-h-svh flex-col bg-[#F5EFE6] text-[#29251F] ${
        showAnnouncement ? 'has-announcement' : ''
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-[#26231F] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#FAF5ED]"
      >
        Skip to main content
      </a>
      <AnnouncementBar
        visible={showAnnouncement}
        onDismiss={() => setShowAnnouncement(false)}
      />
      <Navbar hasAnnouncement={showAnnouncement} />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<RouteLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <MobileNavigation />
      <CartDrawer />
      <CommandSearchModal />
      <OrderDispatchModal />
      <InquiryModal />
      <FloatingContacts />
      <BackToTop />
      <ToastNotification />
    </div>
  );
}
