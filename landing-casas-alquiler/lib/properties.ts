
import { Property } from '@/types/property';

export const properties: Property[] = [
    {
        id: '1',
        title: 'Casa Moderna en Zona Residencial',
        price: 350000,
        location: {
            address: 'Calle Principal 123',
            city: 'Buenos Aires',
            coordinates: {
                lat: -34.6037,
                lng: -58.3816
            }
        },
        description: 'Hermosa casa moderna ubicada en una zona residencial tranquila y segura. Cuenta con amplios espacios, excelente iluminación natural y un diseño contemporáneo que combina funcionalidad y estilo. Ideal para familias que buscan comodidad y calidad de vida.',
        features: {
            bedrooms: 3,
            bathrooms: 2,
            area: 150,
            parking: 2
        },
        images: [
            'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop'
        ],
        mainImage: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop',
        contact: {
            name: 'María González',
            phone: '+54 11 1234-5678',
            email: 'contacto@propiedades.com'
        },
        amenities: ['Jardín', 'Terraza', 'Cocina equipada', 'Calefacción', 'Aire acondicionado']
    },
    {
        id: '2',
        title: 'Departamento Luminoso en el Centro',
        price: 280000,
        location: {
            address: 'Av. Libertador 456',
            city: 'Córdoba',
            coordinates: {
                lat: -31.4201,
                lng: -64.1888
            }
        },
        description: 'Amplio departamento en pleno centro de la ciudad, con excelente conectividad y servicios. Perfecto para profesionales o parejas que buscan vivir cerca de todo. Edificio con seguridad 24/7 y amenities de primera categoría.',
        features: {
            bedrooms: 2,
            bathrooms: 1,
            area: 85,
            parking: 1
        },
        images: [
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1502672260066-6bc35f0af07e?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=600&fit=crop'
        ],
        mainImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
        contact: {
            name: 'Carlos Rodríguez',
            phone: '+54 351 987-6543',
            email: 'contacto@propiedades.com'
        },
        amenities: ['Gimnasio', 'Piscina', 'Seguridad 24/7', 'Ascensor', 'Sum']
    },
    {
        id: '3',
        title: 'Chalet con Piscina y Gran Jardín',
        price: 420000,
        location: {
            address: 'Barrio Cerrado Los Álamos',
            city: 'Rosario',
            coordinates: {
                lat: -32.9468,
                lng: -60.6393
            }
        },
        description: 'Espectacular chalet en barrio privado, rodeado de naturaleza y tranquilidad. Cuenta con una hermosa piscina, amplio jardín y espacios ideales para el disfrute familiar. Seguridad las 24 horas y excelente calidad constructiva.',
        features: {
            bedrooms: 4,
            bathrooms: 3,
            area: 220,
            parking: 3
        },
        images: [
            'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop'
        ],
        mainImage: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
        contact: {
            name: 'Ana Martínez',
            phone: '+54 341 456-7890',
            email: 'contacto@propiedades.com'
        },
        amenities: ['Piscina', 'Jardín amplio', 'Quincho', 'Seguridad', 'Portón eléctrico', 'Parrilla']
    },
    {
        id: '4',
        title: 'Loft Estilo Industrial',
        price: 195000,
        location: {
            address: 'Palermo Soho 789',
            city: 'Buenos Aires',
            coordinates: {
                lat: -34.5875,
                lng: -58.4209
            }
        },
        description: 'Moderno loft con diseño industrial en el corazón de Palermo. Techos altos, grandes ventanales y un ambiente único que combina lo vintage con lo contemporáneo. Perfecto para artistas, creativos o quienes buscan un espacio diferente.',
        features: {
            bedrooms: 1,
            bathrooms: 1,
            area: 65,
            parking: 0
        },
        images: [
            'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1515263487990-61b07816b324?w=800&h=600&fit=crop'
        ],
        mainImage: 'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800&h=600&fit=crop',
        contact: {
            name: 'Pablo Fernández',
            phone: '+54 11 9876-5432',
            email: 'contacto@propiedades.com'
        },
        amenities: ['Techos altos', 'Ventanales grandes', 'Cocina integrada', 'Zona comercial']
    },
    {
        id: '5',
        title: 'Casa de Campo con Vista Panorámica',
        price: 385000,
        location: {
            address: 'Ruta 38 Km 15',
            city: 'Mendoza',
            coordinates: {
                lat: -32.8895,
                lng: -68.8458
            }
        },
        description: 'Increíble casa de campo con vistas panorámicas a la montaña. Construcción de calidad superior con materiales nobles, amplios espacios y en perfecta armonía con la naturaleza. Ideal para quienes buscan paz y conexión con el entorno.',
        features: {
            bedrooms: 3,
            bathrooms: 2,
            area: 180,
            parking: 2
        },
        images: [
            'https://images.unsplash.com/photo-1571055107559-3e67626fa8be?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop'
        ],
        mainImage: 'https://images.unsplash.com/photo-1571055107559-3e67626fa8be?w=800&h=600&fit=crop',
        contact: {
            name: 'Laura Sánchez',
            phone: '+54 261 234-5678',
            email: 'contacto@propiedades.com'
        },
        amenities: ['Vista a la montaña', 'Galería', 'Hogar a leña', 'Bodega', 'Huerta']
    }
];

export const getPropertyById = (id: string): Property | undefined => {
    return properties.find(property => property.id === id);
};