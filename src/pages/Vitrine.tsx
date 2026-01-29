import { useEffect, useState } from 'react';
import Header from '@/components/Header';

const Vitrine = () => {
  const [iframeHeight, setIframeHeight] = useState(0);

  useEffect(() => {
    const calculateHeight = () => {
      // Header: 80px only (no badge)
      const height = window.innerHeight - 80;
      setIframeHeight(height);
    };

    calculateHeight();
    window.addEventListener('resize', calculateHeight);

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    // Hide MonteSite badge on this page
    const badge = document.getElementById('montesite-footer-badge');
    if (badge) {
      badge.style.display = 'none';
    }

    return () => {
      window.removeEventListener('resize', calculateHeight);
      document.body.style.overflow = '';
      // Restore badge when leaving the page
      if (badge) {
        badge.style.display = '';
      }
    };
  }, []);

  return (
    <div className="h-screen w-full overflow-hidden">
      <Header />
      
      {/* Main Content - Iframe */}
      <main 
        className="w-full"
        style={{ 
          marginTop: '80px',
          height: `${iframeHeight}px`
        }}
      >
        <iframe
          src="https://generalmateriaiseletricos.egestor.com.br/vitrine/"
          className="w-full border-none"
          style={{ height: '100%' }}
          title="Vitrine de Produtos - General Materiais Elétricos"
        />
      </main>
    </div>
  );
};

export default Vitrine;
