import { useEffect, useState } from 'react';
import Header from '@/components/Header';

const Vitrine = () => {
  const [iframeHeight, setIframeHeight] = useState(0);

  useEffect(() => {
    const calculateHeight = () => {
      // Header: 80px, Badge: 63px
      const height = window.innerHeight - 80 - 63;
      setIframeHeight(height);
    };

    calculateHeight();
    window.addEventListener('resize', calculateHeight);

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('resize', calculateHeight);
      document.body.style.overflow = '';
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

      {/* Badge MonteSite - 63px */}
      <div 
        id="montesite-footer-badge-vitrine"
        className="w-full"
        style={{ height: '63px' }}
      />
    </div>
  );
};

export default Vitrine;
