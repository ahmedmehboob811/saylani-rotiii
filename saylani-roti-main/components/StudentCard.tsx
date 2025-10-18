
import React from 'react';
import type { StudentDetails } from '../types';
import SaylaniLogo from './icons/SaylaniLogo';
import UserIcon from './icons/UserIcon';

interface StudentCardProps {
  details: StudentDetails;
}

const StudentCard: React.FC<StudentCardProps> = ({ details }) => {
  return (
    <div className="text-center py-10">
        <svg className="mx-auto h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="mt-4 text-xl font-semibold text-gray-900">Registration Successful!</h3>
        <p className="mt-2 text-gray-600 mb-8">Your student card has been generated. Please save a screenshot for your records.</p>
        
        <div className="max-w-sm mx-auto bg-white rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300">
            <div className="bg-saylaniGreen p-4 rounded-t-xl">
                <SaylaniLogo className="h-8 w-auto text-white" />
                <h4 className="text-white text-center text-xs font-bold uppercase tracking-widest mt-1">Mass IT Training Program</h4>
            </div>
            <div className="p-6">
                <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-full bg-gray-100 ring-2 ring-saylaniLightGreen">
                       <UserIcon className="h-12 w-12 text-gray-400" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Name</p>
                        <h5 className="text-lg font-bold text-gray-900">{details.name}</h5>
                    </div>
                </div>
                <div className="mt-6 border-t pt-4 space-y-3 text-left">
                    <div>
                        <p className="text-xs text-gray-500">Student ID</p>
                        <p className="font-mono text-sm text-gray-800">{details.id}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Course</p>
                        <p className="font-semibold text-sm text-saylaniGreen">{details.course}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Contact</p>
                        <p className="font-mono text-sm text-gray-800">{details.contact}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default StudentCard;
