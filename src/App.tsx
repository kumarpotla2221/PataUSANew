import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Events from './pages/Events';
import Programs from './pages/Programs';
import Foundation from './pages/Foundation';
import Membership from './pages/Membership';
import Contact from './pages/Contact';

type Page = 'home' | 'about' | 'events' | 'programs' | 'foundation' | 'membership' | 'contact';

/** Width of the Figma frame the desktop layout is built at. */
const DESIGN_WIDTH = 1440;
/** Below this width the responsive (stacked) layout takes over instead of scaling. */
const SCALE_FROM = 1024;

/**
 * Scales the 1440px desktop design to fill the viewport, so it looks the same on a
 * 1280px laptop and a 1920px monitor instead of being clipped or appearing zoomed out.
 */
function useDesignScale() {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const update = () => {
      const w = document.documentElement.clientWidth;
      setScale(w >= SCALE_FROM ? w / DESIGN_WIDTH : 1);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return scale;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const scale = useDesignScale();

  const navigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'about': return <About onNavigate={navigate} />;
      case 'events': return <Events onNavigate={navigate} />;
      case 'programs': return <Programs onNavigate={navigate} />;
      case 'foundation': return <Foundation onNavigate={navigate} />;
      case 'membership': return <Membership onNavigate={navigate} />;
      case 'contact': return <Contact onNavigate={navigate} />;
      default: return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div
      className="flex flex-col min-h-screen"
      // zoom also scales vh, so divide it back out to keep "at least one screen tall"
      style={scale !== 1 ? { zoom: scale, minHeight: `${100 / scale}vh` } : undefined}
    >
      <Header currentPage={currentPage} onNavigate={navigate} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
