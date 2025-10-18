
import React from 'react';
import SaylaniLogo from './icons/SaylaniLogo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <SaylaniLogo className="h-10 w-auto" />
            <p className="mt-4 text-sm text-gray-400 max-w-md">
              Saylani Welfare International Trust is a non-profit organization dedicated to serving humanity through various welfare projects, including food distribution, education, healthcare, and more.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#roti-bank" className="text-gray-400 hover:text-white">Roti Bank</a></li>
              <li><a href="#smit" className="text-gray-400 hover:text-white">IT Training</a></li>
              <li><a href="#appointment" className="text-gray-400 hover:text-white">Appointments</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-white">FAQs</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase">Contact Us</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-400">
              <li>A-25, Bahadurabad, Karachi</li>
              <li>UAN: 111-729-526</li>
              <li>info@saylaniwelfare.com</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Saylani Welfare International Trust. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
