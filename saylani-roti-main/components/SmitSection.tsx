
import React, { useState } from 'react';
import type { StudentDetails } from '../types';
import StudentCard from './StudentCard';

const SmitSection: React.FC = () => {
    const [isRegistered, setIsRegistered] = useState(false);
    const [studentDetails, setStudentDetails] = useState<StudentDetails | null>(null);
    const [formData, setFormData] = useState({ name: '', contact: '', course: 'Web & Mobile App Development' });
    
    const courses = [
        'Web & Mobile App Development',
        'Certified Cloud Native & AI Specialist',
        'Graphic Design & Video Editing',
        'Digital Marketing',
        'Cyber Security',
    ];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newStudent: StudentDetails = {
            id: `SMIT-${Math.floor(10000 + Math.random() * 90000)}`,
            ...formData,
        };
        setStudentDetails(newStudent);
        setIsRegistered(true);
        console.log('Registration Submitted:', newStudent);
    };

    return (
        <section id="smit" className="py-16 sm:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-base font-semibold leading-7 text-saylaniGreen">Empowering the Future</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Saylani Mass IT Training</p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Providing free, high-quality IT education to youth, enabling them to build successful careers in the tech industry and contribute to the digital economy.
                    </p>
                </div>

                <div className="mt-16 max-w-2xl mx-auto">
                    <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
                        {!isRegistered ? (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Student Registration Form</h3>
                                <div>
                                    <label htmlFor="studentName" className="block text-sm font-medium leading-6 text-gray-900">Full Name</label>
                                    <div className="mt-2">
                                        <input type="text" name="name" id="studentName" required value={formData.name} onChange={handleInputChange} className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-saylaniGreen sm:text-sm sm:leading-6" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="contact" className="block text-sm font-medium leading-6 text-gray-900">Contact Number</label>
                                    <div className="mt-2">
                                        <input type="tel" name="contact" id="contact" required value={formData.contact} onChange={handleInputChange} className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-saylaniGreen sm:text-sm sm:leading-6" placeholder="0300-1234567" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="course" className="block text-sm font-medium leading-6 text-gray-900">Select Course</label>
                                    <div className="mt-2">
                                        <select id="course" name="course" value={formData.course} onChange={handleInputChange} className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-saylaniGreen sm:text-sm sm:leading-6">
                                            {courses.map(c => <option key={c}>{c}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500">
                                    By submitting this form, you agree to our terms and conditions. An entrance test will be conducted, and admission is subject to passing the test and an interview.
                                </p>
                                <button type="submit" className="w-full flex justify-center rounded-md bg-saylaniGreen px-3 py-2 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saylaniGreen transition-transform duration-200 hover:scale-105">
                                    Register Now
                                </button>
                            </form>
                        ) : (
                            studentDetails && <StudentCard details={studentDetails} />
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SmitSection;
