import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, ArrowLeft } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { getSiteUrl } from '../utils/siteConfig';

const CancelPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/cart?step=payment&payment_status=failed', { replace: true });
  }, [navigate]);

  return (
    <>
      <SEOHead
        title="Redirecționare către checkout | Atomra Home Romania"
        description="Plata cu cardul nu a fost finalizată. Te redirecționăm automat către checkout pentru a alege plata la livrare sau o nouă încercare cu cardul."
        url={getSiteUrl('/cancel')}
        noindex={true}
      />

      <div className="luxury-page-bg min-h-screen pt-40 sm:pt-44">
        <div className="max-w-xl mx-auto px-3 sm:px-6 py-16 text-center">
          <div className="luxury-card p-5 sm:p-10 rounded-lg">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <CreditCard size={30} className="text-amber-700" />
            </div>
            <h1 className="text-2xl font-light text-slate-900 mb-3">
              Te redirecționăm către checkout...
            </h1>
            <p className="text-slate-600 mb-6 font-light text-sm sm:text-base">
              Plata cu cardul nu a fost finalizată și nu a fost retrasă nicio sumă. Poți alege imediat plata la livrare (ramburs) sau poți încerca din nou cu cardul.
            </p>
            <Link
              to="/cart?step=payment&payment_status=failed"
              className="inline-flex items-center justify-center space-x-2 bg-slate-900 text-white px-7 py-3 font-light tracking-wide uppercase hover:bg-slate-800 transition-colors rounded"
            >
              <ArrowLeft size={16} strokeWidth={1.5} />
              <span>Înapoi la metodele de plată</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default CancelPage;

