import { Droplets, Plus, Flame, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getAssetPath } from '../utils/assetPath';

const HowItWorks = () => {
  const { t } = useLanguage();

  const steps = [
    {
      icon: <Droplets size={48} strokeWidth={1.5} />,
      title: t('howItWorks.pour.title'),
      description: t('howItWorks.pour.description'),
      image: getAssetPath('/DSC_2075_710x.webp'),
    },
    {
      icon: <Plus size={48} strokeWidth={1.5} />,
      title: t('howItWorks.insert.title'),
      description: t('howItWorks.insert.description'),
      image: getAssetPath('/DSC_2082_710x.webp'),
    },
    {
      icon: <Flame size={48} strokeWidth={1.5} />,
      title: t('howItWorks.light.title'),
      description: t('howItWorks.light.description'),
      image: getAssetPath('/regregrg_cedf33bb-8bb4-4797-899b-f9d3cb8f33f7_710x.webp'),
    },
    {
      icon: <RotateCcw size={48} strokeWidth={1.5} />,
      title: t('howItWorks.refresh.title'),
      description: t('howItWorks.refresh.description'),
      image: null,
    },
  ];

  return (
    <section className="overflow-x-hidden py-20 sm:py-28 lg:py-36">
      <div className="max-w-[2000px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-24">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extralight text-slate-900 mb-6 sm:mb-8 tracking-tight">
            {t('howItWorks.title')}
          </h2>
          <div className="w-24 h-px bg-slate-300 mx-auto mb-6 sm:mb-8"></div>
          <p className="text-lg sm:text-2xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
            {t('howItWorks.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 lg:gap-10 xl:gap-14">
          {steps.map((step, index) => (
            <div key={step.title} className="text-center group">
              <div className="relative mb-6 sm:mb-8 lg:mb-10">
                {step.image ? (
                  <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-56 md:h-56 lg:w-52 lg:h-52 xl:w-64 xl:h-64 2xl:w-72 2xl:h-72 mx-auto mb-6 lg:mb-8">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-100 via-white to-slate-200 p-0.5 lg:p-1 shadow-xl lg:shadow-2xl group-hover:scale-105 transition-all duration-700">
                      <div className="absolute inset-0.5 lg:inset-1 rounded-full bg-gradient-to-tr from-white via-slate-50 to-white p-0.5 lg:p-1 shadow-inner">
                        <div className="relative w-full h-full rounded-full overflow-hidden bg-white shadow-xl lg:shadow-2xl">
                          <img
                            src={step.image}
                            alt={`${step.title} - ${step.description}`}
                            width={710}
                            height={710}
                            className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-slate-900/2 transition-all duration-700"></div>
                        </div>
                      </div>
                    </div>

                    <div className="absolute -top-2 -right-2 lg:-top-3 lg:-right-3 xl:-top-4 xl:-right-4 w-8 h-8 xl:w-10 xl:h-10 bg-gradient-to-br from-slate-800 via-slate-900 to-black rounded-full flex items-center justify-center text-sm xl:text-base font-light text-white shadow-xl group-hover:scale-110 transition-all duration-700 border border-slate-600">
                      <span className="drop-shadow-lg">{index + 1}</span>
                    </div>
                  </div>
                ) : (
                  <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-56 md:h-56 lg:w-52 lg:h-52 xl:w-64 xl:h-64 2xl:w-72 2xl:h-72 mx-auto mb-6 lg:mb-8">
                    <div className="w-full h-full bg-gradient-to-br from-white via-slate-50 to-slate-100 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-105 transition-all duration-700 border border-slate-200/50 shadow-xl">
                      <div className="text-slate-600 group-hover:text-slate-900 transition-all duration-500 transform group-hover:scale-110">
                        <RotateCcw size={72} className="lg:w-16 lg:h-16 xl:w-20 xl:h-20" strokeWidth={1.5} />
                      </div>
                    </div>
                    <div className="absolute -top-2 -right-2 lg:-top-3 lg:-right-3 xl:-top-4 xl:-right-4 w-8 h-8 xl:w-10 xl:h-10 bg-gradient-to-br from-slate-800 via-slate-900 to-black rounded-full flex items-center justify-center text-sm xl:text-base font-light text-white shadow-xl group-hover:scale-110 transition-all duration-700 border border-slate-600">
                      <span className="drop-shadow-lg">{index + 1}</span>
                    </div>
                  </div>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-xl xl:text-2xl 2xl:text-3xl font-extralight text-slate-900 mb-3 sm:mb-4 lg:mb-6 tracking-wide group-hover:text-slate-700 transition-colors duration-500 leading-tight">
                {step.title}
              </h3>
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg lg:text-base xl:text-lg 2xl:text-xl font-light group-hover:text-slate-700 transition-colors duration-500 max-w-sm mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="hidden lg:block relative mt-12 lg:mt-20">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full max-w-4xl xl:max-w-5xl">
            <div className="flex justify-between items-center px-12 sm:px-16 lg:px-20 xl:px-24">
              {[0, 1, 2].map((index) => (
                <div key={index} className="flex-1 relative">
                  <div className="h-px bg-gradient-to-r from-slate-300 via-slate-400 to-slate-300 opacity-40"></div>
                  <div className="absolute top-1/2 right-0 transform -translate-y-1/2 w-2 h-2 lg:w-3 lg:h-3 bg-slate-400 rounded-full opacity-60 shadow-sm"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
