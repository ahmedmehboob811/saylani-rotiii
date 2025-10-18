import React, { useState, useId } from 'react';
import type { DonationDetails } from '../types';
import ChevronDownIcon from './icons/ChevronDownIcon';

const FAQItem: React.FC<{ question: string; children: React.ReactNode }> = ({ question, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const buttonId = useId();
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        id={buttonId}
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full py-5 text-left font-medium text-gray-700 hover:text-saylaniGreen focus:outline-none focus-visible:ring focus-visible:ring-saylaniGreen focus-visible:ring-opacity-75"
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span className="text-md font-semibold">{question}</span>
        <ChevronDownIcon className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div 
          id={panelId} 
          role="region"
          aria-labelledby={buttonId}
          className="pt-2 pb-4 text-gray-600"
        >
          <p className="text-base leading-relaxed">{children}</p>
        </div>
      )}
    </div>
  );
};


const RotiBankSection: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'about' | 'donate'>('about');
    const [donationDetails, setDonationDetails] = useState<DonationDetails>({ name: '', email: '', amount: '', type: 'Cash' });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [emailError, setEmailError] = useState('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setDonationDetails(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(donationDetails.email)) {
            setEmailError('Please enter a valid email address.');
            return;
        }
        
        setEmailError('');
        console.log('Donation Submitted:', donationDetails);
        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            setDonationDetails({ name: '', email: '', amount: '', type: 'Cash' });
        }, 5000);
    };

    return (
        <section id="roti-bank" className="py-16 sm:py-24 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-base font-semibold leading-7 text-saylaniGreen">Nourishing Communities</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Saylani Roti Bank</p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Fighting hunger with compassion. Our Roti Bank provides free, nutritious meals to thousands of people daily, ensuring no one goes to bed hungry.
                    </p>
                </div>

                <div className="mt-16 max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="flex border-b">
                        <button onClick={() => setActiveTab('about')} className={`flex-1 p-4 text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === 'about' ? 'bg-saylaniGreen text-white' : 'text-gray-500 hover:bg-gray-100'}`}>
                            About the Program
                        </button>
                        <button onClick={() => setActiveTab('donate')} className={`flex-1 p-4 text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === 'donate' ? 'bg-saylaniGreen text-white' : 'text-gray-500 hover:bg-gray-100'}`}>
                            Make a Donation
                        </button>
                    </div>

                    <div className="p-6 sm:p-8">
                        {activeTab === 'about' && (
                             <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Our Mission Against Hunger</h3>
                                <p className="text-gray-600 mb-4">
                                Saylani Roti Bank is a cornerstone of our welfare activities. It operates with the sole purpose of eradicating hunger by providing hot, fresh meals to the underprivileged, including daily wagers, the homeless, and families in distress. 
                                </p>
                                <p className="text-gray-600">
                                With multiple distribution points across major cities, we leverage a network of donors, volunteers, and staff to cook and distribute thousands of meals every single day. Your support helps us keep our kitchens running and expand our reach to more people in need.
                                </p>
                            </div>
                        )}

                        {activeTab === 'donate' && !isSubmitted &&(
                             <form onSubmit={handleSubmit} className="space-y-6">
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Contribution Matters</h3>
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900">Full Name</label>
                                    <div className="mt-2">
                                        <input type="text" name="name" id="name" required value={donationDetails.name} onChange={handleInputChange} className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-saylaniGreen sm:text-sm sm:leading-6" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">Email Address</label>
                                    <div className="mt-2">
                                        <input type="email" name="email" id="email" required value={donationDetails.email} onChange={handleInputChange} className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-saylaniGreen sm:text-sm sm:leading-6" />
                                    </div>
                                    {emailError && <p className="mt-2 text-sm text-red-600">{emailError}</p>}
                                </div>
                                <div>
                                    <label htmlFor="amount" className="block text-sm font-medium leading-6 text-gray-900">Donation Amount (PKR)</label>
                                    <div className="mt-2">
                                        <input type="number" name="amount" id="amount" required value={donationDetails.amount} onChange={handleInputChange} className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-saylaniGreen sm:text-sm sm:leading-6" placeholder="5000" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="type" className="block text-sm font-medium leading-6 text-gray-900">Donation Type</label>
                                    <div className="mt-2">
                                        <select id="type" name="type" value={donationDetails.type} onChange={handleInputChange} className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-saylaniGreen sm:text-sm sm:leading-6">
                                            <option>Cash</option>
                                            <option>Food</option>
                                        </select>
                                    </div>
                                </div>
                                <button type="submit" className="w-full flex justify-center rounded-md bg-saylaniGreen px-3 py-2 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saylaniGreen transition-transform duration-200 hover:scale-105">
                                    Donate Securely
                                </button>
                            </form>
                        )}
                         {activeTab === 'donate' && isSubmitted && (
                             <div className="text-center py-10">
                                <svg className="mx-auto h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <h3 className="mt-4 text-xl font-semibold text-gray-900">Thank You for Your Generosity!</h3>
                                <p className="mt-2 text-gray-600">Your donation has been received. A confirmation email will be sent to you shortly. JazakAllah Khair.</p>
                            </div>
                        )}
                    </div>
                </div>

                <div id="faq" className="mt-16 max-w-4xl mx-auto">
                     <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">Frequently Asked Questions</h3>
                     <div className="mt-8 space-y-2 bg-white p-6 sm:p-8 rounded-xl shadow-lg">
                        <FAQItem question="Where are the Roti Bank locations?">
                           We have multiple locations across Karachi, Lahore, Islamabad and other major cities. Please visit our main website or call our helpline for the address of the location nearest to you.
                        </FAQItem>
                        <FAQItem question="What are the meal schedules?">
                           Meals are typically served twice a day. Lunch is distributed from 12:30 PM to 2:00 PM, and dinner is served from 7:00 PM to 8:30 PM. Timings may vary slightly by location.
                        </FAQItem>
                         <FAQItem question="How can I donate food instead of cash?">
                           We welcome donations of cooked meals or raw food items like flour, rice, lentils, and oil. Please contact your nearest Saylani branch to coordinate the logistics for food donations to ensure quality and timely distribution.
                        </FAQItem>
                     </div>
                </div>
            </div>
        </section>
    );
};

export default RotiBankSection;