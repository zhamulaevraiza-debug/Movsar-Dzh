
import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, 
  BarChart2, 
  BrainCircuit, 
  ArrowLeft, 
  ChevronRight, 
  CheckCircle2, 
  XCircle,
  Sparkles,
  MessageSquare,
  Zap,
  RotateCcw,
  Layers,
  Sun,
  Moon,
  Send,
  BookOpen,
  Award,
  Scroll,
  Repeat,
  Sunrise,
  Sunset,
  Mic,
  Camera,
  Image as ImageIcon,
  Loader2,
  Languages
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { gemini } from './services/geminiService';
import { AppTab, CourseData, Flashcard, ChatMessage, QuizQuestion, Azkar } from './types';

// Helper Components
const BentoSmallCard: React.FC<{ icon: React.ReactNode; title: string; text: string; isDark: boolean }> = ({ icon, title, text, isDark }) => (
  <div className={`p-8 rounded-[32px] border ${isDark ? 'bg-[#111] border-[#222]' : 'bg-white border-slate-200 shadow-sm'} transition-all hover:-translate-y-2`}>
    <div className="mb-4">{icon}</div>
    <h4 className="font-black mb-1 text-lg">{title}</h4>
    <p className="text-sm opacity-50">{text}</p>
  </div>
);

const NavIcon: React.FC<{ icon: React.ReactNode; active: boolean; onClick: () => void }> = ({ icon, active, onClick }) => (
  <button onClick={onClick} className={`p-3 rounded-full transition-all ${active ? 'bg-blue-600 text-white shadow-lg' : 'opacity-40 hover:opacity-100'}`}>
    {icon}
  </button>
);

const StatBento: React.FC<{ label: string; value: number | string; icon: React.ReactNode; isDark: boolean }> = ({ label, value, icon, isDark }) => (
  <div className={`${isDark ? 'bg-[#111] border-[#222]' : 'bg-white border-slate-200 shadow-md'} border p-8 rounded-[32px] flex items-center gap-6`}>
     <div className="p-4 rounded-2xl bg-blue-500/10">{icon}</div>
     <div className="text-left">
        <div className="text-xs font-black uppercase opacity-40">{label}</div>
        <div className="text-4xl font-black">{value}</div>
     </div>
  </div>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [rawText, setRawText] = useState("");
  const [courseData, setCourseData] = useState<CourseData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [showFlashcards, setShowFlashcards] = useState(false);
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });

  const navigateTo = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGenerateCourse = async () => {
    if (!rawText.trim()) return;
    setIsLoading(true);
    try {
      const data = await gemini.generateCourse(rawText);
      setCourseData(data);
      const cards = await gemini.generateFlashcards(data.summary);
      setFlashcards(cards);
      navigateTo('read');
    } catch (e) {
      console.error(e);
      alert("Error generating course. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAskAi = async () => {
    if (!chatMessage.trim()) return;
    const userMsg = chatMessage;
    setChatMessage("");
    setChatHistory(prev => [...prev, { role: 'user', content: userMsg }]);
    try {
      const history = chatHistory.map(h => ({ 
        role: h.role === 'user' ? 'user' : 'model', 
        parts: [{ text: h.content }] 
      }));
      const result = await gemini.chat(userMsg, history, courseData?.summary);
      setChatHistory(prev => [...prev, { role: 'ai', content: result }]);
    } catch (e) {
      console.error(e);
    }
  };

  const theme = {
    bg: isDarkMode ? "bg-[#050505] text-white" : "bg-[#f8fafc] text-[#0f172a]",
    card: isDarkMode ? "bg-[#111111] border-[#222222]" : "bg-white border-[#e2e8f0] shadow-sm",
    buttonPrimary: "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20",
    input: isDarkMode ? "bg-[#1a1a1a] border-[#333] text-white" : "bg-white border-[#cbd5e1] text-slate-900",
  };

  return (
    <div className={`min-h-screen transition-all duration-700 ${theme.bg} selection:bg-blue-500/30 font-sans overflow-x-hidden relative`}>
      {/* Arabic Geometric Pattern Overlay */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className={`absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 ${isDarkMode ? 'bg-blue-600' : 'bg-blue-400'}`} />
        <div className={`absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 ${isDarkMode ? 'bg-purple-600' : 'bg-purple-300'}`} />
        <svg className={`absolute inset-0 w-full h-full opacity-[0.03] ${isDarkMode ? 'text-white' : 'text-slate-900'}`} xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="arabic-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <rect x="20" y="20" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1" />
                <rect x="20" y="20" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1" transform="rotate(45 40 40)" />
                <circle cx="40" cy="40" r="5" fill="none" stroke="currentColor" strokeWidth="1" />
                <path d="M40 0 L40 10 M40 70 L40 80 M0 40 L10 40 M70 40 L80 40" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#arabic-pattern)" />
        </svg>
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-6 pt-12 pb-32">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div key="home" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="space-y-12">
              <div className="max-w-3xl mx-auto">
                <div className={`p-8 rounded-[32px] border ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-blue-50/50 border-blue-100'} text-center space-y-4 backdrop-blur-md`}>
                  <h2 className="text-3xl font-black mb-2">Умное обучение с ИИ</h2>
                  <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-slate-700'} leading-relaxed`}>
                    Вставьте любой текст, и Gemini создаст для вас персонализированный курс, тест и карточки для запоминания.
                  </p>
                </div>
              </div>

              <div className="text-center space-y-4">
                <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1]">
                  Учитесь <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-400">быстрее</span> <br className="hidden md:block"/> прямо сейчас
                </h1>
              </div>

              <div className={`${theme.card} border-2 p-3 rounded-[32px] shadow-2xl transition-all group`}>
                <div className="relative">
                  <textarea 
                    className="w-full h-64 p-8 bg-transparent border-none focus:ring-0 text-xl resize-none outline-none placeholder:text-gray-600"
                    placeholder="Вставьте учебный материал..."
                    value={rawText}
                    onChange={(e) => setRawText(e.target.value)}
                  />
                  <div className="absolute bottom-6 right-6">
                    <button 
                      onClick={handleGenerateCourse}
                      disabled={isLoading || !rawText}
                      className={`${theme.buttonPrimary} flex items-center gap-3 px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 disabled:opacity-50`}
                    >
                      {isLoading ? <Loader2 className="animate-spin" /> : <><Zap size={18} /> Сгенерировать</>}
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <BentoSmallCard icon={<BrainCircuit className="text-blue-500" />} title="AI Курсы" text="Автоматическая генерация уроков" isDark={isDarkMode} />
                <BentoSmallCard icon={<Mic className="text-purple-500" />} title="Транскрипция" text="Перевод речи в текст" isDark={isDarkMode} />
                <BentoSmallCard icon={<Camera className="text-green-500" />} title="Анализ Фото" text="Изучайте мир по изображениям" isDark={isDarkMode} />
              </div>
            </motion.div>
          )}

          {activeTab === 'azkars' && <AzkarView isDarkMode={isDarkMode} theme={theme} />}

          {activeTab === 'read' && courseData && (
             <motion.div key="read" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-8">
                  <button onClick={() => navigateTo('home')} className="flex items-center gap-2 font-bold opacity-60 hover:opacity-100 transition-opacity">
                    <ArrowLeft size={18} /> На главную
                  </button>
                  <div className={`${theme.card} border p-12 rounded-[40px] shadow-xl relative`}>
                     <div className="absolute top-10 right-10 flex gap-2">
                        <button 
                          onClick={() => setShowFlashcards(true)}
                          className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-500 rounded-xl text-xs font-black border border-blue-500/20"
                        >
                          <Layers size={14} /> Карточки ({flashcards.length})
                        </button>
                     </div>
                     <h2 className="text-4xl font-black mb-8 pr-20">{courseData.title}</h2>
                     <div className={`prose prose-lg ${isDarkMode ? 'prose-invert' : ''} max-w-none text-lg leading-relaxed opacity-90`}>
                        {courseData.summary.split('\n').map((para, i) => <p key={i}>{para}</p>)}
                     </div>
                  </div>
                </div>
                <div className="lg:col-span-4 space-y-6">
                   <div className={`${theme.card} border p-6 rounded-[32px] sticky top-8 shadow-2xl`}>
                      <h3 className="text-xs font-black uppercase tracking-widest mb-6 opacity-40">Чат с ИИ по курсу</h3>
                      <div className="space-y-4 mb-6 h-[400px] overflow-y-auto pr-2 custom-scrollbar text-sm">
                         {chatHistory.length === 0 && <p className="text-center opacity-30 mt-20">Спросите ИИ о чем-нибудь...</p>}
                         {chatHistory.map((msg, i) => (
                           <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                              <div className={`max-w-[85%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-blue-600 text-white' : (isDarkMode ? 'bg-white/10' : 'bg-slate-100 shadow-sm')}`}>
                                 {msg.content}
                              </div>
                           </div>
                         ))}
                      </div>
                      <div className="relative">
                         <input 
                            className={`w-full ${theme.input} rounded-2xl px-5 py-4 text-sm outline-none`} 
                            placeholder="Ваш вопрос..." 
                            value={chatMessage} 
                            onChange={(e) => setChatMessage(e.target.value)} 
                            onKeyPress={(e) => e.key === 'Enter' && handleAskAi()} 
                          />
                         <button onClick={handleAskAi} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-blue-600 text-white rounded-xl hover:scale-105 transition-all">
                           <Send size={16} />
                         </button>
                      </div>
                      <button onClick={() => navigateTo('quiz')} className="w-full mt-6 py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-500 transition-all shadow-lg">НАЧАТЬ ТЕСТ</button>
                   </div>
                </div>
             </motion.div>
          )}

          {activeTab === 'quiz' && courseData && (
             <QuizView questions={courseData.quiz} isDarkMode={isDarkMode} onComplete={(s) => { setQuizScore(s); navigateTo('stats'); }} />
          )}

          {activeTab === 'stats' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto text-center space-y-8">
               <div className="text-[120px] font-black text-blue-500 leading-none">
                {quizScore.total > 0 ? Math.round((quizScore.correct / quizScore.total) * 100) : 0}%
               </div>
               <div className="grid grid-cols-2 gap-6">
                  <StatBento label="Верно" value={quizScore.correct} icon={<CheckCircle2 className="text-green-500" />} isDark={isDarkMode} />
                  <StatBento label="Всего вопросов" value={quizScore.total} icon={<BookOpen className="text-blue-500" />} isDark={isDarkMode} />
               </div>
               <div className="flex gap-4">
                  <button onClick={() => navigateTo('home')} className="flex-1 py-5 bg-blue-600 text-white font-black rounded-3xl hover:bg-blue-500 transition-all shadow-lg">НОВЫЙ КУРС</button>
                  {courseData && <button onClick={() => navigateTo('read')} className="flex-1 py-5 bg-white/10 border border-white/20 text-white font-black rounded-3xl hover:bg-white/20 transition-all">ПОВТОРИТЬ</button>}
               </div>
            </motion.div>
          )}

          {activeTab === 'transcribe' && <TranscribeView isDarkMode={isDarkMode} theme={theme} />}
          {activeTab === 'analyze' && <AnalyzeView isDarkMode={isDarkMode} theme={theme} />}
        </AnimatePresence>
      </main>

      <nav className={`fixed bottom-8 left-1/2 -translate-x-1/2 ${isDarkMode ? 'bg-[#111]/80' : 'bg-white/80'} backdrop-blur-xl border ${isDarkMode ? 'border-[#222]' : 'border-slate-200'} px-6 py-3 rounded-full flex items-center gap-4 md:gap-6 shadow-2xl z-50`}>
        <NavIcon icon={<Home size={22} />} active={activeTab === 'home'} onClick={() => navigateTo('home')} />
        <NavIcon icon={<Scroll size={22} />} active={activeTab === 'azkars'} onClick={() => navigateTo('azkars')} />
        <NavIcon icon={<Mic size={22} />} active={activeTab === 'transcribe'} onClick={() => navigateTo('transcribe')} />
        <NavIcon icon={<Camera size={22} />} active={activeTab === 'analyze'} onClick={() => navigateTo('analyze')} />
        <NavIcon icon={<BarChart2 size={22} />} active={activeTab === 'stats'} onClick={() => navigateTo('stats')} />
        <div className="w-px h-6 bg-gray-500/20" />
        <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2.5 rounded-full transition-all hover:bg-gray-500/10">
          {isDarkMode ? <Sun size={22} className="text-yellow-500" /> : <Moon size={22} className="text-indigo-600" />}
        </button>
      </nav>

      <AnimatePresence>
        {showFlashcards && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
          >
             <div className={`${isDarkMode ? 'bg-[#0a0a0a]' : 'bg-white'} border ${isDarkMode ? 'border-[#222]' : 'border-slate-200'} w-full max-w-2xl rounded-[40px] p-10 relative shadow-3xl`}>
                <button onClick={() => setShowFlashcards(false)} className="absolute top-6 right-6 opacity-40 hover:opacity-100 transition-opacity"><XCircle size={32} /></button>
                <h3 className="text-2xl font-black mb-10 flex items-center gap-2"><Layers className="text-blue-500" /> Карточки ({flashcards.length})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                   {flashcards.map((c, i) => <FlashcardItem key={i} card={c} isDark={isDarkMode} />)}
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FlashcardItem: React.FC<{ card: Flashcard; isDark: boolean }> = ({ card, isDark }) => {
  const [flipped, setFlipped] = useState(false);
  return (
    <div onClick={() => setFlipped(!flipped)} className="cursor-pointer h-40 relative perspective-1000 group">
      <div className={`relative w-full h-full transition-all duration-500 preserve-3d ${flipped ? 'rotate-y-180' : ''}`}>
        <div className={`absolute inset-0 border rounded-3xl flex items-center justify-center p-6 text-center font-bold backface-hidden ${isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200 shadow-sm'}`}>
          {card.front}
        </div>
        <div className="absolute inset-0 bg-blue-600 border border-blue-400 rounded-3xl flex items-center justify-center p-6 text-center text-white rotate-y-180 backface-hidden font-medium">
          {card.back}
        </div>
      </div>
    </div>
  );
};

const QuizView: React.FC<{ questions: QuizQuestion[]; onComplete: (s: {correct: number; total: number}) => void; isDarkMode: boolean }> = ({ questions, onComplete, isDarkMode }) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (i: number) => {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
    if (i === questions[idx].correctIndex) setScore(s => s + 1);
  };

  const nextQuestion = () => {
    if (idx + 1 < questions.length) {
      setIdx(idx + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      onComplete({ correct: score, total: questions.length });
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto space-y-10">
       <div className="flex items-center justify-between font-black text-blue-500">
          <span>Вопрос {idx + 1} из {questions.length}</span>
          <div className="w-1/2 h-2 rounded-full bg-blue-500/20 overflow-hidden">
            <motion.div className="h-full bg-blue-600" animate={{ width: `${((idx + 1)/questions.length)*100}%` }} />
          </div>
       </div>
       <div className={`${isDarkMode ? 'bg-[#111] border-[#222]' : 'bg-white border-slate-200 shadow-xl'} border p-12 rounded-[48px] space-y-10`}>
          <h3 className="text-3xl font-black leading-tight">{questions[idx].question}</h3>
          <div className="grid gap-4">
             {questions[idx].options.map((opt, i) => (
               <button 
                 key={i} 
                 onClick={() => handleSelect(i)} 
                 className={`w-full p-6 rounded-[24px] border text-left font-bold transition-all ${
                   answered 
                     ? (i === questions[idx].correctIndex ? 'bg-green-500 text-white border-green-400' : (i === selected ? 'bg-red-500 text-white border-red-400' : 'opacity-20')) 
                     : (isDarkMode ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-slate-50 hover:bg-blue-50')
                 }`}
               >
                 {opt}
               </button>
             ))}
          </div>
          {answered && (
            <motion.button 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={nextQuestion} 
              className="w-full py-5 bg-blue-600 text-white font-black rounded-3xl shadow-lg hover:bg-blue-500 transition-all"
            >
              ДАЛЕЕ
            </motion.button>
          )}
       </div>
    </motion.div>
  );
};

const AzkarView: React.FC<{ isDarkMode: boolean; theme: any }> = ({ isDarkMode, theme }) => {
  const [type, setType] = useState<'morning' | 'evening'>('morning');
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [showTranscription, setShowTranscription] = useState<Record<string, boolean>>({});

  const morningAzkars: Azkar[] = [
    { id: 'm1', text: "Азкар 1 (Аятуль Курси)", arabic: "أَعُوذُ بِاللهِ مِنْ الشَّيْطَانِ الرَّجِيمِ\nاللّهُ لاَ إِلَـهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ لاَ تَأْخُذُهُ سِنَةٌ وَلاَ نَوْمٌ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلاَّ بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلاَ يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلاَّ بِمَا شَاء وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالأَرْضَ وَلاَ يَؤُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ.", transcription: "АIуузу биллаахIи минаш-шайтIоонир-раджиим. АллоохIу лаа илаахIа иллаа хIувал-хьаййул-къаййуум, лаа таъхузухIуу синатув-валаа навм, лахIуу маа фис-самааваати ва маа фил-ард, ман заллазии йашфаIу IиндахIуу иллаа биизнихI, йаIламу маа байна айдиихIим ва маа халфахIум, ва лаа йухьиитIууна бишай-им мин IилмихIии иллаа бимаа шааа-а, васиIа курсиййухIус-самааваати вал-ард, ва лаа йа-уудухIуу хьифзухIумаа, ва хIувал-Iалиййул-Iазыым.", target: 1 },
    { id: 'm2', text: "Азкар 2 (Ихлас)", arabic: "بِسْمِ اللهِ الرَّحْمنِ الرَّحِيم\nقُلْ هُوَ ٱللَّهُ أَحَدٌ، ٱللَّهُ ٱلصَّمَدُ، لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ.", transcription: "БисмиллаахIир-рахьмаанир-рахьиим. Къул хIуваллоохIу ахьад. АллоохIус-сомад. Лам йалид ва лам йуулад. Ва лам йакул-лахIуу куфуван ахьад.", target: 3 },
    { id: 'm3', text: "Азкар 3 (Фалакъ)", arabic: "بِسْمِ اللهِ الرَّحْمنِ الرَّحِيم\nقُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ، مِن شَرِّ مَا خَلَقَ، وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ، وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ، وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ.", transcription: "БисмиллаахIир-рохьмаанир-рахьиим. Къул аIуузу бираббил-фалакъ. Мин шарри маа халакъ. Ва мин шарри гIоосикъин иза вакъоб. Ва мин шаррин-наффаасаати фил-Iукъод. Ва мин шарри хьаасидин изаа хьасад.", target: 3 },
    { id: 'm4', text: "Азкар 4 (Нас)", arabic: "بِسْمِ اللهِ الرَّحْمنِ الرَّحِيم\nقُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ، مَلِكِ ٱلنَّاسِ، إِلَٰهِ ٱلنَّاسِ، مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ، ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ، مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ.", transcription: "БисмиллаахIир-рохьмаанир-рохьиим. Къул аIуузу бираббин-наас. Маликин-наас. ИлахIин-наас. Мин шаррил-васвасил-хоннаас. Аллазии йувасвису фии судуурин-наас. Минал-жиннати ван-наас.", target: 3 },
    { id: 'm5', text: "Азкар 5", arabic: "أَصْـبَحْنا وَأَصْـبَحَ المُـلْكُ لله وَالحَمدُ لله ، لا إلهَ إلاّ اللّهُ وَحدَهُ لا شَريكَ لهُ، لهُ المُـلكُ ولهُ الحَمْـд, وهُوَ на كلّ شَيءٍ قدير ، رَبِّ أسْـأَلُـكَ خَـيرَ ما في هـذا اليوم وَخَـيرَ ما بَعْـдَه ، وَأَعـوذُ بِكَ مِنْ شَـрِّ ما في هـذا اليوم وَشَرِّ ما بَعْـдَه، رَبِّ أَعـوذُبِكَ مِنَ الْكَسَـлِ وَسـوءِ الْكِـبَر ، رَبِّ أَعـوذُ بِكَ مِنْ عَـذٍابٍ في النّـارِ وَعَـذابٍ في القَـبْر.", transcription: "Асбахьнаа ва асбахьал-мулку лиллаахIи валхьамду лиллаахI, лаа илаахIа иллаллоохIу вахьдахIу лаа шариика лахI, лахIул-мулку ва лахIул-хьамд, ва хIува Iалаа кулли шай-ин къадиар. Рабби ас-алука хойра маа фии хIаазал-йавми ва хойро маа баIдахI, ва аIуузу бика мин шарри маа фии хIаазал-йавми ва шарри маа баIдахI. Рабби аIуузу бика минал-касали ва суу-ил-кибар. Рабби аIуузу бика мин Iазаабин фин-наари ва Iазаабин фил-къабр.", target: 1 },
    { id: 'm6', text: "Азкар 6 (Саййидуль-Истигъфар)", arabic: "اللّهُـمَّ أَنْتَ رَبِّـي لا إلهَ إلاّ أَنْتَ ، خَلَقْتَنـي وَأَنا عَبْـдُك ، وَأَنا عَلـى عَهْـдِكَ وَوَعْـдِكَ ما اسْتَـطَعْـт ، أَعـوذُبِكَ مِنْ شَـрِّ ما صَنَـعْت ، أَبـوءُ لَـكَ بِنِعْـмَتِـكَ عَلَـيَّ وَأَبـوءُ بِذَنْـби فَاغْفـِرْ لي فَإِنَّـهُ لا يَغْـفِرُ الذُّнـوبَ إِلاّ أَنْتَ .", transcription: "АллоохIумма анта Раббии лаа илаахIа иллаа анта, холакътании ва ана Iабдука, ва ана Iалаа IахIдика ва ваIдика мастатIоIту, аIуузу бика мин шарри маа сонаIту, абуу-у лака биниIматика Iалаййа ва абуу-у бизанбии фагIфир лии фа-иннахIу лаа йагIфируз-зунууба иллаа анта.", target: 1 },
    { id: 'm7', text: "Азкар 7", arabic: "رَضيـتُ بِاللهِ رَبَّـاً وَبِالإسْلامِ ديـناً وَبِمُحَـмَّдٍ صلى الله عليه وسلم نَبِيّـاً.", transcription: "Родииту биллаахIи Роббав-ва бил-Ислаами динав-ва би Мухьаммадин (соллаллоохIу IалайхIи ва саллам) набиййаа.", target: 3 },
    { id: 'm8', text: "Азкар 8", arabic: "اللّهُـمَّ إِنِّـي أَصْبَـحْتُ أُشْـهِдُк ، وَأُشْـهِدُ حَمَلَـةَ عَـрْشِـк ، وَمَلَائِكَتَكَ ، وَجَمـيعَ خَلْـкъик ، أَنَّـكَ أَنْـтَ اللهُ لا إلهَ إلاّ أَنْـтَ وَحْـдَكَ لا شَريكَ لَـк ، وَأَنَّ ُ مُحَمّـداً عَبْـдُكَ وَرَسـولُـк.", transcription: "АллоохIумма иннии асбахьту ушхIидука, ва ушхIиду хьамалата Iаршика, ва малаа-икатака ва жамииIа холкъика, аннака анталлоохIу лаа илаахIа иллаа анта вахьдака лаа шариика лака, ва анна Мухьаммадан Iабдука ва расуулука.", target: 4 },
    { id: 'm9', text: "Азкар 9", arabic: "اللّهُـمَّ ما أَصْبَـحَ بي مِـنْ نِعْـмَةٍ أَو بِأَحَـдٍ مِـнْ خَلْـкъик ، فَمِـнкъа وَحْـдَكَ لا شريكَ لَـк ، فَلَـкъал الْحَمْـдُ وَلَـкъаш Шُّкъـр.", transcription: "АллоохIумма маа асбахьа бии мин ниIматин ав биахьадим мин холкъика, фаминка вахьдака лаа шариика лака, фалакал-хьамду ва лакаш-шукр.", target: 1 },
    { id: 'm10', text: "Азкар 10", arabic: "حَسْبِـيَ اللّهُ لا إلهَ إلاّ هُوَ عَلَـيهِ تَوَكَّـлтُ وَهُوَ رَبُّ العَرْشِ العَظـيم.", transcription: "ХьасбийаллоохIу лаа илаахIа иллаа хIува IалайхIи таваккалту ва хIува Раббул-Iаршил-Iазыым.", target: 7 },
    { id: 'm11', text: "Азкар 11", arabic: "بِسـмِ اللهِ الذي لا يَضُـرُّ مَعَ اسمِـهِ شَيءٌ في الأрْضِ وَلا في السّمـاءِ وَهـوَ السّمـيعُ العَلـим.", transcription: "БисмиллаахIиллазии лаа йадурру маIасмихIи шай-ун фил-арди ва лаа фис-самаа-и ва хIувас-самииIул-Iалиим.", target: 3 },
    { id: 'm12', text: "Азкар 12", arabic: "اللّهُـمَّ بِكَ أَصْـبَحْна وَبِكَ أَمْسَـйна ، وَبِكَ نَحْـйа وَبِكَ نَمُـوتُ وَإِلَـيْкъал النُّـشُور.", transcription: "АллоохIумма бика асбахьнаа ва бика амсайнаа, ва бика нахьйаа ва бика намууту ва илайкан-нушуур.", target: 1 },
    { id: 'm13', text: "Азкар 13", arabic: "أَصْبَـحْـна عَلَى فِطْرَةِ الإسْلاَمِ، وَعَلَى كَلِمَةِ الإِخْلاَصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إبْرَاهِيمَ حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ المُشْرِكِينَ.", transcription: "Асбахьнаа Iалаа фитIратил-Ислаам, ва Iалаа калиматил-ихлаас, ва Iалаа диини набиййинаа Мухьаммадин (соллаллоохIу IалайхIи ва саллам), ва Iалаа миллати абиина ИброохIиима хьанифам-муслимав-ва маа каана минал-мушрикиин.", target: 1 },
    { id: 'm14', text: "Азкар 14", arabic: "سُبْحـанَ اللهِ وَبِحَمْـдِهِ عَدَدَ خَلْـкъиه ، وَرِضـа نَفْسِـه ، وَزِنَـةَ عَـрْشِـه ، وَمِـдāдَ къалимāтِـه.", transcription: "СубхьааналлоохIи ва бихьамдихIи Iадада холкъихIи, ва ридоо нафсихIи, ва зината IаршихIи, ва мидаада калимаатихIи.", target: 3 },
    { id: 'm15', text: "Азкар 15", arabic: "اللّهُـمَّ عافِـни في بَدَنـи ، اللّهُـمَّ عافِـни في سَمْـعي ، اللّهُـмَّ عافِـни في بَصَـри ، لا إلهَ إلاّ أَنْـтَ.", transcription: "АллоохIумма Iаафинии фии бадании, АллоохIумма Iаафинии фии самIии, АллоохIумма Iаафинии фии басории, лаа илаахIа иллаа анта.", target: 3 },
    { id: 'm16', text: "Азкар 16", arabic: "اللّهُـمَّ إِنّـي أَعـوذُ بِكَ مِنَ الْкъُـфر ، وَالفَـкър ، وَأَع-وذُ بِكَ مِنْ عَذابِ къал-къабр ، لا إلهَ إلاّ أَنْـтَ.", transcription: "АллоохIумма иннии аIуузу бика минал-куфри вал-факъри, ва аIуузу бика мин Iазаабил-къабри, лаа илаахIа иллаа анта.", target: 3 },
    { id: 'm17', text: "Азкар 17", arabic: "اللّهُـмَّ إِنِّـي أسْـأَلُـкъал العَـфْوَ وَالع-افِـيةَ في الدُّنْـйа وَالآخِـرَة ...", transcription: "АллоохIумма иннии ас-алукал-Iафва вал-Iаафийата фид-дунйаа вал-аахирахI. АллоохIумма иннии ас-алукал-Iафва вал-Iаафийата фии диинии ва дунйаайа ва ахIлии ва маалии. АллоохIуммастур Iавроти ва аамин ровIаатии. АллоохIуммахьфазнии мин байни йадаййа ва мин халфии ва Iан йамиинии ва Iан шимаалии ва мин фавкъии, ва аIуузу биIазоматика ан угIтаала мин тахьтии.", target: 1 },
    { id: 'm18', text: "Азкар 18", arabic: "يَا حَيُّ يَا къайُّومُ بِرَحْمَتِкъа أسْتَغِيثُ أصْلِحْ لِي شَأنِي كُلَّهُ وَلاَ تَкъِلْنِي إلَى نَفْسِي طَـрْفَةَ عَيْنٍ.", transcription: "Йа Хьаййу йа Къаййууму бирохьматика астагIиису, аслихь лии шаънии куллахIу ва лаа такилнии илаа нафсии тIорфата Iайн.", target: 1 },
    { id: 'm19', text: "Азкар 19", arabic: "أَصْبَـхْـна وَأَصْبَـхْ المُـкъл للهِ رَبِّ الع-āлَمـين ...", transcription: "Асбахьнаа ва асбахьал-мулку лиллаахIи Раббил-Iааламиин. АллоохIумма иннии ас-алука хойра хIазал-йавми: фатхьахIу, ва насрохIу, ва нуурохIу, ва барокатахIу, ва хIудаахIу. Ва аIуузу бика мин шарри ма фиихIи ва шарри маа баIдахI.", target: 1 },
    { id: 'm20', text: "Азкар 20", arabic: "اللّهُـмَّ عāлِـمَ الغَـيْبِ وَالشّـهāдَةِ فاطِـرَ السّماواتِ وَالأрْضِ رَبَّ къ-лِّ شَـيءٍ وَمَлиـкъеه ...", transcription: "АллоохIумма Iаалимал-гIайби ваш-шахIаадати фаатIирас-самааваати вал-ард, Рабба кулли шай-ив-ва малиикахIу, ашхIаду аллаа илаахIа иллаа анта. АIуузу бика мин шарри нафсии ва мин шарриш-шайтIоони ва ширкихIи, ва ан акътарифа Iалаа нафсии су-ан ав ажуррохIу илаа муслим.", target: 1 },
    { id: 'm21', text: "Азкар 21", arabic: "أَعـوذُ بِкъалِمـātِ اللّهِ التّـамّـатِ مِنْ شَـрِّ ما خَلَـкъ.", transcription: "АIуузу бикалимаатиллаахIит-тааммати мин шарри маа холакъ.", target: 3 },
    { id: 'm22', text: "Азкар 22 (Салават)", arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ на نَبِيِّنَا مُхмَّд.", transcription: "АллоохIумма солли ва саллим ва баарик Iалаа набиййинаа Мухьаммад.", target: 10 },
    { id: 'm23', text: "Азкар 23", arabic: "اللَّهُمَّ إِنَّا نَعُوذُ بِكَ مِنْ أَنْ نُشْرِكَ بِكَ شَيْئًا نَعْلَمُهُ ، وَنَسْتَغْفِرُكَ لِمَا لَا نَعْلَمُهُ.", transcription: "АллоохIумма иннаа наIуузу бика мин ан нушрика бика шай-ан наIламухIу, ва настагIфирука лимаа лаа наIламухIу.", target: 3 },
    { id: 'm24', text: "Азкар 24", arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنْ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنْ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ، وَقَهْرِ الرِّجَالِ.", transcription: "АллоохIумма иннии аIуузу бика минал-хIамми вал-хьазани, ва аIуузу бика минал-Iажзи вал-касали, ва аIузу бика минал-жубни вал-бухли, ва аIуузу бика мин гIалабатид-дайни ва къахIрир-рижаал.", target: 1 },
    { id: 'm25', text: "Азкар 25", arabic: "أسْتَغْفِرُ اللهَ العَظِيمَ الَّذِي لاَ إلَهَ إلاَّ هُوَ، الحَيُّ القَيُّومُ، وَأتُوبُ إلَيهِ.", transcription: "АстагIфируллоохIал-Iазыымаллазии лаа илаахIа иллаа хIувал-хьаййул-къаййууму ва атуубу илайхIи.", target: 3 },
    { id: 'm26', text: "Азкар 26", arabic: "يَا رَبِّ , لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ , وَلِعَظِيمِ سُلْطَانِكَ.", transcription: "Йаа Рабби лакал-хьамду камаа йамбагIии лижалаали важхIика ва лиIазыыми султIооника.", target: 1 },
    { id: 'm27', text: "Азкар 27", arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.", transcription: "АллоохIумма иннии ас-алука Iилман наафиIав-ва ризкъан тIоййибав-ва Iамалам-мутакъаббала.", target: 1 },
    { id: 'm28', text: "Азкар 28", arabic: "اللَّهُمَّ أَنْتَ رَبِّي لا إِلَهَ إِلا أَنْتَ ... أَعْلَمُ أَنَّ اللَّهَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ ...", transcription: "АллоохIумма анта Раббии лаа илаахIа иллаа анта, Iалайка таваккалту ва анта Раббул-Iаршил-Iазыым. Маа шаа-аллоохIу каана ва маа лам йашаъ лам йакун. Ва лаа хьавла ва лаа къуввата иллаа биллаахIил-Iалиййил-Iазыым. АIламу анналлоохIа Iалаа кулли шай-ин къадиир, ва анналлоохIа къад ахьаатIо бикулли шай-ин Iилмаа. АллоохIумма иннии аIуузу бика мин шарри нафсии ва мин шарри кулли даббатин анта аахизун бинаасыйатихIаа, инна Раббии Iалаа сиротIим-мустакъиим.", target: 1 },
    { id: 'm29', text: "Азкар 29", arabic: "لَا إلَه إلّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءِ قَدِيرِ.", transcription: "Лаа илаахIа иллаллоохIу вахьдахIу лаа шариика лахI, лахIул-мулку ва лахIул-хьамду ва хIува Iалаа кулли шай-ин къадиир.", target: 10 },
    { id: 'm30', text: "Азкар 30", arabic: "سُبْحـанَ اللهِ وَبِحَمْـдِهِ.", transcription: "СубхьааналлоохIи ва бихьамдихIи.", target: 100 },
    { id: 'm31', text: "Азкар 31", arabic: "أسْتَغْفِرُ اللهَ وَأتُوبُ إلَيْهِ.", transcription: "АстагIфируллоохIа ва атуубу илайхIи.", target: 100 }
  ];

  const eveningAzkars: Azkar[] = [
    { id: 'e1', text: "Астагlфируллахl", arabic: "أَسْتَغْفِرُ ٱللَّٰهَ", target: 100, desc: "Просьба о прощении перед сном" },
    { id: 'e2', text: "Агlузу бикалиматиллахlи...", arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ", target: 3, desc: "Защита от вреда ночью" },
    { id: 'e3', text: "Ихлас, Фалакъ, Нас", arabic: "الإхلاص، الفلق، الناس", target: 3, desc: "По 3 раза в ладони" },
  ];

  const currentList = type === 'morning' ? morningAzkars : eveningAzkars;

  const handleTap = (id: string) => {
    setCounts(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const toggleTranscription = (id: string) => {
    setShowTranscription(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto space-y-10">
      <div className="text-center space-y-8">
        <h2 className="text-4xl font-black">Ежедневные Азкары</h2>
        <div className={`inline-flex p-2 rounded-[24px] border ${isDarkMode ? 'bg-[#111] border-[#222]' : 'bg-white border-slate-200 shadow-lg'}`}>
           <button 
             onClick={() => setType('morning')}
             className={`flex items-center gap-3 px-8 py-4 rounded-[20px] font-black transition-all ${type === 'morning' ? 'bg-orange-500 text-white shadow-lg' : 'opacity-40 hover:opacity-100'}`}
           >
              <Sunrise size={20} /> Утренние
           </button>
           <button 
             onClick={() => setType('evening')}
             className={`flex items-center gap-3 px-8 py-4 rounded-[20px] font-black transition-all ${type === 'evening' ? 'bg-indigo-600 text-white shadow-lg' : 'opacity-40 hover:opacity-100'}`}
           >
              <Sunset size={20} /> Вечерние
           </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
        {currentList.map((azkar) => {
          const count = counts[azkar.id] || 0;
          const progress = Math.min((count / azkar.target) * 100, 100);
          const isTransMode = showTranscription[azkar.id];

          return (
            <motion.div 
              layout
              key={azkar.id}
              onClick={() => handleTap(azkar.id)}
              className={`${theme.card} relative overflow-hidden border p-8 rounded-[32px] cursor-pointer group transition-all active:scale-95 select-none hover:shadow-2xl`}
            >
              <div className="absolute bottom-0 left-0 h-1.5 bg-gray-500/10 w-full">
                <motion.div className={`h-full ${type === 'morning' ? 'bg-orange-500' : 'bg-indigo-600'}`} animate={{ width: `${progress}%` }} />
              </div>
              <div className="flex justify-between items-start mb-6">
                <div className={`p-3 rounded-2xl ${type === 'morning' ? 'bg-orange-500/10 text-orange-500' : 'bg-indigo-500/10 text-indigo-500'}`}>
                  {type === 'morning' ? <Sunrise size={22} /> : <Sunset size={22} />}
                </div>
                <div className="flex gap-2">
                   {azkar.transcription && (
                     <button 
                       onClick={(e) => { e.stopPropagation(); toggleTranscription(azkar.id); }} 
                       className={`p-2 rounded-xl transition-all ${isTransMode ? 'bg-blue-600 text-white' : 'opacity-30 hover:opacity-100 bg-gray-500/10'}`}
                       title="Переключить на транскрипцию"
                     >
                       <Languages size={20} />
                     </button>
                   )}
                   <button onClick={(e) => { e.stopPropagation(); setCounts(prev => ({ ...prev, [azkar.id]: 0 })); }} className="opacity-20 hover:opacity-100 transition-all p-2 bg-gray-500/10 rounded-xl"><RotateCcw size={20} /></button>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-black">{azkar.text}</h3>
                
                <AnimatePresence mode="wait">
                  {isTransMode ? (
                    <motion.p 
                      key="trans"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-lg leading-relaxed text-gray-400 italic"
                    >
                      {azkar.transcription}
                    </motion.p>
                  ) : (
                    <motion.p 
                      key="arabic"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-2xl font-arabic text-gray-400 leading-relaxed text-right" 
                      dir="rtl"
                    >
                      {azkar.arabic}
                    </motion.p>
                  )}
                </AnimatePresence>

                {azkar.desc && <p className="text-xs opacity-50 mt-3 italic">{azkar.desc}</p>}
                <div className="flex items-end gap-2 pt-2">
                   <span className={`text-6xl font-black ${type === 'morning' ? 'text-orange-500' : 'text-indigo-500'}`}>{count}</span>
                   <span className="text-lg opacity-30 font-bold mb-3">/ {azkar.target}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

const TranscribeView: React.FC<{ isDarkMode: boolean; theme: any }> = ({ isDarkMode, theme }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/mp3' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = (reader.result as string).split(',')[1];
          setIsLoading(true);
          try {
            const text = await gemini.transcribeAudio(base64Audio);
            setTranscription(text);
          } finally {
            setIsLoading(false);
          }
        };
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (e) { console.error(e); }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto text-center space-y-8">
      <h2 className="text-4xl font-black">Транскрипция Речи</h2>
      <div className={`${theme.card} p-12 rounded-[40px] space-y-8 border shadow-xl`}>
         <div className="flex justify-center">
            <button 
              onClick={isRecording ? stopRecording : startRecording}
              className={`p-10 rounded-full transition-all ${isRecording ? 'bg-red-500 animate-pulse text-white' : 'bg-blue-600 text-white hover:scale-105'}`}
            >
               {isRecording ? <XCircle size={48} /> : <Mic size={48} />}
            </button>
         </div>
         <p className="font-bold opacity-50">{isRecording ? "Запись... Нажмите, чтобы остановить" : "Нажмите, чтобы начать запись"}</p>
         
         {isLoading && <div className="flex justify-center"><Loader2 className="animate-spin text-blue-500" size={32} /></div>}
         
         {transcription && (
           <div className={`p-8 rounded-3xl ${isDarkMode ? 'bg-white/5' : 'bg-slate-50'} text-left space-y-4`}>
              <h4 className="text-xs font-black uppercase tracking-widest opacity-40">Результат</h4>
              <p className="text-xl leading-relaxed">{transcription}</p>
           </div>
         )}
      </div>
    </motion.div>
  );
};

const AnalyzeView: React.FC<{ isDarkMode: boolean; theme: any }> = ({ isDarkMode, theme }) => {
  const [image, setImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [prompt, setPrompt] = useState("Что на этом изображении?");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyze = async () => {
    if (!image) return;
    setIsLoading(true);
    try {
      const base64 = image.split(',')[1];
      const result = await gemini.analyzeImage(base64, prompt);
      setAnalysis(result);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto space-y-8">
      <h2 className="text-4xl font-black text-center">Анализ Изображений</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className={`${theme.card} p-8 rounded-[40px] border shadow-xl flex flex-col items-center justify-center space-y-6`}>
           {image ? (
             <img src={image} className="w-full h-64 object-cover rounded-3xl" alt="Preview" />
           ) : (
             <div className={`w-full h-64 border-2 border-dashed ${isDarkMode ? 'border-white/10' : 'border-slate-200'} rounded-3xl flex flex-col items-center justify-center space-y-4 opacity-50`}>
                <ImageIcon size={48} />
                <p>Загрузите фото</p>
             </div>
           )}
           <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="img-upload" />
           <label htmlFor="img-upload" className="w-full py-4 bg-white/10 text-center font-black rounded-2xl cursor-pointer hover:bg-white/20 transition-all border border-white/10">ВЫБРАТЬ ФАЙЛ</label>
        </div>

        <div className="space-y-6">
           <div className={`${theme.card} p-8 rounded-[40px] border shadow-xl space-y-4`}>
              <h4 className="text-xs font-black uppercase opacity-40">Ваш вопрос</h4>
              <textarea 
                className={`w-full p-4 rounded-2xl ${theme.input} outline-none h-24 resize-none`}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <button 
                onClick={analyze}
                disabled={!image || isLoading}
                className="w-full py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-500 disabled:opacity-30 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : <><Sparkles size={18} /> Анализировать</>}
              </button>
           </div>
           
           {analysis && (
             <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`${theme.card} p-8 rounded-[40px] border shadow-xl`}>
                <h4 className="text-xs font-black uppercase opacity-40 mb-4">Результат анализа</h4>
                <p className="text-lg leading-relaxed opacity-90">{analysis}</p>
             </motion.div>
           )}
        </div>
      </div>
    </motion.div>
  );
};

export default App;
