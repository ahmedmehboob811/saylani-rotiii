import React from 'react';

const CalendlySection: React.FC = () => {
    const calendlyUrl = "https://calendly.com/saylani-welfare"; // Replace with a real Calendly link

    return (
        <section id="appointment" className="py-16 sm:py-24 bg-saylaniGreen text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-base font-semibold leading-7 text-brandGold">Collaborate With Us</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Schedule an Appointment</p>
                    <p className="mt-6 text-lg leading-8 text-gray-200">
                        Whether you're a potential collaborator, a corporate partner, or an individual wanting to discuss how you can help, we'd love to connect. Please schedule a meeting with our team at your convenience.
                    </p>
                </div>

                <div className="mt-16 max-w-4xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
                    <div 
                        className="calendly-inline-widget"
                        data-url={calendlyUrl}
                        style={{ minWidth: '320px', height: '700px' }}
                    >
                       <div className="h-full flex items-center justify-center text-gray-600 p-4 text-center">
                           Loading booking calendar...
                       </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CalendlySection;