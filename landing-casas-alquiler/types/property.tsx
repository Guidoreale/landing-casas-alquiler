export interface Property {
    id: string;
    title: string;
    price: number;
    location: {
        address: string;
        city: string;
        coordinates: {
            lat: number;
            lng: number;
        };
    };
    description: string;
    features: {
        bedrooms: number;
        bathrooms: number;
        area: number;
        parking: number;
    };
    images: string[];
    mainImage: string;
    contact: {
        name: string;
        phone: string;
        email: string;
    };
    amenities: string[];
}
