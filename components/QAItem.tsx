
import React, { useState } from 'react';
import { Bot, Loader2, Volume2 } from 'lucide-react';
import { QAPair } from '../types';
import { playTextToSpeech } from '../services/geminiService';

interface QAItemProps {
  data: QAPair;
  index: number;
}

export const QAItem: React.FC<QAItemProps> = ({ data, index }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    try {
      await playTextToSpeech(data.answer);
    } catch (error) {
      console.error("Playback failed", error);
    } finally {
      setIsPlaying(false);
    }
  };

  return (
    <div className="group transition-all duration-300 hover:scale-[1.01]">
      <div className="flex items-start gap-4 mb-3">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center border-4 border-orange-50 shadow-sm">
          <span className="text-orange-500 font-extrabold text-xl">؟</span>
        </div>
        <div className="flex-1 bg-orange-50 rounded-[2rem] rounded-tr-none p-5 border border-orange-100 shadow-lg shadow-orange-100/50">
           <h3 className="text-lg font-bold text-gray-800 leading-relaxed">{data.question}</h3>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center border-4 border-blue-50 shadow-sm">
           <Bot className="w-7 h-7 text-blue-600" />
        </div>
        <div className="flex-1 bg-white rounded-[2rem] rounded-tr-none p-6 border border-gray-100 shadow-xl shadow-blue-100/40 relative overflow-hidden">
           {/* Decorative background blob */}
           <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-transparent rounded-full mix-blend-multiply opacity-60 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
           
           <p className="text-gray-700 leading-8 text-lg mb-4 relative z-10 font-medium">
             {data.answer}
           </p>

           <div className="flex justify-end mt-2 relative z-10">
             <button 
                onClick={handlePlay}
                disabled={isPlaying}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all duration-300 shadow-md active:scale-95 ${
                  isPlaying 
                    ? 'bg-green-100 text-green-700 border border-green-200 cursor-wait' 
                    : 'bg-gradient-to-r from-blue-400 to-indigo-500 text-white hover:shadow-lg hover:shadow-blue-200 hover:-translate-y-0.5 border border-transparent'
                }`}
             >
                {isPlaying ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>جاري التحدث...</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-5 h-5" />
                    <span>اسمع الروبوت</span>
                  </>
                )}
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};
