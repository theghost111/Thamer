
import React, { useState, useEffect } from 'react';
import { Sparkles, Printer, Volume2, RotateCcw, Mic, X, Radio, Edit3, Calculator, FlaskConical, BookOpen, ClipboardCheck } from 'lucide-react';
import { PersonCard } from './components/PersonCard';
import { QAItem } from './components/QAItem';
import { NafisModal } from './components/NafisModal';
import { generateAIQuestions, generateReportImage, startLiveSession, stopLiveSession } from './services/geminiService';
import { QAPair, GeneratorStatus } from './types';

// Default Data with Saudi Dialect Flavor focused on Benefits
const INITIAL_QA: QAPair[] = [
  {
    question: "يا روبوت، كيف تقدر تساعدني في المدرسة؟",
    answer: "أهلاً يا صديقي المبتكر! أنا أقدر أراجع معك الدروس، وأشرح لك المسائل الصعبة، وأعطيك معلومات جديدة تخليك الأول على الفصل!"
  },
  {
    question: "هل تقدر تساعدنا في البيت يا ذكي؟",
    answer: "أكيد! أقدر أتحكم في أنوار الغرفة، وأنظف الأرض، وحتى أذكرك بوقت الصلاة ووقت النوم عشان تكون نشيط."
  },
  {
    question: "كيف يستفيد الدكتور من الروبوت؟",
    answer: "سؤال ممتاز! أنا أساعد الدكتور في العمليات الدقيقة، وأحلل الأشعة بسرعة عشان نعالج المرضى ويصيرون طيبين."
  }
];

// Default Student Avatar URL (Fallback) - Generic Student Icon
const DEFAULT_AVATAR_URL = "https://l.top4top.io/s_3630119uh1.png";
// Project/Robot Avatar URL - Friendly colorful 3D Robot
const ROBOT_AVATAR_URL = "https://cdn-icons-png.flaticon.com/512/9308/9308232.png";
// Fallback Avatar URL - Friendly Robot if student image fails
const FALLBACK_AVATAR_URL = "https://cdn-icons-png.flaticon.com/512/4712/4712139.png";

const App: React.FC = () => {
  const [questions, setQuestions] = useState<QAPair[]>(INITIAL_QA);
  const [status, setStatus] = useState<GeneratorStatus>(GeneratorStatus.IDLE);
  const [reportImage, setReportImage] = useState<string | null>(null);
  
  // Editable Student Name State
  const [studentName, setStudentName] = useState<string>("ثامر محمد الحربي");
  // Student Avatar State (Static, fallback only)
  const [studentAvatar, setStudentAvatar] = useState<string>(DEFAULT_AVATAR_URL);
  
  // Category State
  const [category, setCategory] = useState<string>('general');
  
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [liveStatus, setLiveStatus] = useState<'connecting' | 'connected' | 'error'>('connecting');
  const [isNafisModalOpen, setIsNafisModalOpen] = useState(false);

  const handleGenerate = async () => {
    setStatus(GeneratorStatus.LOADING);
    setReportImage(null);
    
    try {
      // Run both generations in parallel for speed
      const [newQuestions, newImage] = await Promise.all([
        generateAIQuestions(category, studentName),
        generateReportImage()
      ]);
      
      if (newQuestions && newQuestions.length > 0) {
        setQuestions(newQuestions);
      }
      if (newImage) {
        setReportImage(newImage);
      }
      
      setStatus(GeneratorStatus.SUCCESS);
    } catch (error) {
      console.error("Failed to generate", error);
      setStatus(GeneratorStatus.ERROR);
    }
  };

  const handleReset = () => {
    setQuestions(INITIAL_QA);
    setReportImage(null);
    setStatus(GeneratorStatus.IDLE);
    setCategory('general');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleAvatarError = () => {
    if (studentAvatar !== FALLBACK_AVATAR_URL) {
      setStudentAvatar(FALLBACK_AVATAR_URL);
    }
  };

  // Live Session Handlers
  const toggleLiveSession = async () => {
    if (isLiveActive) {
      // Stop session
      await stopLiveSession();
      setIsLiveActive(false);
    } else {
      // Start session
      setIsLiveActive(true);
      setLiveStatus('connecting');
      try {
        await startLiveSession(studentName, (isConnected) => {
          if (isConnected) {
            setLiveStatus('connected');
          } else {
            setIsLiveActive(false); // Disconnected
          }
        });
      } catch (e) {
        console.error("Failed to start live", e);
        setLiveStatus('error');
        setTimeout(() => setIsLiveActive(false), 2000);
      }
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopLiveSession();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f0f9ff] pb-12 font-tajawal">
      
      {/* Nafis Test Modal */}
      <NafisModal 
        isOpen={isNafisModalOpen} 
        onClose={() => setIsNafisModalOpen(false)} 
        studentName={studentName}
        onNameChange={setStudentName}
      />

      {/* Decorative Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-[20%] left-[-10%] w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] right-[20%] w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* School Badge - Top Center */}
        <div className="flex justify-center mb-6">
           <div className="inline-flex items-center gap-4 px-6 py-3 bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-blue-100 transition-all hover:shadow-md">
             <img 
               src="https://mhtwyat.com/wp-content/uploads/2020/11/%D8%B4%D8%B9%D8%A7%D8%B1-%D9%88%D8%B2%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85-%D9%85%D8%B9-%D8%A7%D9%84%D8%B1%D8%A4%D9%8A%D8%A9-2030-%D8%B4%D9%81%D8%A7%D9%81-1.png" 
               alt="Ministry of Education" 
               className="h-12 w-auto object-contain"
             />
             <div className="h-8 w-px bg-gray-200"></div>
             <div className="flex items-center gap-3">
               <span className="text-sm font-bold text-blue-800">مدرسة ثابت بن قيس الابتدائية - مكة المكرمة</span>
             </div>
           </div>
        </div>

        {/* Hero Header */}
        <header className="bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-white mb-8 relative">
          <div 
             className="h-32 bg-cover bg-center transition-all duration-500"
             style={{ backgroundImage: `url('${studentAvatar}')`, backgroundPosition: 'center 20%' }}
          >
             <div className="w-full h-full bg-gradient-to-r from-blue-600/60 to-purple-600/60 backdrop-blur-sm"></div>
          </div>
          <div className="px-8 pb-8 flex flex-col md:flex-row items-center md:items-end -mt-16 space-y-4 md:space-y-0 md:space-x-6 md:space-x-reverse">
            
            {/* Student Avatar (Static) */}
            <div className="relative group transition-transform hover:scale-105 duration-300">
              <div className="w-40 h-40 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white flex items-center justify-center relative z-10 group-hover:shadow-xl transition-all">
                <img 
                  src={studentAvatar} 
                  alt="Avatar" 
                  onError={handleAvatarError}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-2 right-2 z-20 bg-green-500 w-6 h-6 rounded-full border-2 border-white shadow-md" title="متصل"></div>
            </div>

            <div className="text-center md:text-right flex-1 w-full">
              {/* Project Avatar - Above the Title */}
              <div className="flex justify-center md:justify-start mb-2">
                 <div className="w-20 h-20 rounded-full border-4 border-white shadow-lg overflow-hidden bg-blue-500 hover:scale-105 transition-transform duration-300">
                    <img src={ROBOT_AVATAR_URL} alt="Project Robot" className="w-full h-full object-cover" />
                 </div>
              </div>

              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-1">
                مشروع: الروبوت المتكلم
              </h1>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <span className="text-xl text-indigo-600 font-bold">الطالب المبتكر:</span>
                <div className="relative group">
                  <input 
                    type="text" 
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="text-xl text-indigo-600 font-bold bg-transparent border-b-2 border-transparent hover:border-indigo-300 focus:border-indigo-600 focus:outline-none transition-colors px-1 w-full max-w-[250px] text-center md:text-right"
                  />
                  <span className="absolute bottom-0 left-0 h-[2px] bg-indigo-600 transition-all duration-300 w-0 group-focus-within:w-full"></span>
                  <Edit3 className="w-4 h-4 text-gray-400 absolute left-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>
              </div>
              <p className="text-gray-500 text-sm md:max-w-md leading-relaxed">
                مرحباً بكم! اسألوا صديقي الروبوت كيف نقدر نستفيد منه في حياتنا اليومية؟
              </p>
            </div>

            {/* School Staff - Compact */}
            <div className="flex flex-row md:flex-col gap-3 mt-4 md:mt-0">
               <PersonCard 
                 role="مدير المدرسة" 
                 name="وديع نافع الصحفي" 
                 iconType="principal" 
               />
               <PersonCard 
                 role="المعلم" 
                 name="نايف عوض اللحياني" 
                 iconType="teacher"
               />
            </div>
          </div>
        </header>

        {/* Live Conversation Modal/Overlay */}
        {isLiveActive && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
             <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative">
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 flex justify-between items-center text-white">
                   <div className="flex items-center gap-3">
                     <Radio className={`w-6 h-6 ${liveStatus === 'connected' ? 'animate-pulse text-green-300' : 'text-gray-300'}`} />
                     <h2 className="text-xl font-bold">محادثة مباشرة مع الروبوت</h2>
                   </div>
                   <button 
                     onClick={toggleLiveSession}
                     className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
                   >
                     <X className="w-6 h-6" />
                   </button>
                </div>

                {/* Content */}
                <div className="p-12 flex flex-col items-center justify-center space-y-8 bg-gray-50">
                   
                   {/* Status Indicator */}
                   <div className="text-center">
                     {liveStatus === 'connecting' && <p className="text-indigo-600 font-bold animate-pulse">جاري الاتصال بالروبوت...</p>}
                     {liveStatus === 'connected' && <p className="text-green-600 font-bold">الروبوت يستمع إليك الآن! 🎙️</p>}
                     {liveStatus === 'error' && <p className="text-red-500 font-bold">حدث خطأ في الاتصال</p>}
                   </div>

                   {/* Visualizers */}
                   <div className="flex items-center justify-center gap-12">
                      {/* Student */}
                      <div className="relative">
                         <img 
                           src={studentAvatar} 
                           className="w-24 h-24 rounded-full border-4 border-indigo-200 shadow-lg object-cover" 
                           alt="Student" 
                           onError={handleAvatarError}
                         />
                         <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-1.5 rounded-full">
                           <Mic className="w-4 h-4" />
                         </div>
                      </div>

                      {/* Connection Line */}
                      <div className="flex gap-1">
                        <div className={`w-2 h-2 rounded-full bg-gray-300 ${liveStatus === 'connected' ? 'animate-bounce delay-75 bg-indigo-400' : ''}`}></div>
                        <div className={`w-2 h-2 rounded-full bg-gray-300 ${liveStatus === 'connected' ? 'animate-bounce delay-150 bg-indigo-400' : ''}`}></div>
                        <div className={`w-2 h-2 rounded-full bg-gray-300 ${liveStatus === 'connected' ? 'animate-bounce delay-300 bg-indigo-400' : ''}`}></div>
                      </div>

                      {/* Robot */}
                      <div className={`relative w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-lg transition-transform ${liveStatus === 'connected' ? 'scale-110 shadow-cyan-200/50' : ''}`}>
                         <img src={ROBOT_AVATAR_URL} className="w-full h-full rounded-full object-cover opacity-90" alt="Robot" />
                         {liveStatus === 'connected' && (
                           <div className="absolute inset-0 rounded-full border-4 border-cyan-200 animate-ping opacity-20"></div>
                         )}
                      </div>
                   </div>

                   <p className="text-gray-500 text-sm max-w-sm text-center">
                     تحدث بصوت واضح، الروبوت يفهم كلامك وسيرد عليك فوراً!
                   </p>
                </div>

                {/* Footer Controls */}
                <div className="bg-gray-100 p-6 flex justify-center">
                   <button 
                     onClick={toggleLiveSession}
                     className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full font-bold shadow-md transition-transform hover:scale-105 active:scale-95 flex items-center gap-2"
                   >
                     <X className="w-5 h-5" />
                     إنهاء المحادثة
                   </button>
                </div>
             </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar / Controls */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Action Card */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-indigo-50 text-center">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Volume2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-4">تحدث مع الروبوت</h3>

              {/* Start Live Voice Chat Button */}
              <button 
                onClick={toggleLiveSession}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-4 rounded-xl font-bold mb-6 shadow-lg shadow-pink-200 hover:shadow-xl hover:-translate-y-1 active:scale-95 transition-all flex items-center justify-center gap-3 group animate-pulse hover:animate-none"
              >
                <Mic className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="text-lg">تحدث صوتياً الآن</span>
              </button>

              <div className="h-px bg-gray-100 w-full mb-6"></div>

              <p className="text-gray-500 text-sm mb-4">أو اختر مجالاً لتوليد أسئلة:</p>

              {/* Category Selection Grid */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                 <button
                    onClick={() => setCategory('general')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all border ${
                       category === 'general' 
                       ? 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105' 
                       : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                 >
                    <Sparkles className="w-5 h-5 mb-1" />
                    <span className="text-xs font-bold">عام</span>
                 </button>
                 <button
                    onClick={() => setCategory('math')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all border ${
                       category === 'math' 
                       ? 'bg-orange-500 text-white border-orange-500 shadow-md transform scale-105' 
                       : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                 >
                    <Calculator className="w-5 h-5 mb-1" />
                    <span className="text-xs font-bold">رياضيات</span>
                 </button>
                 <button
                    onClick={() => setCategory('science')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all border ${
                       category === 'science' 
                       ? 'bg-purple-600 text-white border-purple-600 shadow-md transform scale-105' 
                       : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                 >
                    <FlaskConical className="w-5 h-5 mb-1" />
                    <span className="text-xs font-bold">علوم</span>
                 </button>
                 <button
                    onClick={() => setCategory('arabic')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all border ${
                       category === 'arabic' 
                       ? 'bg-emerald-600 text-white border-emerald-600 shadow-md transform scale-105' 
                       : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                 >
                    <BookOpen className="w-5 h-5 mb-1" />
                    <span className="text-xs font-bold">لغة عربية</span>
                 </button>
              </div>

              {/* Action Buttons */}
              <button 
                onClick={handleGenerate}
                disabled={status === GeneratorStatus.LOADING}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-4 rounded-xl font-bold transition-all shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-1 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mb-3"
              >
                {status === GeneratorStatus.LOADING ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>جاري التفكير...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>توليد إجابات جديدة</span>
                  </>
                )}
              </button>

              <div className="flex gap-2">
                 <button 
                    onClick={handleReset}
                    className="flex-1 bg-white border border-gray-200 text-gray-600 px-4 py-3 rounded-xl font-bold hover:bg-gray-50 hover:text-red-500 hover:border-red-200 transition-colors flex items-center justify-center gap-2"
                    title="إعادة تعيين"
                 >
                   <RotateCcw className="w-5 h-5" />
                   <span>جديد</span>
                 </button>
                 <button 
                    onClick={handlePrint}
                    className="flex-1 bg-white border border-gray-200 text-gray-600 px-4 py-3 rounded-xl font-bold hover:bg-gray-50 hover:text-blue-600 hover:border-blue-200 transition-colors flex items-center justify-center gap-2"
                    title="طباعة التقرير"
                 >
                   <Printer className="w-5 h-5" />
                   <span>طباعة</span>
                 </button>
              </div>
            </div>

            {/* Nafis Test CTA */}
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg text-center relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-700"></div>
               <ClipboardCheck className="w-12 h-12 mx-auto mb-3 relative z-10" />
               <h3 className="text-xl font-bold mb-2 relative z-10">اختبار نافس التجريبي</h3>
               <p className="text-emerald-50 text-sm mb-4 relative z-10">استعد للاختبارات الوطنية مع نماذج تفاعلية.</p>
               <button 
                 onClick={() => setIsNafisModalOpen(true)}
                 className="w-full bg-white text-emerald-600 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-colors shadow-sm relative z-10"
               >
                 ابدأ الاختبار الآن
               </button>
            </div>
          </div>

          {/* Report Display Area */}
          <div className="lg:col-span-8 space-y-6">
             
             {/* Generated Image Section */}
             {reportImage && (
               <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 animate-in fade-in zoom-in duration-500">
                  <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-inner bg-gray-50 relative group">
                    <img 
                      src={reportImage} 
                      alt="AI Generated Report" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-sm font-bold text-gray-700 shadow-sm flex items-center gap-2">
                       <Sparkles className="w-4 h-4 text-purple-500" />
                       <span>صورة مولدة بالذكاء الاصطناعي</span>
                    </div>
                  </div>
               </div>
             )}

             {/* Questions List */}
             <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 min-h-[400px]">
                <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
                   <div className="bg-orange-100 p-2 rounded-lg">
                      <Sparkles className="w-6 h-6 text-orange-500" />
                   </div>
                   <h2 className="text-2xl font-bold text-gray-800">إجابات الروبوت الذكي</h2>
                </div>

                <div className="space-y-8">
                  {questions.map((qa, index) => (
                    <QAItem key={index} data={qa} index={index} />
                  ))}
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;
