import React, { useEffect, useState } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { CheckCircle, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import SEOHead from '../components/SEOHead';
import { motion, AnimatePresence } from 'framer-motion';
import { apiClient, invokeVercelFunction } from '../lib/apiClient';
import { CONTACT_EMAIL, getSiteUrl } from '../utils/siteConfig';

interface OrderDetails {
  order_number?: string;
  amount_total?: number;
  total_amount?: number;
  customer_email?: string;
  created_at?: string;
  payment_method?: string;
}

const SuccessPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { clearCart } = useCart();
  const [countdown, setCountdown] = useState(15);
  const sessionId = searchParams.get('session_id');
  const orderNumberParam = searchParams.get('order_number');
  const paymentMethodParam = searchParams.get('payment_method');
  const emailParam = searchParams.get('email');
  const totalParam = searchParams.get('total');
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(() => {
    if (orderNumberParam || emailParam || totalParam) {
      return {
        order_number: orderNumberParam || '',
        customer_email: emailParam || '',
        amount_total: totalParam ? parseFloat(totalParam) : undefined,
        payment_method: paymentMethodParam || 'cod',
        created_at: new Date().toISOString(),
      };
    }
    return null;
  });
  const [loading, setLoading] = useState(!orderNumberParam && Boolean(sessionId));
  const hasFetchedRef = React.useRef(false);

  const isCod = (orderDetails?.payment_method || paymentMethodParam) === 'cod';

  const copy =
    language === 'hu'
      ? {
          seoTitle: isCod ? 'Rendelés Megerősítve | Atomra Home Romania' : 'Sikeres Fizetés | Atomra Home Romania',
          seoDescription: 'Köszönjük a rendelésed! A megrendelésedet sikeresen rögzítettük.',
          loading: 'Rendelés adatainak betöltése...',
          headingCod: 'Rendelés megerősítve!',
          headingCard: 'Sikeres fizetés!',
          messageCod: 'Köszönjük a rendelést! Az utánvétes rendelésed sikeresen rögzítésre került.',
          messageCard: 'Köszönjük a vásárlást! A kártyás fizetésed sikeresen feldolgozásra került.',
          orderNumberLabel: 'Rendelésszám:',
          summaryTitle: 'Rendelés összefoglalója',
          totalLabel: 'Összesen:',
          dateLabel: 'Dátum:',
          emailLabel: 'Email:',
          paymentLabel: 'Fizetési mód:',
          paymentCod: 'Fizetés átvételkor (Utánvét)',
          paymentCard: 'Online bankkártyás fizetés',
          emailNoticeCod: 'A rendelésed rögzítettük. Hamarosan visszaigazoló emailt kapsz a részletekkel.',
          emailNoticeCard: 'Hamarosan visszaigazoló emailt kapsz a rendelésed részleteivel.',
          redirectingPrefix: 'Átirányítás a főoldalra',
          redirectingSuffix: 'másodperc múlva...',
          continueShopping: 'Vissza a főoldalra',
          exploreProducts: 'Termékek megtekintése',
          locale: 'hu-HU',
        }
      : language === 'en'
        ? {
            seoTitle: isCod ? 'Order Confirmed | Atomra Home Romania' : 'Payment Successful | Atomra Home Romania',
            seoDescription: 'Thank you for your order! Your purchase has been confirmed.',
            loading: 'Loading order details...',
            headingCod: 'Order Confirmed!',
            headingCard: 'Payment Successful!',
            messageCod: 'Thank you for your order! Your cash on delivery order was placed successfully.',
            messageCard: 'Thank you for your purchase! Your card payment has been processed successfully.',
            orderNumberLabel: 'Order Number:',
            summaryTitle: 'Order Summary',
            totalLabel: 'Total:',
            dateLabel: 'Date:',
            emailLabel: 'Email:',
            paymentLabel: 'Payment method:',
            paymentCod: 'Cash on Delivery (COD)',
            paymentCard: 'Online Card Payment',
            emailNoticeCod: 'Your order was recorded successfully. You will receive a confirmation email shortly.',
            emailNoticeCard: 'You will receive a confirmation email shortly with your order details.',
            redirectingPrefix: 'Redirecting to home page in',
            redirectingSuffix: 'seconds...',
            continueShopping: 'Back to Home',
            exploreProducts: 'Explore Products',
            locale: 'en-GB',
          }
        : {
            seoTitle: isCod ? 'Comandă Confirmată | Atomra Home Romania' : 'Plată Confirmată | Atomra Home Romania',
            seoDescription: 'Îți mulțumim pentru comandă! Comanda ta Atomra Home Romania a fost înregistrată cu succes.',
            loading: 'Se încarcă detaliile comenzii...',
            headingCod: 'Comandă confirmată!',
            headingCard: 'Plată finalizată cu succes!',
            messageCod: 'Îți mulțumim pentru comandă! Comanda ta cu plată la livrare (ramburs) a fost înregistrată cu succes.',
            messageCard: 'Îți mulțumim pentru achiziție! Plata cu cardul a fost procesată cu succes.',
            orderNumberLabel: 'Număr comandă:',
            summaryTitle: 'Rezumatul comenzii',
            totalLabel: 'Total:',
            dateLabel: 'Data:',
            emailLabel: 'Email:',
            paymentLabel: 'Metodă de plată:',
            paymentCod: 'Plată la livrare (Ramburs)',
            paymentCard: 'Plată cu cardul online',
            emailNoticeCod: 'Comanda a fost înregistrată cu succes. Vei primi în scurt timp un email de confirmare cu toate detaliile.',
            emailNoticeCard: 'Vei primi în scurt timp un email de confirmare cu detaliile comenzii tale.',
            redirectingPrefix: 'Redirecționare către pagina principală în',
            redirectingSuffix: 'secunde...',
            continueShopping: 'Înapoi acasă',
            exploreProducts: 'Vezi produsele',
            locale: 'ro-RO',
          };

  useEffect(() => {
    if (hasFetchedRef.current) return;
    hasFetchedRef.current = true;

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Clear cart once when reaching success page
    clearCart();

    const fetchData = async () => {
      try {
        if (sessionId) {
          setLoading(true);
          try {
            const data = await invokeVercelFunction<OrderDetails>('get-session-details', {
              body: { session_id: sessionId },
              timeoutMs: 12000,
            });

            if (data) {
              setOrderDetails(data);
            }
          } catch (error) {
            console.error('Error fetching session details:', error);
          }
        } else if (orderNumberParam) {
          try {
            const { data, error } = await apiClient
              .from('orders')
              .select('order_number,total_amount,customer_email,created_at,payment_method')
              .eq('order_number', orderNumberParam)
              .single();

            if (!error && data) {
              setOrderDetails((prev) => ({
                ...prev,
                ...data,
              }));
            }
          } catch (error) {
            console.error('Error fetching COD order details:', error);
          }
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [sessionId, orderNumberParam, clearCart]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate('/');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  const resolvedTotal =
    orderDetails?.amount_total !== undefined
      ? sessionId
        ? orderDetails.amount_total / 100
        : orderDetails.amount_total
      : orderDetails?.total_amount !== undefined
        ? orderDetails.total_amount
        : totalParam || '0';

  return (
    <>
      <SEOHead
        title={copy.seoTitle}
        description={copy.seoDescription}
        url={getSiteUrl('/success')}
        noindex={true}
      />

      <div className="luxury-page-bg luxury-floating-elements min-h-screen">
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-32 left-16 w-1 h-1 bg-slate-300/20 rounded-full animate-luxury-float"></div>
          <div className="absolute top-48 right-24 w-0.5 h-0.5 bg-slate-200/30 rounded-full animate-luxury-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-32 left-1/4 w-0.5 h-0.5 bg-slate-300/25 rounded-full animate-luxury-float" style={{ animationDelay: '4s' }}></div>
          <div className="absolute bottom-48 right-1/4 w-1 h-1 bg-slate-200/20 rounded-full animate-luxury-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="pt-40 sm:pt-44 md:pt-48 lg:pt-56 relative z-10">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: loading ? 0.7 : 1, scale: loading ? 0.95 : 1 }}
              transition={{ duration: 0.5 }}
              className="luxury-card p-8 sm:p-12 rounded-lg"
            >
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 20,
                  delay: 0.2,
                }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle size={40} className="text-green-600" />
              </motion.div>

              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-8"
                  >
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900 mx-auto mb-4"></div>
                    <p className="text-slate-600 font-light">{copy.loading}</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.h1
                      initial={{ opacity: 1, y: 0 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="text-3xl font-light text-slate-900 mb-4"
                    >
                      {isCod ? copy.headingCod : copy.headingCard}
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      className="text-slate-600 mb-8 font-light"
                    >
                      {isCod ? copy.messageCod : copy.messageCard}
                      {(orderDetails?.order_number || orderNumberParam) && (
                        <span className="block mt-2 text-sm font-medium text-slate-700">
                          {copy.orderNumberLabel}{' '}
                          <span className="font-bold">{orderDetails?.order_number || orderNumberParam}</span>
                        </span>
                      )}
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                      className="bg-slate-50 p-5 rounded-lg mb-8 text-left border border-slate-200 shadow-sm"
                    >
                      <h2 className="text-lg font-medium text-slate-900 mb-3 border-b border-slate-200 pb-2">
                        {copy.summaryTitle}
                      </h2>
                      <p className="text-sm text-slate-600 mb-2">
                        <span className="font-medium text-slate-800">{copy.totalLabel}</span> {resolvedTotal} Lei
                      </p>
                      <p className="text-sm text-slate-600 mb-2">
                        <span className="font-medium text-slate-800">{copy.dateLabel}</span>{' '}
                        {new Date(orderDetails?.created_at || Date.now()).toLocaleDateString(copy.locale)}
                      </p>
                      <p className="text-sm text-slate-600 mb-2">
                        <span className="font-medium text-slate-800">{copy.emailLabel}</span>{' '}
                        <span className="text-slate-900 font-semibold">
                          {orderDetails?.customer_email || emailParam || CONTACT_EMAIL}
                        </span>
                      </p>
                      <p className="text-sm text-slate-600">
                        <span className="font-medium text-slate-800">{copy.paymentLabel}</span>{' '}
                        {isCod ? copy.paymentCod : copy.paymentCard}
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-green-50 p-4 rounded-lg mb-8 border border-green-200"
              >
                <div className="flex items-center justify-center space-x-2 text-green-700">
                  <CheckCircle size={20} className="flex-shrink-0" />
                  <span className="font-light text-sm sm:text-base">
                    {isCod ? copy.emailNoticeCod : copy.emailNoticeCard}
                  </span>
                </div>
              </motion.div>

              {countdown > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="bg-blue-50 p-4 rounded-lg mb-8 border border-blue-200"
                >
                  <div className="flex items-center justify-center space-x-2 text-blue-700">
                    <span className="font-light text-sm sm:text-base">
                      {copy.redirectingPrefix} <strong>{countdown}</strong> {copy.redirectingSuffix}
                    </span>
                  </div>
                </motion.div>
              )}

              {!loading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                  <Link
                    to="/"
                    className="bg-slate-900 text-white px-8 py-3 font-light tracking-wide uppercase hover:bg-slate-800 transition-colors duration-300 rounded flex items-center justify-center space-x-2"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  >
                    <ArrowLeft size={18} strokeWidth={1.5} />
                    <span>{copy.continueShopping}</span>
                  </Link>

                  <Link
                    to="/toate-produsele"
                    className="border border-slate-300 text-slate-700 px-8 py-3 font-light tracking-wide uppercase hover:bg-slate-50 transition-colors duration-300 rounded flex items-center justify-center space-x-2"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  >
                    <ShoppingBag size={18} strokeWidth={1.5} />
                    <span>{copy.exploreProducts}</span>
                  </Link>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SuccessPage;

