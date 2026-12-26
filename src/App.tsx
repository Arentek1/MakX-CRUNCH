import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import type { FlavourId } from './data/catalog';
import {
  auth,
  checkIsAdminUser,
  OWNER_EMAIL,
  signInWithGoogle,
  signOutUser,
  testConnection,
} from './lib/firebase';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { InquiriesDrawer } from './components/InquiriesDrawer';
import { Navbar, type PageRoute } from './components/Navbar';
import { Toast, type ToastState } from './components/Toast';
import { FlavoursPage } from './pages/FlavoursPage';
import { HomePage } from './pages/HomePage';
import { StoryGalleryPage } from './pages/StoryGalleryPage';

function readInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'flavours' || hash === 'story') return hash;
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(readInitialRoute);
  const [selectedFlavour, setSelectedFlavour] = useState<FlavourId>('hot-shot');
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [inquiriesOpen, setInquiriesOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const notify = useCallback((kind: 'success' | 'error', message: string) => {
    setToast({ id: Date.now(), kind, message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      void checkIsAdminUser(currentUser).then((allowed) => {
        setIsAdmin(allowed);
        setAuthReady(true);
      });
    });
    return unsub;
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'home' || hash === 'flavours' || hash === 'story') {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((page: PageRoute) => {
    setActivePage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectFlavourFromHome = useCallback((flavourId: FlavourId) => {
    setSelectedFlavour(flavourId);
    setActivePage('flavours');
    window.location.hash = 'flavours';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleInquire = useCallback(() => {
    const scrollToForm = () => {
      const el = document.getElementById('inquire');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    if (activePage !== 'home') {
      setActivePage('home');
      window.location.hash = 'inquire';
      window.setTimeout(scrollToForm, 120);
    } else {
      scrollToForm();
    }
  }, [activePage]);

  const handleSignIn = useCallback(async () => {
    try {
      const signedIn = await signInWithGoogle();
      const allowed = await checkIsAdminUser(signedIn);
      setIsAdmin(allowed);
      if (allowed) {
        notify('success', 'Signed in as MakX CRUNCH brand owner.');
      } else {
        notify(
          'error',
          `Signed in, but only ${OWNER_EMAIL} (or an authorized admin) can upload photos or read inquiries.`,
        );
      }
    } catch {
      notify('error', 'Google sign-in was cancelled or blocked.');
    }
  }, [notify]);

  const handleSignOut = useCallback(async () => {
    try {
      await signOutUser();
      setIsAdmin(false);
      setInquiriesOpen(false);
      notify('success', 'Signed out.');
    } catch {
      notify('error', 'Could not sign out right now.');
    }
  }, [notify]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#0B0B0D] text-[#F5F5F2]">
        <Navbar
          activePage={activePage}
          onNavigate={navigate}
          onInquire={handleInquire}
        />

        <main className="flex-1">
          {activePage === 'home' && (
            <HomePage
              onNavigate={navigate}
              onSelectFlavour={handleSelectFlavourFromHome}
              onInquirySuccess={(msg) => notify('success', msg)}
            />
          )}

          {activePage === 'flavours' && (
            <FlavoursPage
              selectedFlavour={selectedFlavour}
              onSelectFlavour={setSelectedFlavour}
              onInquire={handleInquire}
            />
          )}

          {activePage === 'story' && (
            <StoryGalleryPage
              isAdmin={isAdmin}
              authReady={authReady}
              isSignedIn={Boolean(user)}
              onSignIn={() => void handleSignIn()}
              onOpenInquiries={() => setInquiriesOpen(true)}
              onNotify={notify}
            />
          )}
        </main>

        <Footer
          onNavigate={navigate}
          onInquire={handleInquire}
          user={user}
          isAdmin={isAdmin}
          onSignIn={() => void handleSignIn()}
          onSignOut={() => void handleSignOut()}
          onOpenInquiries={() => setInquiriesOpen(true)}
        />

        <InquiriesDrawer
          open={inquiriesOpen && isAdmin}
          onClose={() => setInquiriesOpen(false)}
          onNotify={notify}
        />

        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </ErrorBoundary>
  );
}
