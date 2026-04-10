import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPropertyById, properties } from '@/lib/properties';
import PropertyGallery from '@/app/components/PropertyGallery';
import MapEmbed from '@/app/components/MapEmbed';
import ContactSection from '@/app/components/ContactSection';

interface PageProps {
    params: { id: string };
}

// Generar rutas estáticas
export async function generateStaticParams() {
    return properties.map((property) => ({
        id: property.id,
    }));
}

export default async function PropertyDetailPage({ params }: PageProps) {
    const { id } = await params;
    const property = getPropertyById(id);

    if (!property) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header with back button */}
            <div className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                        data-testid="back-to-home"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Volver al listado
                    </Link>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                {/* Title and Price */}
                <div className="mb-8">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900" data-testid="property-title">
                            {property.title}
                        </h1>
                        <div className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md">
                            <p className="text-sm font-medium">Precio</p>
                            <p className="text-2xl font-bold" data-testid="property-price">
                                ${property.price.toLocaleString('es-AR')}
                            </p>
                        </div>
                    </div>
                    <p className="text-lg text-gray-600 flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {property.location.address}, {property.location.city}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-8">
                        <PropertyGallery images={property.images} title={property.title} />

                        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Características</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                <div className="text-center p-4 bg-gray-50 rounded-lg">
                                    <svg className="w-8 h-8 mx-auto mb-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                    </svg>
                                    <p className="text-2xl font-bold text-gray-900">{property.features.bedrooms}</p>
                                    <p className="text-sm text-gray-600">Habitaciones</p>
                                </div>

                                <div className="text-center p-4 bg-gray-50 rounded-lg">
                                    <svg className="w-8 h-8 mx-auto mb-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                                    </svg>
                                    <p className="text-2xl font-bold text-gray-900">{property.features.bathrooms}</p>
                                    <p className="text-sm text-gray-600">Baños</p>
                                </div>

                                <div className="text-center p-4 bg-gray-50 rounded-lg">
                                    <svg className="w-8 h-8 mx-auto mb-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                    </svg>
                                    <p className="text-2xl font-bold text-gray-900">{property.features.area}</p>
                                    <p className="text-sm text-gray-600">m²</p>
                                </div>

                                <div className="text-center p-4 bg-gray-50 rounded-lg">
                                    <svg className="w-8 h-8 mx-auto mb-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                    <p className="text-2xl font-bold text-gray-900">{property.features.parking}</p>
                                    <p className="text-sm text-gray-600">Cocheras</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Descripción</h2>
                            <p className="text-gray-700 leading-relaxed" data-testid="property-description">
                                {property.description}
                            </p>
                        </div>

                        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Comodidades</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {property.amenities.map((amenity, index) => (
                                    <div key={index} className="flex items-center gap-2 text-gray-700">
                                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>{amenity}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                            <MapEmbed
                                lat={property.location.coordinates.lat}
                                lng={property.location.coordinates.lng}
                                address={`${property.location.address}, ${property.location.city}`}
                            />
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-8">
                            <ContactSection contact={property.contact} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}