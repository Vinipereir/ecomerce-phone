import { AnimatePresence, motion } from 'framer-motion';
import { Outlet } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { Footer } from './Footer';
import { Header } from './Header';
import { WhatsAppFloatingButton } from './WhatsAppFloatingButton';

export function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen text-white">
      <Header />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
