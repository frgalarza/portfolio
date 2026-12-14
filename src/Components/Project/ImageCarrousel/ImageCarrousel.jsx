import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ImageCarousel = ({ images = [], altPrefix = 'Proyecto' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images.length) return null;

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative group/carousel aspect-video w-full bg-slate-950 overflow-hidden border-b border-slate-800">
      {/* Imagen actual */}
      <img
        src={images[currentIndex]}
        alt={`${altPrefix} - captura ${currentIndex + 1}`}
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/carousel:scale-[1.03]"
      />

      {/* Degradado inferior sutil para que se lean bien los puntitos */}
      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-950/80 to-transparent pointer-events-none" />

      {/* Controles izquierda / derecha (solo si hay más de 1 imagen) */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Imagen anterior"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-midnight/80 border border-slate-700/80 text-slate-200 hover:text-sky-400 hover:border-sky-400 opacity-85 sm:opacity-0 sm:group-hover/carousel:opacity-100 transition-all"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Siguiente imagen"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-midnight/80 border border-slate-700/80 text-slate-200 hover:text-sky-400 hover:border-sky-400 opacity-85 sm:opacity-0 sm:group-hover/carousel:opacity-100 transition-all"
          >
            <ChevronRight size={18} />
          </button>

          {/* Indicadores de slide */}
          <div className="absolute bottom-2.5 inset-x-0 flex justify-center gap-1.5">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`Ir a imagen ${index + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  index === currentIndex
                    ? 'w-5 bg-sky-400'
                    : 'w-1.5 bg-slate-400/50 hover:bg-slate-300'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ImageCarousel;