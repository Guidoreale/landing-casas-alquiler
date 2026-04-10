'use client';


interface ContactInfo {
    name: string;
    phone: string;
    email: string;
}

interface ContactSectionProps {
    contact: ContactInfo;
}

export default function ContactSection({ contact }: ContactSectionProps) {
    return (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 md:p-8 border border-blue-100">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Información de Contacto</h3>

            <div className="space-y-4">
                <div className="flex items-start gap-3">
                    <div className="bg-blue-100 rounded-full p-2 mt-1">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600 font-medium">Contacto</p>
                        <p className="text-gray-900 font-semibold">{contact.name}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <div className="bg-green-100 rounded-full p-2 mt-1">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600 font-medium">Teléfono</p>
                        <a
                            href={`tel:${contact.phone.replace(/\s/g, '')}`}
                            className="text-gray-900 font-semibold hover:text-blue-600 transition-colors"
                            data-testid="contact-phone"
                        >
                            {contact.phone}
                        </a>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <div className="bg-purple-100 rounded-full p-2 mt-1">
                        <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600 font-medium">Email</p>
                        <a
                            href={`mailto:${contact.email}`}
                            className="text-gray-900 font-semibold hover:text-blue-600 transition-colors break-all"
                            data-testid="contact-email"
                        >
                            {contact.email}
                        </a>
                    </div>
                </div>
            </div>

            <button
                onClick={() => window.location.href = `mailto:${contact.email}`}
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg"
                data-testid="contact-button"
            >
                Contactar por Email
            </button>
        </div>
    );
}