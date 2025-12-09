
import React from 'react';
import { User, Award, BookUser } from 'lucide-react';

interface PersonCardProps {
  role: 'مدير المدرسة' | 'المعلم' | 'الطالب';
  name: string;
  iconType: 'principal' | 'teacher' | 'student';
  imageSrc?: string;
}

export const PersonCard: React.FC<PersonCardProps> = ({ role, name, iconType, imageSrc }) => {
  const getIcon = () => {
    switch (iconType) {
      case 'principal': return <Award className="w-6 h-6 text-emerald-600" />;
      case 'teacher': return <BookUser className="w-6 h-6 text-blue-600" />;
      case 'student': return <User className="w-6 h-6 text-indigo-600" />;
      default: return <User className="w-6 h-6" />;
    }
  };

  const getBgColor = () => {
    switch (iconType) {
      case 'principal': return 'bg-emerald-50 border-emerald-100';
      case 'teacher': return 'bg-blue-50 border-blue-100';
      case 'student': return 'bg-indigo-50 border-indigo-100';
      default: return 'bg-gray-50';
    }
  };

  return (
    <div className={`p-4 rounded-xl border-2 ${getBgColor()} flex items-center space-x-4 space-x-reverse transition-transform hover:scale-105 duration-300 shadow-sm`}>
      <div className="flex-shrink-0">
        {imageSrc ? (
          <img 
            src={imageSrc} 
            alt={name} 
            className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
          />
        ) : (
          <div className="p-3 bg-white rounded-full shadow-inner">
            {getIcon()}
          </div>
        )}
      </div>
      <div>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">{role}</p>
        <p className="text-lg font-bold text-gray-800 break-words max-w-[150px]">{name}</p>
      </div>
    </div>
  );
};
