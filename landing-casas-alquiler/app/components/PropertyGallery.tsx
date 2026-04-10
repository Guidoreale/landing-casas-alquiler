'use client';

import { useState } from 'react';
import Image from 'next/image';

interface PropertyGalleryProps {
    images: string[];
    title: string;
}

export default function PropertyGallery({ images, title }: PropertyGalleryProps) {
    const [selectedImage, setSelectedImage] = useState(0);
    const [showLightbox, setShowLightbox] = useState(false);

    const nextImage = () => {
        setSelectedImage((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setSelectedImage((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <>
            <div className="space-y-4">
                {/* Imagen principal */}
                <div
                    className="relative h-96 md:h-[500px] rounded-lg overflow-hidden cursor-pointer group"
                    onClick={() => setShowLightbox(true)}
                    data-testid="main-gallery-image"
                >
                    <Image
                        src={images[selectedImage]}
                        alt={`${title} - Imagen ${selectedImage + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 1200px"
                        priority
                    />
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity flex items-center justify-center">
                        <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                    </div>
                </div>

                {/* Miniaturas */}
                <div className="grid grid-cols-4 gap-2 md:gap-4">
                    {images.map((image, index) => (
                        <div
                            key={index}
                            className={`relative h-20 md:h-24 rounded-lg overflow-hidden cursor-pointer transition-all ${selectedImage === index
                                ? 'ring-2 ring-blue-500 ring-offset-2'
                                : 'hover:opacity-75'
                                }`}
                            onClick={() => setSelectedImage(index)}
                            data-testid={`thumbnail-${index}`}
                        >
                            <Image
                                src={image}
                                alt={`${title} - Miniatura ${index + 1}`}
                                fill
                                className="object-cover"
                                sizes="200px"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {showLightbox && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4"
                    onClick={() => setShowLightbox(false)}
                    data-testid="lightbox-modal"
                >
                    <button
                        onClick={() => setShowLightbox(false)}
                        className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
                        data-testid="close-lightbox"
                    >
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <button
                        onClick={(e) => { e.stopPropagation(); prevImage(); }}
                        className="absolute left-4 text-white hover:text-gray-300 transition-colors"
                        data-testid="prev-image"
                    >
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    <div className="relative w-full max-w-5xl h-[80vh]" onClick={(e) => e.stopPropagation()}>
                        <Image
                            src={images[selectedImage]}
                            alt={`${title} - Imagen ${selectedImage + 1}`}
                            fill
                            className="object-contain"
                            sizes="100vw"
                        />
                    </div>

                    <button
                        onClick={(e) => { e.stopPropagation(); nextImage(); }}
                        className="absolute right-4 text-white hover:text-gray-300 transition-colors"
                        data-testid="next-image"
                    >
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm">
                        {selectedImage + 1} / {images.length}
                    </div>
                </div>
            )}
        </>
    );
}