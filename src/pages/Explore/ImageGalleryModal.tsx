import { ArrowLeft, ArrowRight, X } from "lucide-react";

interface ImageGalleryModalProps {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next' | 'goto', index?: number) => void;
}

const ImageGalleryModal = ({ images, currentIndex, onClose, onNavigate }: ImageGalleryModalProps) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
      <div className="relative w-full h-full flex items-center justify-center p-4">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
        >
          <X className="w-8 h-8" />
        </button>

        {/* Navigation arrows */}
        <button
          onClick={() => onNavigate('prev')}
          className="absolute left-4 text-white hover:text-gray-300 z-10"
          disabled={images.length <= 1}
        >
          <ArrowLeft className="w-8 h-8" />
        </button>

        <button
          onClick={() => onNavigate('next')}
          className="absolute right-4 text-white hover:text-gray-300 z-10"
          disabled={images.length <= 1}
        >
          <ArrowRight className="w-8 h-8" />
        </button>

        {/* Main image */}
        <div className="max-w-4xl max-h-full">
          <img
            src={images[currentIndex]}
            alt={`Gallery image ${currentIndex + 1}`}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* Thumbnail strip */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
            <div className="flex gap-2 bg-black bg-opacity-50 p-2 rounded-lg">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => onNavigate('goto', index)}
                  className={`w-16 h-12 rounded overflow-hidden ${
                    index === currentIndex ? 'ring-2 ring-white' : ''
                  }`}
                >
                  <img
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageGalleryModal