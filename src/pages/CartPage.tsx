import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext'; 
import { useStripe } from '../context/StripeContext';
import { apiClient, invokeVercelFunction } from '../lib/apiClient';
import SEOHead from '../components/SEOHead';
import { ShoppingCart, Plus, Minus, CreditCard, Truck, ArrowLeft, ArrowRight, Check, ShieldCheck, User, Trash2, Lock, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAssetPath } from '../utils/assetPath';
import { getPlaceholderImage, normalizeImageSource } from '../utils/imageSources';
import { getSiteUrl } from '../utils/siteConfig';

const { useMemo } = React;

type CustomerDetails = {
  name: string;
  email: string;
  phone: string;
  address: string;
  county: string;
  city: string;
  postalCode: string;
};

const CUSTOMER_DETAILS_STORAGE_KEY = 'atomra_saved_customer_details_v1';
const CUSTOMER_NOTES_STORAGE_KEY = 'atomra_saved_customer_notes_v1';

const loadSavedCustomerDetails = (): CustomerDetails => {
  try {
    const saved = localStorage.getItem(CUSTOMER_DETAILS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        name: typeof parsed.name === 'string' ? parsed.name : '',
        email: typeof parsed.email === 'string' ? parsed.email : '',
        phone: typeof parsed.phone === 'string' ? parsed.phone : '',
        address: typeof parsed.address === 'string' ? parsed.address : '',
        county: typeof parsed.county === 'string' ? parsed.county : '',
        city: typeof parsed.city === 'string' ? parsed.city : '',
        postalCode: typeof parsed.postalCode === 'string' ? parsed.postalCode : '',
      };
    }
  } catch {
    // Ignore storage read errors in restricted browsing contexts
  }
  return {
    name: '',
    email: '',
    phone: '',
    address: '',
    county: '',
    city: '',
    postalCode: '',
  };
};

const saveCustomerDetails = (details: CustomerDetails) => {
  try {
    localStorage.setItem(CUSTOMER_DETAILS_STORAGE_KEY, JSON.stringify(details));
  } catch {
    // Ignore storage quota/access errors
  }
};

const loadSavedNotes = (): string => {
  try {
    return localStorage.getItem(CUSTOMER_NOTES_STORAGE_KEY) || '';
  } catch {
    return '';
  }
};

const saveNotes = (notes: string) => {
  try {
    localStorage.setItem(CUSTOMER_NOTES_STORAGE_KEY, notes);
  } catch {
    // Ignore storage quota/access errors
  }
};

type DetailsStepProps = {
  initialDetails: CustomerDetails;
  initialNotes: string;
  onBack: () => void;
  onContinue: (details: CustomerDetails, nextNotes: string) => void;
};

const DetailsStep = React.memo(({ initialDetails, initialNotes, onBack, onContinue }: DetailsStepProps) => {
  const saved = useMemo(() => loadSavedCustomerDetails(), []);
  const [draftDetails, setDraftDetails] = useState<CustomerDetails>(() => ({
    name: initialDetails.name || saved.name,
    email: initialDetails.email || saved.email,
    phone: initialDetails.phone || saved.phone,
    address: initialDetails.address || saved.address,
    county: initialDetails.county || saved.county,
    city: initialDetails.city || saved.city,
    postalCode: initialDetails.postalCode || saved.postalCode,
  }));
  const [draftNotes, setDraftNotes] = useState(() => initialNotes || loadSavedNotes());

  const updateField = (field: keyof CustomerDetails, value: string) => {
    setDraftDetails((current) => {
      const updated = {
        ...current,
        [field]: value,
      };
      saveCustomerDetails(updated);
      return updated;
    });
  };

  const isValid =
    draftDetails.name.trim().length > 0 &&
    draftDetails.email.trim().length > 0 &&
    draftDetails.phone.trim().length > 0 &&
    draftDetails.address.trim().length > 0 &&
    draftDetails.county.trim().length > 0 &&
    draftDetails.city.trim().length > 0;

  return (
    <div className="max-w-2xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
      <div className="flex items-center mb-6 sm:mb-8">
        <button
          onClick={onBack}
          className="mr-4 p-2 rounded-full hover:bg-slate-100 transition-colors"
          aria-label="Înapoi la coș"
        >
          <ArrowLeft className="w-5 h-5 text-slate-600" strokeWidth={1.5} />
        </button>
        <h1 className="text-2xl sm:text-3xl font-light text-slate-900">Detalii de livrare</h1>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-slate-100">
        <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Nume complet *
            </label>
            <input
              type="text"
              value={draftDetails.name}
              onChange={(e) => updateField('name', e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-md focus:ring-1 focus:ring-slate-400 focus:border-slate-400 font-light text-slate-800"
              required
              placeholder="Numele și prenumele"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              value={draftDetails.email}
              onChange={(e) => updateField('email', e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-md focus:ring-1 focus:ring-slate-400 focus:border-slate-400 font-light text-slate-800"
              required
              placeholder="Adresa de email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Telefon *
            </label>
            <input
              type="tel"
              value={draftDetails.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-md focus:ring-1 focus:ring-slate-400 focus:border-slate-400 font-light text-slate-800"
              required
              placeholder="ex: 0751 801 025"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Adresa *
            </label>
            <input
              type="text"
              value={draftDetails.address}
              onChange={(e) => updateField('address', e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-md focus:ring-1 focus:ring-slate-400 focus:border-slate-400 font-light text-slate-800"
              required
              placeholder="Strada, numărul, blocul, apartamentul"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Județ *
              </label>
              <input
                type="text"
                value={draftDetails.county}
                onChange={(e) => updateField('county', e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-md focus:ring-1 focus:ring-slate-400 focus:border-slate-400 font-light text-slate-800"
                required
                placeholder="ex: Satu Mare, Cluj"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Localitate / Oraș *
              </label>
              <input
                type="text"
                value={draftDetails.city}
                onChange={(e) => updateField('city', e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-md focus:ring-1 focus:ring-slate-400 focus:border-slate-400 font-light text-slate-800"
                required
                placeholder="Localitatea"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Cod poștal
              </label>
              <input
                type="text"
                value={draftDetails.postalCode}
                onChange={(e) => updateField('postalCode', e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-md focus:ring-1 focus:ring-slate-400 focus:border-slate-400 font-light text-slate-800"
                placeholder="ex: 440120"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Notițe pentru comandă (opțional)
            </label>
            <textarea
              value={draftNotes}
              onChange={(e) => {
                const val = e.target.value;
                setDraftNotes(val);
                saveNotes(val);
              }}
              rows={3}
              className="w-full px-4 py-3 border border-slate-200 rounded-md focus:ring-1 focus:ring-slate-400 focus:border-slate-400 font-light text-slate-800"
              placeholder="Instrucțiuni speciale de livrare..."
            />
          </div>
        </form>

        <div className="flex items-center space-x-3 mt-6 p-4 bg-emerald-50/90 rounded-md border border-emerald-100 text-emerald-900">
          <Check size={18} className="flex-shrink-0 text-emerald-600" strokeWidth={2} />
          <p className="text-sm font-light leading-relaxed">
            Datele tale sunt salvate automat în siguranță pe dispozitivul tău. Dacă părăsești pagina sau navighezi în magazin, datele rămân completate!
          </p>
        </div>

        <button
          onClick={() => {
            if (isValid) {
              onContinue(draftDetails, draftNotes);
            } else {
              alert('Te rugăm să completezi toate câmpurile obligatorii marcate cu *');
            }
          }}
          disabled={!isValid}
          className="w-full mt-6 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3 sm:py-4 rounded-md font-light tracking-wide uppercase transition-colors duration-300 flex items-center justify-center space-x-2"
        >
          <span>Continuă către plată</span>
          <ArrowRight size={16} strokeWidth={1.5} />
        </button>

        <div className="mt-4">
          <button
            onClick={onBack}
            className="w-full text-center py-2 text-slate-600 hover:text-slate-900 font-light transition-colors"
          >
            Înapoi la coș
          </button>
        </div>
      </div>
    </div>
  );
});

const CartPage = () => {
  const { state, removeItem, updateQuantity, clearCart, closeCart } = useCart();
  const { language } = useLanguage();
  const { isStripeEnabled } = useStripe();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialSavedDetails = useMemo(() => loadSavedCustomerDetails(), []);
  const hasSavedDeliveryDetails = Boolean(
    initialSavedDetails.name.trim() &&
      initialSavedDetails.email.trim() &&
      initialSavedDetails.phone.trim() &&
      initialSavedDetails.address.trim() &&
      initialSavedDetails.city.trim(),
  );

  const requestedStep = searchParams.get('step');
  const paymentStatusParam = searchParams.get('payment_status');

  const [step, setStep] = useState<'cart' | 'details' | 'payment' | 'confirmation'>(() => {
    if (state.items.length > 0 && (requestedStep === 'payment' || paymentStatusParam === 'failed' || paymentStatusParam === 'cancelled')) {
      return hasSavedDeliveryDetails ? 'payment' : 'details';
    }
    return 'cart';
  });
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>(() => initialSavedDetails);
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [paymentError, setPaymentError] = useState<string | null>(() => {
    if (paymentStatusParam === 'failed' || paymentStatusParam === 'cancelled') {
      return language === 'hu'
        ? 'A kártyás fizetés nem fejeződött be, és nem történt levonás. Választhatod az utánvétes (készpénzes/kártyás átvételkor) fizetést, vagy megpróbálhatod újra a kártyás fizetést.'
        : language === 'en'
          ? 'Your card payment was not completed and no amount was charged. You can choose Cash on Delivery or try card payment again.'
          : 'Plata cu cardul nu a fost finalizată și nu a fost retrasă nicio sumă. Poți alege Plata la livrare (Ramburs) sau poți încerca din nou plata cu cardul.';
    }
    return null;
  });
  const [notes, setNotes] = useState(() => loadSavedNotes());
  const [loading, setLoading] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const isSubmittingRef = React.useRef(false);

  const subtotalAmount = useMemo(
    () =>
      state.items.reduce((total, item) => {
        const numericPrice = Number.parseFloat(String(item.price).replace(/[^\d.]/g, '')) || 0;
        return total + numericPrice * item.quantity;
      }, 0),
    [state.items],
  );
  const shippingCost = subtotalAmount > 149 ? 0 : 25;
  const totalAmount = subtotalAmount + shippingCost;

  // Handle return from failed/cancelled Stripe payment and clean query params
  useEffect(() => {
    if (requestedStep === 'payment' || paymentStatusParam === 'failed' || paymentStatusParam === 'cancelled') {
      if (state.items.length > 0) {
        setStep(hasSavedDeliveryDetails ? 'payment' : 'details');
      }
      if (paymentStatusParam === 'failed' || paymentStatusParam === 'cancelled') {
        setPaymentError(
          language === 'hu'
            ? 'A kártyás fizetés nem fejeződött be, és nem történt levonás. Választhatod az utánvétes (készpénzes/kártyás átvételkor) fizetést, vagy megpróbálhatod újra a kártyás fizetést.'
            : language === 'en'
              ? 'Your card payment was not completed and no amount was charged. You can choose Cash on Delivery or try card payment again.'
              : 'Plata cu cardul nu a fost finalizată și nu a fost retrasă nicio sumă. Poți alege Plata la livrare (Ramburs) sau poți încerca din nou plata cu cardul.',
        );
      }
      navigate('/cart', { replace: true });
    }
  }, [hasSavedDeliveryDetails, language, navigate, paymentStatusParam, requestedStep, state.items.length]);
  
  // Close the cart drawer once when CartPage mounts
  useEffect(() => {
    closeCart();
  }, [closeCart]);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [step]);

  const generateOrderNumber = () => {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `ORD-${timestamp}-${random}`;
  };

  const withTimeout = async <T,>(promise: Promise<T>, timeoutMs: number, message: string): Promise<T> => {
    return Promise.race([
      promise,
      new Promise<T>((_, reject) => {
        window.setTimeout(() => reject(new Error(message)), timeoutMs);
      }),
    ]);
  };

  const sanitizeCustomerDetails = () => ({
    name: customerDetails.name.trim(),
    email: customerDetails.email.trim(),
    phone: customerDetails.phone.trim(),
    address: customerDetails.address.trim(),
    county: customerDetails.county.trim(),
    city: customerDetails.city.trim(),
    postalCode: customerDetails.postalCode.trim() || '000000',
  });

  const formatCityWithCounty = (city: string, county: string) =>
    county ? `${city}, jud. ${county}` : city;

  const sanitizeOrderItems = () =>
    state.items.map((item) => ({
      id: String(item.id),
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: item.quantity,
      category: item.category,
    }));

  const requestStripeCheckoutUrl = async (payload: {
    line_items: Array<{
      price_id: string;
      quantity: number;
    }>;
    customer_email: string;
  }) => {
    const parsedBody = await invokeVercelFunction<{ url?: string; error?: string; message?: string }>(
      'stripe-checkout',
      {
        body: payload,
        timeoutMs: 12000,
      },
    );

    if (!parsedBody?.url) {
      throw new Error(parsedBody?.error || parsedBody?.message || 'No checkout URL returned from Stripe');
    }

    return parsedBody.url;
  };

  const sendOrderEmails = async (orderNum: string, explicitDetails?: CustomerDetails) => {
    const details = explicitDetails || sanitizeCustomerDetails();
    const formattedCity = formatCityWithCounty(details.city, details.county);
    const emailPayload = {
      orderData: {
        orderId: orderNum,
        orderNumber: orderNum,
        customerName: details.name,
        customerEmail: details.email,
        customerPhone: details.phone,
        customerAddress: `${details.address}, ${formattedCity}, ${details.postalCode}`,
        items: sanitizeOrderItems().map(item => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        total: totalAmount,
        paymentMethod: paymentMethod === 'cod' ? 'Plată la livrare (Ramburs)' : 'Plată cu cardul online',
        orderDate: new Date().toISOString()
      }
    };

    try {
      const emailData = await invokeVercelFunction<{ success?: boolean; error?: string; message?: string }>(
        'emails',
        {
          body: emailPayload,
        },
      );
      if (emailData && !emailData.success) {
        console.warn('Email function reported non-success:', emailData.error || emailData.message);
      }
    } catch (invokeError) {
      console.error('Error during email function invocation:', invokeError);
    }
  };

  const handleCheckout = async () => {
    if (loading || isSubmittingRef.current) return;
    if (paymentMethod === 'cod') {
      await processOrder();
    } else {
      await processStripePayment();
    }
  };

  const processOrder = async () => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setLoading(true);

    try {
      const details = sanitizeCustomerDetails();
      const orderNum = generateOrderNumber();
      const orderData = {
        order_number: orderNum,
        customer_name: details.name,
        customer_email: details.email,
        customer_phone: details.phone,
        customer_address: details.address,
        customer_city: formatCityWithCounty(details.city, details.county),
        customer_postal_code: details.postalCode,
        items: sanitizeOrderItems(),
        subtotal: subtotalAmount,
        shipping_cost: shippingCost,
        total_amount: totalAmount,
        payment_method: 'cod' as const,
        payment_status: 'pending' as const,
        order_status: 'pending' as const,
        notes: notes || null,
      };

      setOrderNumber(orderNum);

      let orderSaved = false;
      try {
        const { error } = await withTimeout(
          apiClient.from('orders').insert([orderData]),
          9000,
          'Order creation timed out.',
        );
        if (!error) {
          orderSaved = true;
        }
      } catch (insertErr) {
        console.warn('Order database logging notice (non-fatal):', insertErr);
      }

      // If /api/orders failed or timed out, send emails via /api/emails fallback
      if (!orderSaved) {
        try {
          await withTimeout(sendOrderEmails(orderNum, details), 7000, 'Email invocation timed out.');
        } catch (emailErr) {
          console.warn('Fallback email dispatch notice:', emailErr);
        }
      }

      clearCart();
      navigate(
        `/success?order_number=${encodeURIComponent(orderNum)}&payment_method=cod&email=${encodeURIComponent(details.email)}&total=${totalAmount}`
      );
      return;
    } catch (error) {
      console.error('Error processing COD order:', error);
      const fallbackNum = generateOrderNumber();
      const details = sanitizeCustomerDetails();
      clearCart();
      navigate(
        `/success?order_number=${encodeURIComponent(fallbackNum)}&payment_method=cod&email=${encodeURIComponent(details.email)}&total=${totalAmount}`
      );
    } finally {
      setLoading(false);
      isSubmittingRef.current = false;
    }
  };

  const processStripePayment = async () => {
    setLoading(true);
    setPaymentError(null);
    try {
      const details = sanitizeCustomerDetails();
      saveCustomerDetails(details);
      saveNotes(notes);

      // Import the stripe config to get product price IDs 
      const { getProductById } = await import('../stripe-config');
      
      if (state.items.length === 0) {
        throw new Error('Cart is empty');
      }

      // Find Stripe products for cart items by matching slugs
      const cartItemsWithStripe = state.items.map(item => {
        // Extract the product slug from the item ID (if it's a string)
        const productId = typeof item.id === 'string' ? item.id : item.id.toString();
        
        // Look up the Stripe product by ID (slug)
        const stripeProduct = getProductById(productId);
        
        return {
          cartItem: item,
          stripeProduct
        };
      });

      // Check if we found matching Stripe products for all items
      const missingProducts = cartItemsWithStripe.filter(item => !item.stripeProduct);
      if (missingProducts.length > 0) {
        console.warn(
          'Some products are not configured for Stripe checkout:',
          missingProducts.map(item => item.cartItem.name),
        );
        throw new Error(
          `Produsele următoare nu sunt configurate pentru plata cu cardul: ${missingProducts
            .map(item => item.cartItem.name)
            .join(', ')}. Poți finaliza comanda prin Plata la livrare (Ramburs).`,
        );
      }

      const configuredCartItems = cartItemsWithStripe.filter(
        (item): item is typeof item & { stripeProduct: NonNullable<typeof item.stripeProduct> } =>
          Boolean(item.stripeProduct),
      );

      if (configuredCartItems.length === 0) {
        throw new Error('No matching Stripe products found for items in cart');
      }

      const checkoutMode = configuredCartItems[0].stripeProduct.mode || 'payment';
      const mixedModes = configuredCartItems.some(
        ({ stripeProduct }) => (stripeProduct.mode || 'payment') !== checkoutMode,
      );

      if (mixedModes) {
        throw new Error('Cart contains products with incompatible Stripe checkout modes.');
      }

      const checkoutUrl = await requestStripeCheckoutUrl({
        line_items: configuredCartItems.map(({ cartItem, stripeProduct }) => ({
          price_id: stripeProduct.priceId,
          quantity: cartItem.quantity,
        })),
        customer_email: details.email,
      });

      window.location.href = checkoutUrl;
    } catch (error) {
      console.error('Error processing payment:', error);
      const errorDetail = error instanceof Error ? error.message : '';
      setPaymentError(
        errorDetail ||
          'Plata cu cardul nu a putut fi inițiată. Poți alege Plata la livrare (Ramburs) sau poți încerca din nou plata cu cardul.',
      );
      setStep('payment');
    } finally {
      setLoading(false);
    }
  };

  // If no items in cart, redirect to cart step (unless submitting order)
  useEffect(() => {
    if (state.items.length === 0 && step !== 'confirmation' && !isSubmittingRef.current) {
      setStep('cart');
    }
  }, [state.items.length, step]);

  const renderCartStep = () => {
    const cartItems = state.items;
    
    if (state.items.length === 0) {
      return (
        <div className="max-w-4xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
          <div className="text-center py-12 sm:py-16">
            <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="w-12 h-12 text-amber-600" strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-light text-slate-900 mb-3">Coșul tău este gol</h2>
            <p className="text-slate-600 font-light mb-8 max-w-md mx-auto">Adaugă produse în coș pentru a continua procesul de cumpărare</p>
            <Link
              to="/toate-produsele"
              className="inline-block bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-md font-light transition-all duration-300 tracking-wide"
            >
              Continuă cumpărăturile
            </Link>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-4xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
          <div className="flex items-center">
            <ShoppingCart className="w-7 h-7 text-slate-700 mr-3" strokeWidth={1.5} />
            <h1 className="text-2xl sm:text-3xl font-light text-slate-900">Coșul meu</h1>
          </div>
          
          <div className="text-sm text-slate-600">
            {cartItems.length} {cartItems.length === 1 ? 'produs' : 'produse'} în coș
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6 border border-slate-100">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-slate-50/50 border border-slate-100 rounded-lg hover:shadow-sm transition-shadow duration-200">
                <div className="flex items-center space-x-4 flex-1">
                  <div className="relative w-16 h-16 flex-shrink-0">
                    <img
                      src={normalizeImageSource(item.image) || getPlaceholderImage()}
                      alt={item.name}
                      className="w-full h-full object-cover rounded-md shadow-sm"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = getPlaceholderImage();
                      }}
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h2 className="font-light text-slate-800 mb-1 text-sm sm:text-base line-clamp-2">{item.name}</h2>
                    <p className="text-slate-600 text-sm">{item.price}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-4 sm:mt-0">
                  <div className="flex items-center bg-white rounded-full border border-slate-200 shadow-sm">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-10 h-10 rounded-full hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors"
                      aria-label="Scade cantitatea"
                    >
                      <Minus className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                    
                    <span className="w-10 text-center font-light text-slate-800">
                      {item.quantity}
                    </span>
                    
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-10 h-10 rounded-full hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors"
                      aria-label="Crește cantitatea"
                    >
                      <Plus className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                  
                  <button
                    onClick={() => removeItem(item.id)}
                    className="ml-4 p-2 hover:bg-red-50 text-red-500 rounded-full transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-slate-100">
          <h2 className="text-xl font-light text-slate-900 mb-6 pb-2 border-b border-slate-100">Rezumatul comenzii</h2>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center text-slate-600">
              <span className="font-light">Subtotal:</span>
              <span className="font-light">{subtotalAmount.toFixed(0)} Lei</span>
            </div>
            
            <div className="flex justify-between items-center text-slate-600">
              <span className="font-light">Transport:</span>
              <span className="font-light">
                {shippingCost === 0 ? (
                  <span className="text-green-600">Gratuit</span>
                ) : (
                  `${shippingCost} Lei`
                )}
              </span>
            </div>
            
            {shippingCost > 0 && (
              <div className="flex items-center gap-2 text-xs text-amber-700 font-light bg-amber-50 p-3 rounded-lg border border-amber-100">
                <Truck size={15} className="flex-shrink-0 text-amber-600" strokeWidth={1.5} />
                <span>Transport gratuit pentru comenzi peste 149 Lei</span>
              </div>
            )}
            
            <div className="border-t border-slate-100 pt-4 mt-4">
              <div className="flex justify-between text-lg text-slate-900">
                <span>Total:</span>
                <span className="font-medium">{totalAmount.toFixed(0)} Lei</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => setStep('details')}
            className="w-full mt-6 bg-slate-900 text-white py-3.5 sm:py-4 px-4 rounded-md font-light tracking-wide uppercase hover:bg-slate-800 transition-colors duration-300 flex items-center justify-center space-x-2"
          >
            <span>Continuă către finalizare</span>
            <ArrowRight size={16} strokeWidth={1.5} className="flex-shrink-0" />
          </button>
          
          <div className="mt-4 text-center">
            <Link
              to="/toate-produsele"
              className="text-sm text-slate-600 hover:text-slate-900 font-light underline"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Continuă cumpărăturile
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const renderPaymentStep = () => {
    return (
      <div className="max-w-2xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
        <div className="flex items-center mb-6 sm:mb-8">
          <button
            onClick={() => setStep('details')}
            className="mr-4 p-2 rounded-full hover:bg-slate-100 transition-colors"
            aria-label="Înapoi la detalii"
          >
            <ArrowLeft className="w-5 h-5 text-slate-600" strokeWidth={1.5} />
          </button>
          <h1 className="text-2xl sm:text-3xl font-light text-slate-900">Metoda de plată</h1>
        </div>

        {paymentError && (
          <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <AlertCircle size={22} className="text-amber-700 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm sm:text-base font-medium text-amber-900 mb-1">
                  {language === 'hu'
                    ? 'A kártyás fizetés nem sikerült vagy megszakadt'
                    : language === 'en'
                      ? 'Card payment was not completed'
                      : 'Plata cu cardul nu a fost finalizată'}
                </p>
                <p className="text-sm text-amber-800 font-light leading-relaxed">
                  {paymentError}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMethod('cod');
                      setPaymentError(null);
                    }}
                    className="rounded-md bg-slate-900 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-slate-800 transition-colors"
                  >
                    {language === 'hu'
                      ? 'Utánvét (készpénz átvételkor) választása'
                      : language === 'en'
                        ? 'Choose Cash on Delivery'
                        : 'Alege Plata la livrare (Ramburs)'}
                  </button>
                  {isStripeEnabled && (
                    <button
                      type="button"
                      onClick={() => {
                        setPaymentMethod('card');
                        setPaymentError(null);
                      }}
                      className="rounded-md border border-amber-300 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-amber-900 hover:bg-amber-100/60 transition-colors"
                    >
                      {language === 'hu'
                        ? 'Kártyás fizetés újbóli próbálása'
                        : language === 'en'
                          ? 'Try card payment again'
                          : 'Încearcă din nou cu cardul'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-slate-100 mb-6">
          <h2 className="text-lg font-medium text-slate-900 mb-4 pb-2 border-b border-slate-100">Alege metoda de plată</h2>
          <div className="space-y-5 mt-4">
            <div>
              <label className={`flex items-center p-3.5 sm:p-5 border ${paymentMethod === 'cod' ? 'border-slate-400 bg-slate-50/70' : 'border-slate-200'} rounded-lg cursor-pointer hover:bg-slate-50 transition-colors duration-200 relative group shadow-sm hover:shadow-md`}>
                <input 
                  type="radio" 
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={(e) => setPaymentMethod(e.target.value as 'cod' | 'card')}
                  className="mr-3 sm:mr-4 h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0 text-blue-700 focus:ring-blue-500 border-slate-300"
                />
                <div className="w-10 h-10 sm:w-14 sm:h-14 flex-shrink-0 bg-blue-50 rounded-full mr-3 sm:mr-4 flex items-center justify-center border border-blue-100 shadow-sm group-hover:shadow-md transition-shadow duration-200">
                  <Truck className="w-5 h-5 sm:w-7 sm:h-7 text-blue-600" strokeWidth={1.5} />
                </div>
                <div className="flex-1 min-w-0 pr-2">
                  <div className="font-medium text-slate-800 text-sm sm:text-xl leading-snug">Plata la livrare (Ramburs)</div>
                  <div className="text-xs sm:text-base text-slate-600 font-light mt-1 leading-relaxed">Plătești cash sau cu cardul când primești produsele</div>
                </div>
                
                {paymentMethod === 'cod' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 300, 
                      damping: 20
                    }}
                    className="absolute -right-2.5 -top-2.5 sm:-right-3 sm:-top-3 transform scale-100 group-hover:scale-110 transition-transform duration-300"
                  >
                    <div className="w-7 h-7 sm:w-9 sm:h-9 bg-green-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 border border-green-100">
                      <Check size={16} className="text-white" />
                    </div>
                  </motion.div>
                )}
              </label>
            </div>

            <div>
              <label className={`flex items-center p-3.5 sm:p-5 border ${paymentMethod === 'card' ? 'border-slate-400 bg-slate-50/70' : 'border-slate-200'} rounded-lg cursor-pointer hover:bg-slate-50 transition-all duration-300 relative group shadow-sm hover:shadow-md ${!isStripeEnabled ? 'opacity-50' : ''}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value as 'cod' | 'card')}
                  className="mr-3 sm:mr-4 h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0 text-purple-700 focus:ring-purple-500 border-slate-300"
                  disabled={!isStripeEnabled}
                />
                <div className="w-10 h-10 sm:w-14 sm:h-14 flex-shrink-0 bg-purple-50 rounded-full mr-3 sm:mr-4 flex items-center justify-center border border-purple-100 shadow-sm group-hover:shadow-md transition-all duration-300">
                  <CreditCard className="w-5 h-5 sm:w-7 sm:h-7 text-purple-600" strokeWidth={1.5} />
                </div>
                <div className="flex-1 min-w-0 pr-2">
                  <div className="font-medium text-slate-800 text-sm sm:text-xl leading-snug">Plata cu cardul online</div>
                  <div className="text-xs sm:text-base text-slate-600 font-light mt-1 leading-relaxed">Plată securizată prin Stripe</div>
                  
                  {/* Payment method icons */}
                  <div className="flex items-center mt-2 sm:mt-3 space-x-2 sm:space-x-3">
                    <img src={getAssetPath('/visa-card.png')} alt="Visa" className="h-5 sm:h-8 shadow-md rounded transform group-hover:scale-105 transition-transform duration-300" />
                    <img src={getAssetPath('/mastercard.png')} alt="Mastercard" className="h-5 sm:h-8 shadow-md rounded transform group-hover:scale-105 transition-transform duration-300" />
                  </div>
                </div>
                
                {paymentMethod === 'card' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 300, 
                      damping: 20
                    }}
                    className="absolute -right-3 -top-3 transform scale-100 group-hover:scale-110 transition-transform duration-300"
                  >
                    <div className="w-8 h-8 sm:w-9 sm:h-9 bg-green-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 border border-green-100">
                      <Check size={18} className="text-white" />
                    </div>
                  </motion.div>
                )}
              </label>
            </div>
          </div>
          
          {!isStripeEnabled && (
            <div className="mt-6 p-5 bg-amber-50 rounded-lg border border-amber-200 flex items-start shadow-sm">
              <AlertCircle size={20} className="text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
              <p className="text-base text-amber-700 font-light">
                Plata cu cardul online este temporar indisponibilă. Te rugăm să folosești opțiunea "Plata la livrare".
              </p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-slate-100">
          <h3 className="text-lg font-light text-slate-900 mb-4 pb-2 border-b border-slate-100">Rezumatul comenzii</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Subtotal:</span>
              <span className="font-light text-slate-800">{subtotalAmount.toFixed(0)} Lei</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Transport:</span>
              <span className="font-light text-slate-800">
                {shippingCost === 0 ? (
                  <span className="text-green-600">Gratuit</span>
                ) : (
                  `${shippingCost} Lei`
                )}
              </span>
            </div>
            <div className="border-t border-slate-100 pt-3 mt-3">
              <div className="flex justify-between items-center">
                <span className="text-base font-medium text-slate-900">Total:</span>
                <div className="text-right">
                  <span className="text-xl font-medium text-slate-900">{totalAmount.toFixed(0)} Lei</span>
                  <span className="text-[11px] text-slate-500 font-light block">Prețurile includ TVA</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-slate-50 rounded-md border border-slate-200">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6 text-green-700" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-base font-medium text-slate-800">Comandă sigură și securizată</p>
                <p className="text-xs text-slate-600 mt-1 font-light">
                  Toate datele tale sunt criptate și procesate în siguranță. Niciodată nu stocăm informații despre cardul tău de credit.
                </p>
                <div className="flex items-center mt-2 space-x-2">
                  <div className="px-2 py-1 bg-white rounded border border-slate-200 shadow-sm flex items-center">
                    <Lock size={12} className="text-slate-500 mr-1" strokeWidth={1.5} />
                    <span className="text-xs text-slate-600">SSL Securizat</span>
                  </div>
                  <div className="px-2 py-1 bg-white rounded border border-slate-200 shadow-sm flex items-center">
                    <Check size={12} className="text-slate-500 mr-1" strokeWidth={1.5} />
                    <span className="text-xs text-slate-600">Plată verificată</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            disabled={loading}
            className="w-full mt-6 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3 sm:py-4 rounded-md font-light tracking-wide uppercase transition-colors duration-300 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                <span>Se procesează...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" strokeWidth={1.5} />
                <span>Comandă cu obligație de plată - {totalAmount.toFixed(0)} Lei</span>
              </>
            )}
          </button>
          
          <div className="mt-4">
            <button
              onClick={() => setStep('details')}
              className="w-full text-center py-2 text-slate-600 hover:text-slate-900 font-light transition-colors"
            >
              Înapoi la detalii de livrare
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderConfirmationStep = () => {
    return (
      <div className="max-w-2xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-8 text-center border border-slate-100">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center"
          >
            <Check className="w-10 h-10 text-green-600" strokeWidth={1.5} />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <h1 className="text-2xl sm:text-3xl font-light text-slate-900 mb-3">Mulțumim pentru comandă!</h1>
            <p className="text-slate-600 font-light mb-6 max-w-md mx-auto">
              Comanda ta a fost plasată cu succes. Vei primi în curând un email de confirmare cu detaliile comenzii.
            </p>
          </motion.div>
          
          <div className="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-100">
            <p className="text-sm text-slate-600 mb-1 font-light">Numărul comenzii:</p>
            <p className="text-xl font-medium text-slate-900">{orderNumber}</p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="text-left mb-8 p-4 bg-slate-50 rounded-lg border border-slate-100"
          >
            <h2 className="font-medium text-slate-800 mb-3 pb-1 border-b border-slate-100">Detalii de livrare:</h2>
            <div className="text-sm text-slate-600 space-y-2 font-light">
              <div className="flex items-center">
                <User size={14} className="mr-2 flex-shrink-0" strokeWidth={1.5} />
                <p>{customerDetails.name}</p>
              </div>
              <p><span className="text-slate-500">Email:</span> {customerDetails.email}</p>
              <p><span className="text-slate-500">Telefon:</span> {customerDetails.phone}</p>
              <p><span className="text-slate-500">Adresa:</span> {customerDetails.address}</p>
              {customerDetails.county && (
                <p><span className="text-slate-500">Județ:</span> {customerDetails.county}</p>
              )}
              <p><span className="text-slate-500">Localitate:</span> {customerDetails.city}{customerDetails.postalCode ? `, ${customerDetails.postalCode}` : ''}</p>
              <p><span className="text-slate-500">Metoda de plată:</span> {paymentMethod === 'cod' ? 'Plată la livrare (Ramburs)' : 'Plată cu cardul online'}</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="space-y-4"
          >
            <Link
              to="/toate-produsele"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 sm:py-4 rounded-md font-light tracking-wide uppercase transition-colors duration-300 flex items-center justify-center space-x-2"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Continuă cumpărăturile
            </Link>
            
            <Link
              to="/"
              className="w-full border border-slate-200 hover:bg-slate-50 text-slate-700 py-3 rounded-md font-light transition-colors flex items-center justify-center"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Înapoi la pagina principală
            </Link>
            
          </motion.div>
        </div>
      </div>
    );
  };
  
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <SEOHead
          title="Coșul meu | Atomra Home Romania"
          description="Finalizează comanda ta de lumânări din ceară naturală Atomra. Livrare rapidă și transport gratuit peste 149 Lei."
          url={getSiteUrl('/cart')}
          noindex={true}
        />
      
        <div className="min-h-screen bg-slate-50 pt-32 sm:pt-36 md:pt-40 lg:pt-44">
          <AnimatePresence mode="wait">
            {step === 'cart' && (
              <motion.div
                key="cart"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                {renderCartStep()}
              </motion.div>
            )}
            
            {step === 'details' && (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <DetailsStep
                  initialDetails={customerDetails}
                  initialNotes={notes}
                  onBack={() => setStep('cart')}
                  onContinue={(details, nextNotes) => {
                    setCustomerDetails(details);
                    setNotes(nextNotes);
                    setStep('payment');
                  }}
                />
              </motion.div>
            )}
            
            {step === 'payment' && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                {renderPaymentStep()}
              </motion.div>
            )}
            
            {step === 'confirmation' && (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                {renderConfirmationStep()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
};

export default CartPage;
