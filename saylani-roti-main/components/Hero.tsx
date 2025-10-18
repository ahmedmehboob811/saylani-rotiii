
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-white">
        <div className="absolute inset-0">
            <img className="w-full h-full object-cover" src="https://picsum.photos/1600/900?grayscale&blur=2" alt="Community help" />
            <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
            <div className="max-w-2xl text-center mx-auto">
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Serving Humanity, One Meal, One Skill at a Time.
                </h1>
                <p className="mt-6 text-lg text-gray-200">
                    Join Saylani Welfare Trust in our mission to alleviate hunger and empower communities through education and support.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                    <a href="#roti-bank" className="rounded-md bg-saylaniGreen px-5 py-3 text-base font-semibold text-white shadow-sm hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 transition-transform duration-200 hover:scale-105">
                        Donate Now
                    </a>
                    <a href="#smit" className="text-base font-semibold leading-6 text-white hover:text-gray-300">
                        Enroll in a Course <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </div>
    </section>
  );
};

export default Hero;
