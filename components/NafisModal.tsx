
import React from 'react';
import { X, Printer, FileText, CheckSquare } from 'lucide-react';

interface NafisModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  onNameChange: (name: string) => void;
}

export const NafisModal: React.FC<NafisModalProps> = ({ isOpen, onClose, studentName, onNameChange }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 print:p-0 print:bg-white">
      <div className="bg-white w-full max-w-4xl h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col print:h-auto print:shadow-none print:w-full print:max-w-none">
        
        {/* Header - No Print */}
        <div className="bg-emerald-600 p-4 flex justify-between items-center text-white print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-6 h-6" />
            <h2 className="text-xl font-bold">نموذج اختبار نافس التجريبي</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => window.print()} className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors" title="طباعة">
              <Printer className="w-5 h-5" />
            </button>
            <button onClick={onClose} className="bg-white/20 hover:bg-red-500 p-2 rounded-full transition-colors" title="إغلاق">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 bg-gray-50 print:bg-white print:overflow-visible print:h-auto">
          
          <div className="max-w-3xl mx-auto bg-white p-8 shadow-sm border border-gray-200 print:border-none print:shadow-none print:p-0">
            
            {/* Test Header */}
            <div className="text-center border-b-2 border-gray-800 pb-6 mb-6">
              <h1 className="text-2xl font-black text-gray-900 mb-2">اختبار نافس تجريبي – المرحلة الابتدائية</h1>
              <p className="text-gray-600 font-medium">مناسب من الصف: الأول إلى السادس (يُفضَّل الجزء المتقدّم من رابع إلى سادس)</p>
            </div>

            {/* Student Info */}
            <div className="bg-gray-50 border border-gray-300 rounded-lg p-4 mb-6 flex flex-wrap gap-4 items-center justify-between print:bg-transparent print:border-gray-800">
              <div className="flex items-center gap-2">
                <span className="font-bold">اسم الطالب:</span>
                <input 
                  type="text" 
                  value={studentName}
                  onChange={(e) => onNameChange(e.target.value)}
                  className="bg-transparent border-b border-gray-400 focus:outline-none w-48 print:border-gray-800 font-bold text-indigo-900" 
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">الصف:</span>
                <input type="text" className="bg-transparent border-b border-gray-400 focus:outline-none w-20 print:border-gray-800" />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">التاريخ:</span>
                <span className="mx-1">__ / __ / 14هـ</span>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-yellow-50 border-r-4 border-yellow-400 p-4 mb-8 text-sm print:bg-transparent print:border-gray-300">
              <h3 className="font-bold text-yellow-800 mb-2 print:text-black">ملاحظة للاستخدام:</h3>
              <ul className="list-disc list-inside space-y-1 text-yellow-900 print:text-black">
                <li><span className="font-bold">صف 1–2:</span> يحلّون أسئلة (المستوى الأساسي) فقط.</li>
                <li><span className="font-bold">صف 3–4:</span> يحلّون (الأساسي) ويمكن اختيار بعض المتقدّم.</li>
                <li><span className="font-bold">صف 5–6:</span> يحلّون جميع الأسئلة.</li>
              </ul>
            </div>

            {/* Section 1: Arabic */}
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-4 border-b border-emerald-200 pb-2">
                <span className="bg-emerald-600 text-white px-3 py-1 rounded-md font-bold text-sm print:text-black print:border print:border-black print:bg-transparent">أولاً</span>
                <h2 className="text-xl font-bold text-emerald-800 print:text-black">اللغة العربية</h2>
              </div>

              {/* Arabic Basic */}
              <div className="mb-6">
                <h3 className="bg-gray-100 p-2 font-bold mb-4 rounded print:bg-transparent print:border print:border-gray-300">(أ) المستوى الأساسي – للجميع</h3>
                
                <div className="bg-white border border-gray-200 p-4 rounded-lg mb-4 shadow-sm print:shadow-none print:border-gray-300">
                  <p className="font-medium leading-relaxed mb-2 text-lg">
                    "ذهبَ عليّ مع أسرته إلى المكتبة، واختار كتابًا عن الحيوانات. عاد إلى البيت وبدأ يقرأ، ثم حكى لأخته ما تعلَّمه من الكتاب."
                  </p>
                </div>

                <div className="space-y-4">
                  <QuestionMCQ 
                    number={1} 
                    question="أين ذهب عليّ مع أسرته؟" 
                    options={['إلى الحديقة', 'إلى المكتبة', 'إلى السوق']} 
                  />
                  <QuestionMCQ 
                    number={2} 
                    question="ماذا اختار عليّ؟" 
                    options={['لعبة', 'كتابًا عن الحيوانات', 'دفترًا للرسم']} 
                  />
                  <QuestionMCQ 
                    number={3} 
                    question="ماذا فعل عليّ بعد أن عاد إلى البيت؟" 
                    options={['نام', 'شاهد التلفاز', 'قرأ الكتاب وحكى لأخته']} 
                  />
                  <QuestionMCQ 
                    number={4} 
                    question="ما السلوك الجيّد في النص؟" 
                    options={['قراءة الكتب', 'رمي النفايات', 'إزعاج الآخرين']} 
                  />
                  <QuestionMCQ 
                    number={5} 
                    question="أكمل الجملة بكلمة مناسبة: «أنا ____ الكتب كثيرًا.»" 
                    options={['آكل', 'أقرأ', 'أركض']} 
                  />
                </div>
              </div>

              {/* Arabic Advanced */}
              <div>
                <h3 className="bg-indigo-50 text-indigo-900 p-2 font-bold mb-4 rounded print:bg-transparent print:border print:border-gray-300 print:text-black">(ب) المستوى المتقدّم – يفضَّل للصفوف 4–6</h3>
                <div className="space-y-4">
                  <div className="mb-4">
                    <p className="font-bold mb-2">6. استخرج من النص:</p>
                    <div className="flex gap-4">
                      <div className="flex-1 border-b border-gray-300 pb-1">أ) فعل: ....................</div>
                      <div className="flex-1 border-b border-gray-300 pb-1">ب) اسم: ....................</div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="font-bold mb-2">7. ضع علامة (✔) أمام الجملة الصحيحة إملائيًا، و(✘) أمام الخاطئة:</p>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center bg-gray-50 p-2 rounded print:bg-transparent">
                        <span>أ) قرأَ عليٌ الكِتاب.</span>
                        <div className="w-8 h-8 border border-gray-400 rounded flex items-center justify-center"></div>
                      </div>
                      <div className="flex justify-between items-center bg-gray-50 p-2 rounded print:bg-transparent">
                        <span>ب) حكى لأختهِ ما تَعَلَمَه.</span>
                        <div className="w-8 h-8 border border-gray-400 rounded flex items-center justify-center"></div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="font-bold mb-2">8. كوّن جملة مفيدة مستخدمًا كلمة: «المعرفة»</p>
                    <div className="border-b border-gray-400 border-dashed h-8"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Math */}
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-4 border-b border-blue-200 pb-2">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-md font-bold text-sm print:text-black print:border print:border-black print:bg-transparent">ثانياً</span>
                <h2 className="text-xl font-bold text-blue-800 print:text-black">الرياضيات</h2>
              </div>

              {/* Math Basic */}
              <div className="mb-6">
                <h3 className="bg-gray-100 p-2 font-bold mb-4 rounded print:bg-transparent print:border print:border-gray-300">(أ) المستوى الأساسي – للجميع</h3>
                <div className="space-y-4">
                  <QuestionMCQ number={1} question="5 + 3 =" options={['6', '8', '9']} />
                  
                  <div className="mb-2">
                    <p className="font-bold">2. <span dir="ltr" className="mx-2">10 - 4 = ______</span></p>
                  </div>

                  <div className="mb-2">
                    <p className="font-bold mb-1">3. مع سارة 6 أقلام، أعطت صديقتها 2. كم قلمًا تبقّى معها؟</p>
                    <p className="text-gray-600">الإجابة: __________ قلمًا</p>
                  </div>

                  <QuestionMCQ number={4} question="اختر العدد الأكبر:" options={['9', '12']} />
                </div>
              </div>

              {/* Math Advanced */}
              <div>
                <h3 className="bg-indigo-50 text-indigo-900 p-2 font-bold mb-4 rounded print:bg-transparent print:border print:border-gray-300 print:text-black">(ب) المستوى المتقدّم – يفضَّل للصفوف 4–6</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="font-bold mb-2">5. <span dir="ltr">245 + 130 = ______</span></p>
                  </div>
                  <div>
                    <p className="font-bold mb-2">6. <span dir="ltr">500 - 275 = ______</span></p>
                  </div>
                </div>
                <div className="space-y-4 mt-4">
                  <QuestionMCQ number={7} question="6 × 7 =" options={['36', '42', '49']} />
                  <QuestionMCQ number={8} question="48 ÷ 6 =" options={['6', '8', '10']} />
                  <QuestionMCQ number={9} question="مستطيل طوله 9 سم وعرضه 3 سم، محيطه يساوي:" options={['12 سم', '18 سم', '24 سم']} />
                  
                  <div className="mb-2">
                    <p className="font-bold mb-1">10. مع نورة 30 ريالاً، اشترت كتابًا بـ 18 ريالاً. كم يتبقى معها؟</p>
                    <p className="text-gray-600">يتبقى معها: __________ ريالاً</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3: Science */}
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-4 border-b border-purple-200 pb-2">
                <span className="bg-purple-600 text-white px-3 py-1 rounded-md font-bold text-sm print:text-black print:border print:border-black print:bg-transparent">ثالثاً</span>
                <h2 className="text-xl font-bold text-purple-800 print:text-black">العلوم</h2>
              </div>

              {/* Science Basic */}
              <div className="mb-6">
                <h3 className="bg-gray-100 p-2 font-bold mb-4 rounded print:bg-transparent print:border print:border-gray-300">(أ) المستوى الأساسي – للجميع</h3>
                <div className="space-y-4">
                   <QuestionMCQ number={1} question="أيُّ مما يلي كائن حي؟" options={['الكرة', 'الشجرة', 'الطاولة']} />
                   <QuestionMCQ number={2} question="نحتاج الماء من أجل:" options={['الشرب', 'التلوين', 'العب فقط']} />
                   <QuestionMCQ number={3} question="من مصادر الضوء:" options={['الشمس', 'الكرسي', 'الطاولة']} />
                   <QuestionMCQ number={4} question="الهواء مهم لـ:" options={['التنفس', 'الكتابة', 'الأكل']} />
                </div>
              </div>

              {/* Science Advanced */}
              <div>
                <h3 className="bg-indigo-50 text-indigo-900 p-2 font-bold mb-4 rounded print:bg-transparent print:border print:border-gray-300 print:text-black">(ب) المستوى المتقدّم – يفضَّل للصفوف 4–6</h3>
                <div className="space-y-4">
                   <QuestionMCQ number={5} question="الشمس هي:" options={['نجم', 'كوكب', 'قمر']} />
                   <QuestionMCQ number={6} question="النبات يحتاج إلى:" options={['الماء والضوء والتربة', 'السيارة والكرسي', 'الحديد والذهب']} />
                   <QuestionMCQ number={7} question="دوران الأرض حول نفسها يسبّب:" options={['تعاقب الليل والنهار', 'تعاقب الفصول الأربعة', 'سقوط المطر']} />
                   <QuestionMCQ number={8} question="القلب في جسم الإنسان يقوم بـ:" options={['هضم الطعام', 'ضخّ الدم', 'التنفس']} />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center text-gray-500 text-sm mt-8 pt-8 border-t border-gray-200">
               <p>انتهت الأسئلة - بالتوفيق للطالب المبتكر!</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

// Helper Component for Multiple Choice Questions
const QuestionMCQ = ({ number, question, options }: { number: number, question: string, options: string[] }) => (
  <div className="mb-3 break-inside-avoid">
    <p className="font-bold mb-2 flex gap-1">
      <span>{number}.</span>
      <span>{question}</span>
    </p>
    <div className="flex flex-wrap gap-4 mr-4">
      {options.map((opt, idx) => (
        <label key={idx} className="flex items-center gap-2 cursor-pointer">
          <input type="radio" name={`q${number}`} className="w-4 h-4 text-emerald-600 border-gray-300 focus:ring-emerald-500" />
          <span className="text-gray-800">{opt}</span>
        </label>
      ))}
    </div>
  </div>
);
