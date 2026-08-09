import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SearchModal from '@/components/SearchModal';
import PageTransition from '@/components/PageTransition';
import { useTheme } from '@/hooks/useTheme';
import Home from '@/pages/Home';
import AI from '@/pages/AI';
import Cloud from '@/pages/Cloud';
import Cybersecurity from '@/pages/Cybersecurity';
import WebDevelopment from '@/pages/WebDevelopment';
import FutureTech from '@/pages/FutureTech';
import Articles from '@/pages/Articles';
import ArticleDetail from '@/pages/ArticleDetail';
import Explorer from '@/pages/Explorer';
import QuizPage from '@/pages/QuizPage';
import About from '@/pages/About';
import NotFound from '@/pages/NotFound';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar theme={theme} onToggleTheme={toggleTheme} onOpenSearch={() => setSearchOpen(true)} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/ai" element={<PageTransition><AI /></PageTransition>} />
            <Route path="/cloud" element={<PageTransition><Cloud /></PageTransition>} />
            <Route path="/cybersecurity" element={<PageTransition><Cybersecurity /></PageTransition>} />
            <Route path="/web-development" element={<PageTransition><WebDevelopment /></PageTransition>} />
            <Route path="/future-tech" element={<PageTransition><FutureTech /></PageTransition>} />
            <Route path="/articles" element={<PageTransition><Articles /></PageTransition>} />
            <Route path="/articles/:id" element={<PageTransition><ArticleDetail /></PageTransition>} />
            <Route path="/explorer" element={<PageTransition><Explorer /></PageTransition>} />
            <Route path="/quiz" element={<PageTransition><QuizPage /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
