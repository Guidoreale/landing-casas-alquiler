interface MapEmbedProps {
    lat: number;
    lng: number;
    address: string;
}

export default function MapEmbed({ lat, lng, address }: MapEmbedProps) {
    const mapUrl = `https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&q=${lat},${lng}&zoom=15`;

    return (
        <div className="w-full">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Ubicación</h3>
            <div className="rounded-lg overflow-hidden shadow-md border border-gray-200">
                <iframe
                    src={mapUrl}
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full"
                    data-testid="google-map"
                />
            </div>
            <p className="text-gray-600 mt-3 flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {address}
            </p>
        </div>
    );
}