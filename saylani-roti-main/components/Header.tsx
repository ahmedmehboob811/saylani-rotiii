
import React from 'react';
import SaylaniLogo from './icons/SaylaniLogo';

const Header: React.FC = () => {
  const navLinks = [
    { href: '#roti-bank', label: 'Roti Bank' },
    { href: '#smit', label: 'IT Training' },
    { href: '#appointment', label: 'Appointments' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <a href="#" className="text-saylaniGreen">
                <SaylaniLogo className="h-10 w-auto" />
            </a>
          </div>
          <nav className="hidden md:flex md:space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-medium text-gray-500 hover:text-saylaniGreen transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center space-x-2">
            <a href="#" className="text-sm font-semibold text-gray-600 hover:text-saylaniGreen">
              Sign In
            </a>
            <a
              href="#"
              className="px-4 py-2 text-sm font-semibold text-white bg-saylaniGreen rounded-md hover:bg-green-800 transition-colors duration-200 shadow-sm"
            >
              Sign Up
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
