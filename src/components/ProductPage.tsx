import { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, Star, ShoppingCart, Plus, Minus, Heart, Share2, Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import SEOHead from './SEOHead';
import LazyImage from './LazyImage';
import { generateProductStructuredData, generateBreadcrumbStructuredData } from '../utils/seoUtils';
import { motion, AnimatePresence } from 'framer-motion';
import { getSiteUrl } from '../utils/siteConfig';
import { getPlaceholderImage, getPreferredImage, getResolvedImageList } from '../utils/imageSources';
import { getCatalogProductBySlug } from '../lib/catalog';
import type { CatalogProduct as Product } from '../data/catalog';

const WISHLIST_KEY = 'atomra_wishlist_v1';

const normalizeProductData = (product: Product): Product => ({
  ...product,
  images: getResolvedImageList(product.images),
  features: Array.isArray(product.features) ? product.features.filter(Boolean) : [],
  tags: Array.isArray(product.tags) ? product.tags.filter(Boolean) : [],
  image_alt_texts: Array.isArray(product.image_alt_texts) ? product.image_alt_texts.filter(Boolean) : [],
  long_description: typeof product.long_description === 'string' ? product.long_description : ''
});

const normalizeBulletLine = (line: string) =>
  line.replace(/^[-•]\s*/, '').replace(/^â€¢\s*/, '').trim();

const isBulletLine = (line: string) =>
  /^[-•]\s+/.test(line) || /^â€¢\s*/.test(line);

const parseLongDescriptionBlocks = (text: string) =>
  text
    .split('\n\n')
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const lines = block
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      if (lines.length > 0 && lines.every(isBulletLine)) {
        return {
          type: 'list' as const,
          items: lines.map(normalizeBulletLine),
        };
      }

      if (lines.length === 1 && lines[0].endsWith(':')) {
        return {
          type: 'heading' as const,
          text: lines[0].slice(0, -1),
        };
      }

      return {
        type: 'paragraph' as const,
        text: lines.join(' '),
      };
    });

const ProductPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { t, language } = useLanguage();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isAdded, setIsAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isShared, setIsShared] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!slug) {
        navigate('/', { replace: true });
        return;
      }

      try {
        setLoading(true);
        setLoadError(null);
        setSelectedImage(0);
        const data = getCatalogProductBySlug(slug);

        if (data) {
          setProduct(normalizeProductData(data));
          setIsVisible(true);
          try {
            const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]') as string[];
            setIsWishlisted(saved.includes(data.slug));
          } catch {
            setIsWishlisted(false);
          }
        } else {
          setProduct(null);
          setLoadError('Produsul solicitat nu mai este disponibil.');
        }
      } catch (err) {
        console.error('Error loading catalog product:', err);
        setLoadError('Produsul nu a putut fi încărcat momentan.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug, navigate]);

  const handleAddToCart = () => {
    if (!product) return;

    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.slug,
        name: product.name,
        price: `${product.price.toFixed(0)} Lei`,
        image: getPreferredImage(product.images, getPlaceholderImage()),
        category: product.category
      });
    }

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleToggleWishlist = () => {
    if (!product) return;
    try {
      const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]') as string[];
      const next = saved.includes(product.slug)
        ? saved.filter((item) => item !== product.slug)
        : [...saved, product.slug];
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
      setIsWishlisted(next.includes(product.slug));
    } catch {
      setIsWishlisted((prev) => !prev);
    }
  };

  const handleShareProduct = async () => {
    if (!product) return;
    const shareUrl = getSiteUrl(`/product/${product.slug}`);

    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: shareUrl,
        });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setIsShared(true);
      setTimeout(() => setIsShared(false), 2000);
    } catch {
      // ignore user-cancelled share sheet
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        strokeWidth={1.5}
        className={`transition-all duration-300 ${
          i < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : 'text-gray-200'
        }`}
      />
    ));
  };

  const getCategoryRoute = (category: string) => {
    switch (category) {
      case 'Home Collection':
        return '/home-collection';
      case 'Events Collection':
        return '/events-collection';
      case 'Accessories':
        return '/accesorii';
      default:
        return '/';
    }
  };

  const getCategoryLabel = (category: string) => {
    if (language === 'ro') {
      if (category === 'Home Collection') return 'Colecția pentru acasă';
      if (category === 'Events Collection') return 'Colecția pentru evenimente';
      if (category === 'Accessories') return 'Accesorii';
    }
    return category;
  };

  // Custom SVG Icons for Quality Features
  const QualityIcons = {
    PremiumQuality: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    ),
    EcoFriendly: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M7 20s-1-1-1-5c0-3 1-4 1-4s1 1 1 4c0 4-1 5-1 5z"/>
        <path d="M12 20s-1-1-1-5c0-3 1-4 1-4s1 1 1 4c0 4-1 5-1 5z"/>
        <path d="M17 20s-1-1-1-5c0-3 1-4 1-4s1 1 1 4c0 4-1 5-1 5z"/>
        <path d="M3 12c0-7 4-10 9-10s9 3 9 10"/>
        <circle cx="12" cy="8" r="2"/>
      </svg>
    ),
    SafeBurning: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
        <path d="M12 12a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0v-2a1 1 0 0 1 1-1z"/>
      </svg>
    ),
    FastShipping: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 12h18l-3-3m0 6l3-3"/>
        <path d="M8 12v6a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-6"/>
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
        <circle cx="7" cy="19" r="1"/>
        <circle cx="17" cy="19" r="1"/>
      </svg>
    ),
    SafePackaging: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
        <path d="m3.3 7 8.7 5 8.7-5"/>
        <path d="M12 22V12"/>
        <path d="M9 10l6-3"/>
        <circle cx="12" cy="12" r="2"/>
      </svg>
    )
  };

  const qualityFeatures = [
    {
      icon: <QualityIcons.PremiumQuality />,
      title: t('quality.premiumQuality.title'),
      description: t('quality.premiumQuality.description')
    },
    {
      icon: <QualityIcons.EcoFriendly />,
      title: t('quality.ecoFriendly.title'),
      description: t('quality.ecoFriendly.description')
    },
    {
      icon: <QualityIcons.SafeBurning />,
      title: t('quality.safeBurning.title'),
      description: t('quality.safeBurning.description')
    },
    {
      icon: <QualityIcons.FastShipping />,
      title: t('quality.fastShipping.title'),
      description: t('quality.fastShipping.description')
    },
    {
      icon: <QualityIcons.SafePackaging />,
      title: t('quality.safePackaging.title'),
      description: t('quality.safePackaging.description')
    }
  ];

  const isAccessory = product?.category_slug === 'accessories';

  // Get concise SEO title (<= 62 chars)
  const getSeoTitle = () => {
    if (!product) return 'Atomra Home Romania';
    return product.seo_title || `${product.name} | Atomra Home`;
  };

  // Navigate through images
  const nextImage = useCallback(() => {
    if (!product || !product.images) return;
    setSelectedImage((prev) => (prev + 1) % product.images.length);
  }, [product]);

  const prevImage = useCallback(() => {
    if (!product || !product.images) return;
    setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length);
  }, [product]);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isFullscreen) {
        if (e.key === 'Escape') {
          setIsFullscreen(false);
        } else if (e.key === 'ArrowRight') {
          nextImage();
        } else if (e.key === 'ArrowLeft') {
          prevImage();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, nextImage, prevImage]);

  const getImageAltText = (index: number) => {
    if (product?.image_alt_texts && product.image_alt_texts[index]) {
      return product.image_alt_texts[index];
    }
    return `${product?.name ?? 'Produs Atomra'} - imagine ${index + 1}`;
  };

  if (loading) {
    return (
      <div className="pt-32 sm:pt-36 md:pt-40 lg:pt-44 min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-64 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div>
                <div className="aspect-square bg-gray-200 rounded-lg mb-6"></div>
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="aspect-square bg-gray-200 rounded-lg"></div>
                  ))}
                </div>
              </div>
              <div>
                <div className="h-12 bg-gray-200 rounded mb-4"></div>
                <div className="h-6 bg-gray-200 rounded mb-4 w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded mb-8 w-1/2"></div>
                <div className="h-32 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <>
        <SEOHead
          title="Produs indisponibil | Atomra Home Romania"
          description="Produsul căutat nu este disponibil momentan. Descoperă întreaga gamă Atomra de ceară perlată din soia și fitile."
          url={getSiteUrl('/toate-produsele')}
          noindex
        />
        <div className="pt-32 sm:pt-36 md:pt-40 lg:pt-44 min-h-screen bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <h1 className="text-2xl sm:text-3xl font-light text-gray-900 mb-4">Produs indisponibil</h1>
            <p className="text-gray-600 font-light mb-8">
              {loadError || 'Nu am găsit acest produs. Poți explora întreaga noastră colecție disponibilă în stoc.'}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/toate-produsele"
                className="rounded-full bg-gray-900 px-6 py-3 text-sm font-light uppercase tracking-wide text-white transition-colors duration-300 hover:bg-gray-800"
              >
                Vezi toate produsele
              </Link>
              <Link
                to="/"
                className="rounded-full border border-gray-200 px-6 py-3 text-sm font-light uppercase tracking-wide text-gray-700 transition-colors duration-300 hover:bg-gray-50"
              >
                Înapoi acasă
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  const categoryLabel = getCategoryLabel(product.category);
  const breadcrumbStructuredData = generateBreadcrumbStructuredData([
    { name: language === 'ro' ? 'Acasă' : language === 'hu' ? 'Főoldal' : 'Home', url: getSiteUrl('/') },
    { name: categoryLabel, url: getSiteUrl(getCategoryRoute(product.category)) },
    { name: product.name, url: getSiteUrl(`/product/${product.slug}`) }
  ]);
  const combinedStructuredData = `[${generateProductStructuredData({
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    images: product.images,
    price: product.price,
    in_stock: product.in_stock,
    rating: product.rating,
    reviews: product.reviews,
    url: getSiteUrl(`/product/${product.slug}`),
    category: categoryLabel,
    currency: 'RON',
    tags: product.tags,
  })}, ${breadcrumbStructuredData}]`;
  const longDescriptionBlocks = parseLongDescriptionBlocks(product.long_description);

  return (
    <>
      <SEOHead
        title={getSeoTitle()}
        description={product.seo_description || product.description}
        keywords={
          isAccessory
            ? `fitile lumanari perlate, fitile bumbac precerate, accesorii ceara perlata, ${product.name}`
            : `ceara perlata, ceara de nisip, ceara naturala din soia, lumanari perlate, ${product.name}`
        }
        image={getPreferredImage(product.images, getPlaceholderImage())}
        url={getSiteUrl(`/product/${product.slug}`)}
        type="product"
        structuredData={combinedStructuredData}
        preloadImages={product.images.length > 0 ? product.images.slice(0, 1) : []}
      />
      
      {/* Fullscreen Image Gallery */}
      {isFullscreen && (
        <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center">
          <button 
            onClick={toggleFullscreen}
            className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full transition-colors duration-200"
          >
            <X size={24} />
          </button>
          
          <button
            onClick={prevImage}
            className="absolute left-4 text-white p-2 hover:bg-white/10 rounded-full transition-colors duration-200"
            aria-label="Previous image"
          >
            <ChevronLeft size={32} />
          </button>
          
          <img 
            src={product.images[selectedImage] || getPlaceholderImage()} 
            alt={getImageAltText(selectedImage)}
            className="max-h-[90vh] max-w-[90vw] object-contain"
          />
          
          <button
            onClick={nextImage}
            className="absolute right-4 text-white p-2 hover:bg-white/10 rounded-full transition-colors duration-200"
            aria-label="Next image"
          >
            <ChevronRight size={32} />
          </button>
          
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {product.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-2 h-2 rounded-full ${selectedImage === index ? 'bg-white' : 'bg-white/50'}`}
                aria-label={`View image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}
      
      <div className="pt-28 sm:pt-36 md:pt-40 lg:pt-44 min-h-screen bg-white overflow-x-hidden" ref={pageRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
          {/* Breadcrumb Navigation */}
          <nav className={`flex flex-wrap items-center gap-x-2 gap-y-1 mb-4 text-xs sm:text-sm transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} aria-label="Breadcrumb">
            <Link 
              to="/" 
              className="whitespace-nowrap text-gray-500 hover:text-gray-700 transition-colors duration-200"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              {t('nav.home')}
            </Link>
            <span className="text-gray-300" aria-hidden="true">/</span>
            <Link 
              to={getCategoryRoute(product.category)} 
              className="whitespace-nowrap text-gray-500 hover:text-gray-700 transition-colors duration-200"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              {product.category === 'Home Collection'
                ? 'Colecția pentru Acasă'
                : product.category === 'Events Collection'
                  ? 'Evenimente'
                  : product.category === 'Accessories'
                    ? 'Accesorii'
                    : product.category}
            </Link>
            <span className="text-gray-300" aria-hidden="true">/</span>
            <span className="text-gray-900 font-light line-clamp-1 min-w-0">{product.name}</span>
          </nav>

          {/* Back Button */}
          <div className={`mb-5 sm:mb-6 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '0.1s' }}>
            <Link 
              to={getCategoryRoute(product.category)}
              className="inline-flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200 group"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <ArrowLeft size={18} strokeWidth={1.5} className="flex-shrink-0 group-hover:-translate-x-1 transition-transform duration-200" />
              <span className="font-light">
                {t('nav.backToCollection', {
                  collection:
                    product.category === 'Home Collection'
                      ? 'Colecția pentru Acasă'
                      : product.category === 'Events Collection'
                        ? 'Evenimente'
                        : product.category === 'Accessories'
                          ? 'Accesorii'
                          : product.category,
                })}
              </span>
            </Link>
          </div>

          {/* Product Content */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10 xl:gap-12">
            {/* Product Images */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="self-start transition-all duration-700 lg:sticky lg:top-24 xl:top-28 2xl:top-32"
              ref={galleryRef}
            >
              {/* Main Image */}
              <div className="relative mb-4 sm:mb-6 overflow-hidden rounded-lg shadow-sm">
                <div 
                  className="cursor-pointer"
                  onClick={toggleFullscreen}
                >
                  <LazyImage
                    src={product.images.length > 0 ? product.images[selectedImage] : getPlaceholderImage()}
                    alt={getImageAltText(selectedImage)}
                    className="w-full"
                    aspectRatio="square"
                    objectFit="cover"
                    priority={true}
                  />
                </div>
                
                {/* Navigation Arrows */}
                {product.images.length > 1 && (
                  <>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        prevImage();
                      }}
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 rounded-full p-2 shadow-md hover:bg-white transition-colors duration-200"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        nextImage();
                      }}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 rounded-full p-2 shadow-md hover:bg-white transition-colors duration-200"
                      aria-label="Next image"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
                
                {/* Product Tags */}
                {product.tags && product.tags.length > 0 && (
                  <div className="absolute top-4 left-4 space-y-2">
                    {product.tags.map((tag, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                        className="inline-block bg-gray-900 text-white px-3 py-1 text-xs font-light tracking-wide uppercase"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                )}
              </div>

              {/* Thumbnail Images */}
              {product.images.length > 1 && (
                <div className="grid grid-cols-5 gap-2 sm:gap-4">
                  {product.images.map((image, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                      onClick={() => setSelectedImage(index)}
                      className={`overflow-hidden rounded-lg transition-all duration-300 ${
                        selectedImage === index 
                          ? 'ring-2 ring-gray-900 shadow-md' 
                          : 'hover:shadow-md hover:scale-105'
                      }`}
                      type="button"
                      aria-label={`View image ${index + 1} of ${product.name}`}
                    >
                      <LazyImage
                        src={image || getPlaceholderImage()}
                        alt={getImageAltText(index)}
                        aspectRatio="square"
                        objectFit="cover"
                      />
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="min-w-0 transition-all duration-700"
            >
              {/* Product Title and Price */}
              <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extralight text-gray-900 mb-4 tracking-tight">
                  {product.name}
                </h1>
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-2xl sm:text-3xl font-light text-gray-900">
                      {product.price.toFixed(0)} Lei
                    </span>
                    <span className="text-xs text-slate-500 font-light">
                      {language === 'ro'
                        ? '(Prețurile includ TVA)'
                        : language === 'hu'
                          ? '(Az árak tartalmazzák az ÁFÁ-t)'
                          : '(VAT included)'}
                    </span>
                  </div>
                  {product.in_stock ? (
                    <span className="text-green-600 text-sm font-light">{t('product.inStock')}</span>
                  ) : (
                    <span className="text-red-600 text-sm font-light">{t('product.outOfStock')}</span>
                  )}
                </div>
                
                {/* Rating */}
                {product.reviews > 0 && product.rating > 0 && (
                  <div className="flex items-center space-x-2 mb-6">
                    <div className="flex items-center space-x-1" role="img" aria-label={`Rating: ${product.rating} din 5 stele`}>
                      {renderStars(product.rating)}
                    </div>
                    <span className="text-sm text-gray-600 font-light">
                      {product.rating} ({product.reviews} {t('product.reviews')})
                    </span>
                  </div>
                )}
              </div>

              {/* Short Description */}
              <p className="text-base sm:text-lg text-gray-600 mb-8 font-light leading-relaxed">
                {product.description}
              </p>

              {/* Features List */}
              {product.features && product.features.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-lg font-light text-gray-900 mb-4">{t('product.features')}</h2>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center space-x-3"
                      >
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></div>
                        <span className="text-gray-600 font-light">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Quantity and Add to Cart */}
              <div className="mb-8">
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <label htmlFor="quantity" className="text-sm font-light text-gray-700">{t('product.quantity')}:</label>
                    <div className="flex items-center border border-gray-200 rounded">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-2 hover:bg-gray-50 transition-colors duration-200"
                        type="button"
                        aria-label="Scade cantitatea"
                      >
                        <Minus size={16} strokeWidth={1.5} />
                      </button>
                      <input
                        id="quantity"
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="px-2 py-1 w-12 text-center min-w-[3rem] font-light border-0 focus:outline-none"
                        min="1"
                        aria-label="Cantitate produs"
                      />
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-2 hover:bg-gray-50 transition-colors duration-200"
                        type="button"
                        aria-label="Crește cantitatea"
                      >
                        <Plus size={16} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <motion.button
                    onClick={handleAddToCart}
                    disabled={!product.in_stock}
                    animate={!isAdded && product.in_stock ? {
                      scale: [1, 1.015, 1],
                      boxShadow: [
                        "0 8px 25px -6px rgba(36,31,28,0.35)",
                        "0 16px 36px -4px rgba(36,31,28,0.65)",
                        "0 8px 25px -6px rgba(36,31,28,0.35)"
                      ]
                    } : { scale: 1 }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative w-full overflow-hidden rounded-2xl bg-[#241F1C] hover:bg-[#322B27] px-5 py-4 sm:px-6 sm:py-5 text-[#F7F5F2] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 border border-[#3A332E] shadow-lg"
                    type="button"
                  >
                    <span className="absolute inset-0 rounded-2xl bg-[#322B27]/40 blur-md transition-all duration-700 group-hover:bg-[#443B36]/60 animate-pulse" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_60%)] opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative flex items-center justify-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md shadow-inner">
                        <AnimatePresence mode="wait">
                          {isAdded ? (
                            <motion.span
                              key="success-icon"
                              initial={{ opacity: 0, scale: 0.6 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.6 }}
                              transition={{ duration: 0.2 }}
                            >
                              <Check size={19} strokeWidth={2.5} className="text-emerald-400" />
                            </motion.span>
                          ) : (
                            <motion.span
                              key="cart-icon"
                              initial={{ opacity: 0, scale: 0.6 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.6 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ShoppingCart size={19} strokeWidth={2} className="text-[#F7F5F2]" />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                      <AnimatePresence mode="wait">
                        {isAdded ? (
                          <motion.div
                            key="success-copy"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                            className="text-left"
                          >
                            <div className="text-xs font-medium uppercase tracking-[0.24em] text-emerald-400">
                              {language === 'ro' ? 'Perfect' : language === 'hu' ? 'Rendben' : 'Done'}
                            </div>
                            <div className="text-base sm:text-lg font-medium tracking-[0.08em] uppercase text-[#F7F5F2]">
                              {language === 'ro' ? 'Adăugat în coș' : language === 'hu' ? 'Kosárba téve' : 'Added to Cart'}
                            </div>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="default-copy"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                            className="text-left"
                          >
                            <div className="text-xs font-medium uppercase tracking-[0.24em] text-[#D4C8BC]">
                              {language === 'ro' ? 'Gata de comandă' : language === 'hu' ? 'Rendelésre kész' : 'Ready to order'}
                            </div>
                            <div className="text-base sm:text-lg font-medium tracking-[0.08em] uppercase text-[#F7F5F2]">
                              {t('product.addToCart')}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.button>

                  <div className="flex items-center justify-end space-x-2">
                    {isShared && (
                      <span className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
                        {language === 'ro' ? 'Link copiat!' : language === 'hu' ? 'Link másolva!' : 'Link copied!'}
                      </span>
                    )}
                    <button
                      onClick={handleToggleWishlist}
                      className={`p-3 sm:p-4 border transition-colors duration-200 rounded ${
                        isWishlisted
                          ? 'border-rose-300 bg-rose-50 text-rose-600'
                          : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}
                      type="button"
                      aria-label={isWishlisted ? 'Elimină de la favorite' : 'Salvează la favorite'}
                      aria-pressed={isWishlisted}
                    >
                      <Heart size={18} strokeWidth={1.5} className={isWishlisted ? 'fill-current' : ''} />
                    </button>
                    <button
                      onClick={handleShareProduct}
                      className="p-3 sm:p-4 border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors duration-200 rounded"
                      type="button"
                      aria-label="Distribuie produsul"
                    >
                      <Share2 size={18} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Quality Features Section */}
              <section className="mb-8 rounded-3xl border border-slate-200/80 bg-gradient-to-br from-slate-50 via-white to-slate-100/70 p-5 shadow-sm sm:p-7">
                <div className="mb-5 flex flex-col gap-2 sm:mb-6">
                  <p className="text-xs font-medium uppercase tracking-[0.28em] text-slate-500">
                    Atomra Home
                  </p>
                  <h2 className="text-xl font-light text-slate-950 sm:text-2xl">{t('product.whyChooseAtomra')}</h2>
                  <p className="max-w-2xl text-sm font-light leading-relaxed text-slate-600 sm:text-base">
                    {language === 'ro'
                      ? 'Am organizat avantajele care contează cel mai mult atunci când alegi o lumânare elegantă, reîncărcabilă și ușor de integrat în decorul tău.'
                      : language === 'hu'
                        ? 'Összerendeztük a legfontosabb előnyöket, hogy könnyebb legyen dönteni.'
                        : 'We grouped the key benefits so it is easier to see what makes Atomra different.'}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                  {qualityFeatures.map((feature, index) => (
                    <div
                      key={index}
                      className="group rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 transition-all duration-300 group-hover:bg-slate-900 group-hover:text-white">
                          {feature.icon}
                        </div>
                        <div className="min-w-0">
                          <h3 className="mb-1 text-sm font-medium text-slate-950 sm:text-base">{feature.title}</h3>
                          <p className="text-xs font-light leading-relaxed text-slate-600 sm:text-sm">{feature.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Long Description */}
              <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
                <div className="mb-5 flex flex-col gap-2 border-b border-slate-100 pb-5">
                  <p className="text-xs font-medium uppercase tracking-[0.28em] text-slate-500">
                    {language === 'ro' ? 'Detalii utile' : language === 'hu' ? 'Hasznos részletek' : 'Useful details'}
                  </p>
                  <h2 className="text-xl font-light text-slate-950 sm:text-2xl">{t('product.aboutProduct')}</h2>
                </div>
                <div className="space-y-4">
                  {longDescriptionBlocks.map((block, index) => (
                    <div key={`${block.type}-${index}`}>
                      {block.type === 'heading' ? (
                        <h3 className="text-base font-medium text-slate-900 sm:text-lg">{block.text}</h3>
                      ) : block.type === 'list' ? (
                        <ul className="grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm font-light leading-relaxed text-slate-700 sm:grid-cols-2 sm:text-base">
                          {block.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="flex items-start gap-3">
                              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-slate-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm font-light leading-7 text-slate-600 sm:text-base">{block.text}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </motion.div>
          </div>

          {/* Editorial & Care Section — tailored to Wax vs. Wick Accessories */}
          <section className="mt-16 sm:mt-24 pt-12 border-t border-stone-200/80">
            <div className="w-full">
              {isAccessory ? (
                <>
                  <div className="mb-10 sm:mb-14">
                    <p className="text-xs uppercase tracking-widest text-neutral-500 font-medium mb-3">
                      Atomra Home Romania • Accesorii din Bumbac Natural
                    </p>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-light text-neutral-900 tracking-tight mb-6">
                      Cum alegi fitilul potrivit pentru ceara perlată din soia
                    </h2>
                    <div className="space-y-4 text-neutral-700 font-light leading-relaxed text-base sm:text-lg max-w-4xl">
                      <p>
                        Alegerea grosimii corecte a fitilului din bumbac asigură o flacără calmă, fără fum și o topire uniformă în interiorul recipientului, fără să atingă pereții vasului.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
                    <div className="bg-stone-50/80 rounded-2xl p-6 sm:p-8 border border-stone-200/70">
                      <h3 className="text-lg sm:text-xl font-serif font-medium text-neutral-900 mb-4 pb-3 border-b border-stone-200/80">
                        Ghid de compatibilitate pe diametru
                      </h3>
                      <ul className="space-y-3.5 text-sm text-neutral-700 font-light leading-relaxed">
                        <li className="flex items-start gap-3"><span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0 mt-2"></span><span><strong>Fitile Mici (6 cm):</strong> pentru pahare și vase cu diametrul de minimum 8 cm.</span></li>
                        <li className="flex items-start gap-3"><span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0 mt-2"></span><span><strong>Fitile Medii (6 cm):</strong> pentru vase de dimensiune medie, de la 10 cm în sus.</span></li>
                        <li className="flex items-start gap-3"><span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0 mt-2"></span><span><strong>Fitile Mari (6 cm):</strong> pentru boluri decorative și vase largi de 13 cm+.</span></li>
                      </ul>
                    </div>

                    <div className="bg-stone-50/80 rounded-2xl p-6 sm:p-8 border border-stone-200/70">
                      <h3 className="text-lg sm:text-xl font-serif font-medium text-neutral-900 mb-4 pb-3 border-b border-stone-200/80">
                        Recomandări pentru ardere curată
                      </h3>
                      <ul className="space-y-3.5 text-sm text-neutral-700 font-light leading-relaxed">
                        <li className="flex items-start gap-3"><span className="text-xs font-mono font-medium text-neutral-400 shrink-0 mt-0.5">01</span><span>Lasă aproximativ 5–8 mm din fitil deasupra perlelor de ceară înainte de aprindere.</span></li>
                        <li className="flex items-start gap-3"><span className="text-xs font-mono font-medium text-neutral-400 shrink-0 mt-0.5">02</span><span>În vasele late, păstrează cel puțin 5 cm distanță între două fitile și față de marginea vasului.</span></li>
                        <li className="flex items-start gap-3"><span className="text-xs font-mono font-medium text-neutral-400 shrink-0 mt-0.5">03</span><span>După răcire, îndepărtează discul solidificat și introdu un fitil proaspăt pentru un aspect impecabil.</span></li>
                      </ul>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="mb-10 sm:mb-14">
                    <p className="text-xs uppercase tracking-widest text-neutral-500 font-medium mb-3">
                      Atomra Home Romania • Ceară de Soia 100% Naturală
                    </p>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-light text-neutral-900 tracking-tight mb-6">
                      Despre lumânările perlate din ceară naturală de soia
                    </h2>
                    <div className="space-y-4 text-neutral-700 font-light leading-relaxed text-base sm:text-lg max-w-4xl">
                      <p>
                        <strong className="font-medium text-neutral-900">Lumânările perlate din ceară naturală de soia</strong> oferă o alternativă curată, inodoră și reutilizabilă față de lumânările convenționale din parafină. La Atomra Home Romania, lucrăm exclusiv cu <strong className="font-medium text-neutral-900">ceară naturală din soia</strong>, fără parfum sintetic și fără fum negru.
                      </p>
                      <p className="text-neutral-600 text-sm sm:text-base">
                        <strong className="font-medium text-neutral-900">{product.name}</strong> face parte din {categoryLabel} și este potrivit pentru {product.category === 'Home Collection' ? 'a crea o atmosferă caldă, relaxantă și primitoare în casa ta sau pentru a fi oferit cadou' : 'a adăuga lumină caldă, eleganță și siguranță meselor de nuntă, botez și evenimente speciale'}.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
                    <div className="bg-stone-50/80 rounded-2xl p-6 sm:p-8 border border-stone-200/70 hover:border-stone-300 transition-colors">
                      <h3 className="text-lg sm:text-xl font-serif font-medium text-neutral-900 mb-4 pb-3 border-b border-stone-200/80">
                        Beneficiile cerii perlate din soia
                      </h3>
                      <ul className="space-y-3.5 text-sm text-neutral-700 font-light leading-relaxed">
                        {[
                          'Ardere curată și uniformă, fără fum negru sau funingine pe sticlă',
                          '100% ceară naturală din soia — fără parafină derivată din petrol',
                          'Complet inodoră și hipoalergenică, ideală pentru mese festive și spații interioare',
                          'Biodegradabilă și ecologică, cu zero risipă de recipiente',
                          'Sistem inteligent de reumplere: schimbi fitilul și reîmprospătezi vasul în câteva secunde',
                          'Siguranță sporită: în caz de răsturnare, perlele de ceară sting rapid flacăra',
                        ].map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0 mt-2"></span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-stone-50/80 rounded-2xl p-6 sm:p-8 border border-stone-200/70 hover:border-stone-300 transition-colors">
                      <h3 className="text-lg sm:text-xl font-serif font-medium text-neutral-900 mb-4 pb-3 border-b border-stone-200/80">
                        Cum folosești și întreții lumânarea perlată
                      </h3>
                      <ul className="space-y-3.5 text-sm text-neutral-700 font-light leading-relaxed">
                        {[
                          'Alege un vas termorezistent cu diametrul de minimum 8 cm și toarnă perlele de ceară',
                          'Introdu fitilul în centru, lăsând aproximativ 5–8 mm deasupra granulelor',
                          'Ține lumânarea departe de curenții puternici de aer pentru o flacără stabilă',
                          'Nu lăsa niciodată o lumânare aprinsă nesupravegheată sau la îndemâna copiilor',
                          'După răcire, scoate discul solidificat din jurul fitilului și completează cu perle noi',
                        ].map((tip, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="text-xs font-mono font-medium text-neutral-400 shrink-0 mt-0.5">
                              0{idx + 1}
                            </span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </>
              )}

              {/* Editorial Conclusion Banner */}
              <div className="bg-neutral-900 rounded-2xl p-6 sm:p-10 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
                <div className="space-y-2 text-center sm:text-left">
                  <h3 className="text-lg sm:text-xl font-serif font-light text-neutral-100">
                    Transformă-ți spațiul cu ceara perlată din soia Atomra
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 font-light max-w-2xl">
                    Descoperă întreaga noastră colecție de ceară perlată, seturi cadou și fitile din bumbac. Transport gratuit la comenzi peste 149 Lei.
                  </p>
                </div>
                <Link
                  to="/toate-produsele"
                  className="shrink-0 px-6 py-3 rounded-full bg-white hover:bg-neutral-100 text-neutral-900 font-medium text-xs sm:text-sm uppercase tracking-wider transition-colors"
                >
                  Vezi toate produsele
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default ProductPage;

