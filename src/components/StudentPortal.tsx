import React, { useState } from 'react';
import { 
  Sparkles, Calculator, Atom, BookOpen, Compass, Terminal, 
  Zap, Wifi, WifiOff, CheckCircle, XCircle, Award, 
  ChevronRight, ChevronLeft, RotateCcw, AlertCircle, RefreshCw,
  BookOpenCheck, Smile, Star, ArrowRight, Check
} from 'lucide-react';
import { StudentProfile, Lesson, Quiz, SyncLog, SubjectType, Badge } from '../types';
import { INITIAL_BADGES } from '../data';

interface StudentPortalProps {
  activeStudent: StudentProfile;
  lessons: Lesson[];
  quizzes: Quiz[];
  syncLogs: SyncLog[];
  isOffline: boolean;
  onToggleOffline: () => void;
  onCompleteQuiz: (quizId: string, scorePercentage: number, xpReward: number, pointsReward: number) => void;
  onTriggerSync: () => void;
  onViewSlide: (subject: SubjectType) => void;
  onCompleteChallenge: (challengeId: string, xpReward: number, challengeTitle: string) => void;
}

export function BadgeIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  switch (name) {
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Calculator': return <Calculator className={className} />;
    case 'Atom': return <Atom className={className} />;
    case 'BookOpen': return <BookOpen className={className} />;
    case 'Compass': return <Compass className={className} />;
    case 'Terminal': return <Terminal className={className} />;
    case 'Zap': return <Zap className={className} />;
    case 'WifiOff': return <WifiOff className={className} />;
    default: return <Award className={className} />;
  }
}

export default function StudentPortal({
  activeStudent,
  lessons,
  quizzes,
  syncLogs,
  isOffline,
  onToggleOffline,
  onCompleteQuiz,
  onTriggerSync,
  onViewSlide,
  onCompleteChallenge
}: StudentPortalProps) {
  const [activeTab, setActiveTab] = useState<'hub' | 'lessons' | 'offline' | 'challenges'>('hub');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  
  // Quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [xpEarnedInQuiz, setXpEarnedInQuiz] = useState(0);

  // Sync animation state
  const [syncingNow, setSyncingNow] = useState(false);

  // Local interactive challenge states
  const [selectedTriviaOption, setSelectedTriviaOption] = useState<number | null>(null);
  const [triviaSubmitted, setTriviaSubmitted] = useState(false);
  const [triviaFeedback, setTriviaFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const [scrambleInput, setScrambleInput] = useState('');
  const [scrambleSubmitted, setScrambleSubmitted] = useState(false);
  const [scrambleFeedback, setScrambleFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const [mathQ1, setMathQ1] = useState('');
  const [mathQ2, setMathQ2] = useState('');
  const [mathQ3, setMathQ3] = useState('');
  const [mathSubmitted, setMathSubmitted] = useState(false);
  const [mathFeedback, setMathFeedback] = useState<'correct' | 'incorrect' | null>(null);

  // Challenge Subtab switching: brainteasers vs chemistry lab vs space flight
  const [challengeSubTab, setChallengeSubTab] = useState<'brainteasers' | 'science' | 'orbit'>('brainteasers');

  // Chemistry titration experiment game
  const [phValue, setPhValue] = useState<number>(3.0);
  const [initialPh, setInitialPh] = useState<number>(3.0);
  const [titrationHistory, setTitrationHistory] = useState<string[]>(['Flask initialized with unknown acid. pH is 3.0']);
  const [beakerBubbles, setBeakerBubbles] = useState<Array<{id: number; x: number; y: number; s: number}>>([
    { id: 1, x: 25, y: 75, s: 3 },
    { id: 2, x: 50, y: 65, s: 4 },
    { id: 3, x: 75, y: 80, s: 2 }
  ]);

  // Space Gravity Orbit Simulator game
  const [orbitPlanet, setOrbitPlanet] = useState<'moon' | 'earth' | 'jupiter'>('earth');
  const [orbitSpeed, setOrbitSpeed] = useState<number>(5.5); // Initial velocity (tangential)
  const [orbitAngle, setOrbitAngle] = useState<number>(0); // Direction degree offset
  const [ship, setShip] = useState({ x: 150, y: 55, vx: 0, vy: 0 });
  const [orbitTrail, setOrbitTrail] = useState<Array<{x: number; y: number}>>([]);
  const [orbitStatus, setOrbitStatus] = useState<'idle' | 'running' | 'crashed' | 'drifted' | 'stable'>('idle');
  const [orbitTimeInBand, setOrbitTimeInBand] = useState<number>(0);
  const [orbitLogs, setOrbitLogs] = useState<string[]>(['Engine offline. Orbit Launcher systems standing by.']);

  // Dynamic helper function for starting custom titration mix
  const startNewTitration = () => {
    const isAcid = Math.random() > 0.5;
    const initialVal = isAcid 
      ? parseFloat((2.0 + Math.random() * 2.5).toFixed(1))
      : parseFloat((9.5 + Math.random() * 2.5).toFixed(1));
    setPhValue(initialVal);
    setInitialPh(initialVal);
    setTitrationHistory([`🧪 Beaker initialized with unknown ${isAcid ? 'acidic' : 'alkaline'} solution. pH is ${initialVal}`]);
  };

  // Add titration drop helper
  const handleAddTitrationDrop = (change: number, name: string) => {
    setPhValue(prev => {
      const nextVal = parseFloat(Math.max(0, Math.min(14, prev + change)).toFixed(1));
      let feedback = `Added drop of ${name}. pH level shifts from ${prev} to ${nextVal}.`;
      if (nextVal === 7.0) {
        feedback += ` 🎉 TARGET MET: Solution fully neutralized to pH 7.0!`;
      } else if (nextVal < 7.0 && prev >= 7.0) {
        feedback += ` 🧪 Solution turned acidic (red).`;
      } else if (nextVal > 7.0 && prev <= 7.0) {
        feedback += ` 🧪 Solution turned basic (purple/blue).`;
      }
      setTitrationHistory(hist => [feedback, ...hist]);

      // Regenerate physical bubbles inside container
      setBeakerBubbles(
        Array.from({ length: 6 }).map((_, i) => ({
          id: Math.random(),
          x: 20 + Math.random() * 60,
          y: 60 + Math.random() * 30,
          s: 2 + Math.random() * 4
        }))
      );
      return nextVal;
    });
  };

  // Launch spaceship helper
  const handleLaunchOrbit = () => {
    const rad = (orbitAngle * Math.PI) / 180;
    // Launch tangentially to the side
    setShip({
      x: 150,
      y: 55,
      vx: orbitSpeed * Math.cos(rad),
      vy: orbitSpeed * Math.sin(rad)
    });
    setOrbitTrail([{ x: 150, y: 55 }]);
    setOrbitTimeInBand(0);
    setOrbitStatus('running');
    setOrbitLogs(['🚀 Spaceship launched!', `Initial Velocity: ${orbitSpeed} km/s`, `Ejection Angle: ${orbitAngle}°`]);
  };

  // Reset challenge inputs when student switches
  React.useEffect(() => {
    setSelectedTriviaOption(null);
    setTriviaSubmitted(false);
    setTriviaFeedback(null);
    setScrambleInput('');
    setScrambleSubmitted(false);
    setScrambleFeedback(null);
    setMathQ1('');
    setMathQ2('');
    setMathQ3('');
    setMathSubmitted(false);
    setMathFeedback(null);
    setChallengeSubTab('brainteasers');
    startNewTitration();
    setOrbitStatus('idle');
    setOrbitTrail([]);
    setOrbitTimeInBand(0);
    setOrbitLogs(['System reset. Systems standing by for flight setup.']);
  }, [activeStudent.id]);

  // Newtonian Gravity Orbit Simulation game loop
  React.useEffect(() => {
    if (orbitStatus !== 'running') return;

    let timerInBand = 0;
    const interval = setInterval(() => {
      setShip(prevShip => {
        const px = 150;
        const py = 150;
        const dx = px - prevShip.x;
        const dy = py - prevShip.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Crash collision threshold
        if (dist < 23) {
          setOrbitStatus('crashed');
          setOrbitLogs(prev => [
            '💥 MISSION FAILED: Spaceship collapsed under planetary gravity and crashed into the surface!',
            ...prev
          ]);
          clearInterval(interval);
          return prevShip;
        }

        // Space escape threshold
        if (dist > 220) {
          setOrbitStatus('drifted');
          setOrbitLogs(prev => [
            '🌌 MISSION FAILED: Escape velocity exceeded! Your spacecraft drifted into deep space.',
            ...prev
          ]);
          clearInterval(interval);
          return prevShip;
        }

        // Gravity factor coefficient based on selected planet mass
        const massFactor = orbitPlanet === 'moon' ? 52 : orbitPlanet === 'earth' ? 165 : 390;
        const force = massFactor / (dist * dist);
        const ax = force * (dx / dist);
        const ay = force * (dy / dist);

        const nextVx = prevShip.vx + ax;
        const nextVy = prevShip.vy + ay;
        const nextX = prevShip.x + nextVx;
        const nextY = prevShip.y + nextVy;

        // Trail coordinates
        setOrbitTrail(prevTrail => [...prevTrail.slice(-30), { x: nextX, y: nextY }]);

        // Stable Orbit zone check: distance between 68 and 96 px
        if (dist >= 68 && dist <= 96) {
          timerInBand += 0.1;
          const currentProgress = Math.min(3.0, timerInBand);
          setOrbitTimeInBand(currentProgress);
          
          if (timerInBand >= 3.0) {
            setOrbitStatus('stable');
            setOrbitLogs(prev => [
              '🏆 STABLE ORBIT SUSTAINED! Spacecraft successfully completed dynamic circularization inside the green orbit target band!',
              ...prev
            ]);
            clearInterval(interval);
          }
        } else {
          timerInBand = 0;
          setOrbitTimeInBand(0);
        }

        return {
          x: nextX,
          y: nextY,
          vx: nextVx,
          vy: nextVy
        };
      });
    }, 100);

    return () => clearInterval(interval);
  }, [orbitStatus, orbitPlanet]);

  const handleStartLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setCurrentSlideIndex(0);
    setActiveQuiz(null);
    setQuizFinished(false);
  };

  const handleNextSlide = () => {
    if (!selectedLesson) return;
    onViewSlide(selectedLesson.subject);
    if (currentSlideIndex < selectedLesson.slides.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    } else {
      // Find matching quiz
      const matchingQuiz = quizzes.find(q => q.lessonId === selectedLesson.id);
      if (matchingQuiz) {
        setActiveQuiz(matchingQuiz);
        // Reset quiz
        setCurrentQuestionIndex(0);
        setSelectedOption(null);
        setIsAnswered(false);
        setQuizScore(0);
        setQuizFinished(false);
      }
    }
  };

  const handlePrevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (!activeQuiz || selectedOption === null || isAnswered) return;
    
    const currentQuestion = activeQuiz.questions[currentQuestionIndex];
    if (selectedOption === currentQuestion.correctAnswerIndex) {
      setQuizScore(prev => prev + 1);
    }
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    if (!activeQuiz) return;
    
    if (currentQuestionIndex < activeQuiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Complete quiz
      const totalQuestions = activeQuiz.questions.length;
      const scorePercent = Math.round((quizScore / totalQuestions) * 100);
      const calculatedXp = Math.round(activeQuiz.xpReward * (quizScore / totalQuestions));
      const pointsReward = scorePercent === 100 ? 50 : 20; // bonus for perfect score
      
      onCompleteQuiz(activeQuiz.id, scorePercent, calculatedXp, pointsReward);
      
      setXpEarnedInQuiz(calculatedXp);
      setQuizFinished(true);
    }
  };

  const handleCloseLessonOrQuiz = () => {
    setSelectedLesson(null);
    setActiveQuiz(null);
    setQuizFinished(false);
  };

  const handleLocalSyncTrigger = () => {
    if (isOffline) return;
    setSyncingNow(true);
    setTimeout(() => {
      onTriggerSync();
      setSyncingNow(false);
    }, 1500);
  };

  // Filter lessons by subject
  const subjects: SubjectType[] = ['Maths', 'Science', 'English', 'SS', 'Computer Science'];

  const getSubjectColor = (sub: SubjectType) => {
    switch (sub) {
      case 'Maths': return 'bg-cyan-50 text-cyan-600 border-cyan-100 dark:bg-cyan-950/20 dark:text-cyan-400 dark:border-cyan-900/30';
      case 'Science': return 'bg-teal-50 text-teal-600 border-teal-100 dark:bg-teal-950/20 dark:text-teal-400 dark:border-teal-900/30';
      case 'English': return 'bg-fuchsia-50 text-fuchsia-600 border-fuchsia-100 dark:bg-fuchsia-950/20 dark:text-fuchsia-400 dark:border-fuchsia-900/30';
      case 'SS': return 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30';
      case 'Computer Science': return 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30';
    }
  };

  const xpProgressPercent = Math.min(100, Math.round((activeStudent.xp / activeStudent.xpToNextLevel) * 100));

  return (
    <div className="space-y-6" id="student_workspace_root">
      
      {/* Top Banner Status Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4" id="student_score_overview_section">
        
        {/* Scholar Level Card */}
        <div className="bg-white border border-slate-150 p-4 rounded-xl flex items-center space-x-4 shadow-sm" id="student_level_container">
          <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
            <Star className="h-6 w-6 fill-current" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-baseline">
              <span className="text-xs text-slate-400 font-medium tracking-tight">LEVEL {activeStudent.level}</span>
              <span className="text-xs text-slate-500 font-mono">{activeStudent.xp}/{activeStudent.xpToNextLevel} XP</span>
            </div>
            <p className="text-sm font-semibold text-slate-800">
              {activeStudent.level >= 5 ? 'Polymath Hero' : activeStudent.level >= 3 ? 'Concept Pioneer' : 'Apprentice Scholar'}
            </p>
            {/* XP progress bar */}
            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-[#3B82F6] h-full rounded-full transition-all duration-500" 
                style={{ width: `${xpProgressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Reward Points */}
        <div className="bg-white border border-slate-150 p-4 rounded-xl flex items-center space-x-4 shadow-sm" id="student_reward_container">
          <div className="h-12 w-12 rounded-lg bg-amber-50 flex items-center justify-center text-amber-500">
            <Award className="h-7 w-7" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium tracking-tight block">REWARD POINTS</span>
            <span className="text-2xl font-bold font-mono text-slate-800">{activeStudent.points} <span className="text-xs text-amber-500 font-sans">XP</span></span>
          </div>
        </div>

        {/* Daily Streak */}
        <div className="bg-white border border-slate-150 p-4 rounded-xl flex items-center space-x-4 shadow-sm" id="student_streak_container">
          <div className="h-12 w-12 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500">
            <Zap className="h-7 w-7 fill-current" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium tracking-tight block">DAILY STUDY STREAK</span>
            <span className="text-2xl font-bold font-mono text-slate-800">{activeStudent.streak} <span className="text-xs text-orange-500 font-sans">Days</span></span>
          </div>
        </div>

        {/* Network Toggle / Sync Status */}
        <div className="bg-white border border-slate-150 p-3 rounded-xl flex flex-col justify-between shadow-sm" id="student_sync_container">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-500 font-medium">Network Settings</span>
            <button 
              id="student_offline_toggle_btn"
              onClick={onToggleOffline}
              type="button"
              className={`text-xs px-2.5 py-1 rounded-full font-medium transition-colors flex items-center gap-1 cursor-pointer ${
                isOffline 
                ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
              }`}
            >
              {isOffline ? <WifiOff className="h-3 w-3" /> : <Wifi className="h-3 w-3" />}
              {isOffline ? 'Offline' : 'Online'}
            </button>
          </div>
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-slate-400">
              {isOffline 
                ? `${syncLogs.filter(l => l.pending).length} actions queued`
                : syncLogs.some(l => l.pending) 
                  ? 'Pending sync' 
                  : 'All grades synchronized'
              }
            </span>
            {!isOffline && syncLogs.some(l => l.pending) ? (
              <button
                id="student_manual_sync_btn"
                onClick={handleLocalSyncTrigger}
                disabled={syncingNow}
                className="text-xs text-amber-600 hover:text-amber-800 font-medium flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className={`h-3 w-3 ${syncingNow ? 'animate-spin' : ''}`} />
                {syncingNow ? 'Syncing...' : 'Sync Now'}
              </button>
            ) : isOffline ? (
              <span className="text-2xs uppercase tracking-wider text-slate-400 font-bold">Auto-sync disabled</span>
            ) : (
              <span className="text-2xs uppercase tracking-wider text-emerald-600 font-bold flex items-center gap-0.5">
                <Check className="h-3 w-3" /> Cloud Saved
              </span>
            )}
          </div>
        </div>

      </div>

      {/* Main Student Portal Layout */}
      {!selectedLesson ? (
        <>
          {/* Sub Navigation */}
          <div className="flex space-x-1 bg-slate-100/80 p-1 rounded-lg max-w-xl" id="student_main_portal_tabs">
            <button
              id="student_tab_hub_btn"
              onClick={() => setActiveTab('hub')}
              className={`flex-1 text-xs font-semibold py-2 rounded-lg transition-colors cursor-pointer ${
                activeTab === 'hub' ? 'bg-white text-[#3B82F6] shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Personal Hub
            </button>
            <button
              id="student_tab_lessons_btn"
              onClick={() => setActiveTab('lessons')}
              className={`flex-1 text-xs font-semibold py-2 rounded-lg transition-colors cursor-pointer ${
                activeTab === 'lessons' ? 'bg-white text-[#3B82F6] shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Interactive Lessons
            </button>
            <button
              id="student_tab_challenges_btn"
              onClick={() => setActiveTab('challenges')}
              className={`flex-1 text-xs font-semibold py-2 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'challenges' ? 'bg-white text-[#3B82F6] shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Daily Challenges</span>
              <span className="h-2 w-2 rounded-full bg-amber-400 inline-block animate-pulse shrink-0" />
            </button>
            <button
              id="student_tab_offline_btn"
              onClick={() => setActiveTab('offline')}
              className={`flex-1 text-xs font-semibold py-2 rounded-lg transition-colors cursor-pointer relative ${
                activeTab === 'offline' ? 'bg-white text-[#3B82F6] shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Offline Sync
              {syncLogs.some(l => l.pending) && (
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-amber-500 rounded-full animate-pulse" />
              )}
            </button>
          </div>

          {/* Tab 1: Personal Hub */}
          {activeTab === 'hub' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="student_tab_hub_wrapper">
              
              {/* Left & Middle Column (Student Badge Gallery & Progress overview) */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Subject Performance Small Grid */}
                <div className="bg-white border border-slate-150 p-6 rounded-xl shadow-sm space-y-4">
                  <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                    <BookOpenCheck className="h-5 w-5 text-blue-600" />
                    My Learning Modules
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
                    {subjects.map((sub) => {
                      const perf = activeStudent.subjectPerformance[sub];
                      const lessonsDone = perf ? perf.lessonsCompleted : 0;
                      const totLessons = perf ? perf.totalLessons : 1;
                      const average = perf ? perf.averageScore : 0;
                      return (
                        <div key={sub} className="border border-slate-50 p-3 rounded-2xl flex flex-col justify-between bg-slate-50/50">
                          <div>
                            <span className="text-2xs font-bold text-slate-400 block uppercase tracking-wider">{sub === 'Computer Science' ? 'Comp Sci' : sub}</span>
                            <span className={`text-sm px-2 py-0.5 rounded-md inline-block font-bold mt-1 ${
                              average >= 90 ? 'bg-emerald-50 text-emerald-600' :
                              average >= 70 ? 'bg-amber-50 text-amber-600' :
                              average > 0 ? 'bg-red-50 text-red-500' : 'bg-slate-200 text-slate-500'
                            }`}>
                              {average > 0 ? `${average}%` : 'Not Started'}
                            </span>
                          </div>
                          <div className="mt-3">
                            <span className="text-3xs text-slate-400 block uppercase">Progress</span>
                            <span className="text-xs font-semibold text-slate-700">{lessonsDone}/{totLessons} Done</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Badges Progress Showcase */}
                <div className="bg-white border border-slate-150 p-6 rounded-xl shadow-sm space-y-4">
                  <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                    <Award className="h-5 w-5 text-[#3B82F6]" />
                    Student Achievements ({activeStudent.badges.length}/{INITIAL_BADGES.length} unlocked)
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {INITIAL_BADGES.map((goldBadge) => {
                      const unlocked = activeStudent.badges.find(b => b.id === goldBadge.id);
                      return (
                        <div 
                          key={goldBadge.id} 
                          className={`relative border p-4 rounded-2xl transition-all ${
                            unlocked 
                              ? 'bg-gradient-to-br from-slate-50 to-slate-100/50 border-slate-200' 
                              : 'bg-slate-50/30 border-dashed border-slate-200 grayscale opacity-40'
                          }`}
                        >
                          <div className="flex items-start space-x-3">
                            <div className={`h-11 w-11 rounded-xl bg-gradient-to-tr ${goldBadge.color} flex items-center justify-center text-white shadow-sm`}>
                              <BadgeIcon name={goldBadge.icon} className="h-5 w-5" />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-xs font-bold text-slate-800">{goldBadge.title}</h4>
                              <p className="text-3xs text-slate-400 leading-normal mt-0.5">{goldBadge.description}</p>
                              {unlocked?.unlockedAt && (
                                <span className="text-3xs font-mono text-emerald-600 font-medium block mt-1">Unlocked: {unlocked.unlockedAt}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Right Column: Personal Activity Stream */}
              <div className="space-y-6">
                
                {/* Quick Info card */}
                <div className="bg-gradient-to-br from-slate-900 to-gray-950 p-6 rounded-xl text-white shadow-md relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-4 translate-y-4">
                    <Sparkles className="h-40 w-40" />
                  </div>
                  
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[#3B82F6]">Active Profile</h4>
                  <div className="flex items-center space-x-4 mt-3">
                    <img 
                      src={activeStudent.avatar} 
                      alt={activeStudent.name} 
                      className="h-12 w-12 rounded-full ring-2 ring-[#3B82F6] object-cover" 
                    />
                    <div>
                      <h4 className="font-bold text-base leading-tight">{activeStudent.name}</h4>
                      <p className="text-xs text-slate-300">{activeStudent.email}</p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-800 pt-4 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Class Year</span>
                      <span className="font-semibold">Year 7A</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">LMS Automated Grade Sync</span>
                      <span className="font-semibold text-[#3B82F6]">Active</span>
                    </div>
                  </div>
                </div>

                {/* Offline Tip info */}
                <div className="bg-amber-50/50 border border-amber-200/55 p-5 rounded-3xl space-y-3">
                  <div className="flex gap-3 text-amber-800">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold">Offline Study Feature</h4>
                      <p className="text-3xs text-amber-700/80 leading-relaxed mt-1">
                        Limited network? Work freely in lessons and quizzes! The portal will hold your grades securely, and synchronize them directly when you switch back online. Try it by clicking the 'Online' toggle!
                      </p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* Tab 2: Interactive Lessons list */}
          {activeTab === 'lessons' && (
            <div className="space-y-6" id="student_tab_lessons_wrapper">
              
              <div className="flex justify-between items-center bg-white border border-slate-150 p-5 rounded-xl">
                <div>
                  <h3 className="text-base font-bold text-slate-800">Interactive Courses</h3>
                  <p className="text-xs text-slate-500">Read the slide lectures to unlock points and multiple-choice quizzes!</p>
                </div>
                <span className="text-xs font-mono text-blue-600 bg-blue-50 px-2.5 py-1 rounded font-bold">5 Courses Available</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {lessons.map((lesson) => {
                  const subjectColor = getSubjectColor(lesson.subject);
                  const isCompleted = activeStudent.completedQuizzes[lesson.id + '_quiz'] !== undefined || 
                                     activeStudent.completedQuizzes['quiz_' + lesson.id] !== undefined;
                  const quizScore = activeStudent.completedQuizzes['quiz_' + lesson.id];

                  return (
                    <div 
                      key={lesson.id} 
                      className="bg-white border border-slate-150 hover:border-blue-200 hover:shadow transition-all rounded-xl p-5 flex flex-col justify-between"
                      id={`lesson_card_${lesson.id}`}
                    >
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className={`text-2xs font-bold px-2 py-0.5 rounded-md border ${subjectColor}`}>
                            {lesson.subject}
                          </span>
                          <span className="text-2xs font-mono text-slate-400">{lesson.gradeLevel}</span>
                        </div>

                        <h4 className="text-sm font-bold text-slate-800 leading-snug line-clamp-2">{lesson.title}</h4>

                        <div className="flex gap-4 text-3xs text-slate-400 font-medium">
                          <span>⏱️ {lesson.durationMinutes} Mins</span>
                          <span>📚 {lesson.slides.length} Slides</span>
                          <span className="text-blue-600 font-bold">🏆 +{lesson.pointsReward} Points</span>
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                        {isCompleted ? (
                          <div className="flex items-center space-x-1.5 text-xs text-emerald-600 font-bold bg-emerald-50/50 px-2.5 py-1 rounded-lg border border-emerald-150">
                            <CheckCircle className="h-3.5 w-3.5" />
                            <span>Passed ({quizScore}%)</span>
                          </div>
                        ) : (
                          <span className="text-2xs font-medium text-slate-400">Not Started</span>
                        )}

                        <button
                          id={`start_lesson_btn_${lesson.id}`}
                          onClick={() => handleStartLesson(lesson)}
                          type="button"
                          className="bg-[#3B82F6] hover:bg-blue-600 text-white rounded-lg text-3xs font-bold py-2.5 px-4 flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          {isCompleted ? 'Review Course' : 'Start Lesson'}
                          <ChevronRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          )}
          {/* Tab 3: Offline Synchronization Hub */}
          {activeTab === 'offline' && (
            <div className="bg-white border border-slate-150 p-6 rounded-xl shadow-sm space-y-6" id="student_tab_offline_wrapper">
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-150 pb-5">
                <div>
                  <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                    <WifiOff className="text-slate-400 h-5 w-5" />
                    Offline Activity Status & Synchronization Queue
                  </h3>
                  <p className="text-xs text-slate-500">We store all your grade entries locally while you are offline. When internet is restored, they automatically sync with your school LMS.</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-2xs text-slate-400 block font-medium">CONNECTIVITY STATUS</span>
                    <span className={`text-xs font-bold ${isOffline ? 'text-red-500' : 'text-emerald-500'}`}>
                      {isOffline ? 'Currently Offline' : 'LMS Cloud Connected'}
                    </span>
                  </div>
                  <button
                    id="student_offline_hub_toggle"
                    onClick={onToggleOffline}
                    className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer shadow-sm ${
                      isOffline ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                    }`}
                  >
                    {isOffline ? 'Go Online to Sync' : 'Go Offline'}
                  </button>
                </div>
              </div>

              {/* Sync queue visualization */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Sync status card */}
                <div className="bg-slate-50 border border-slate-150 p-5 rounded-xl flex flex-col justify-between">
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Sync Summary</h4>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs items-center">
                        <span className="text-slate-500">Unsynchronized Changes</span>
                        <span className={`font-mono font-bold px-2 py-0.5 rounded ${syncLogs.some(l => l.pending) ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-600'}`}>
                          {syncLogs.filter(l => l.pending).length} queued
                        </span>
                      </div>
                      <div className="flex justify-between text-xs items-center">
                        <span className="text-slate-500">Synchronized Logs History</span>
                        <span className="font-mono text-slate-600 font-bold">
                          {syncLogs.filter(l => !l.pending).length} completed
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <button
                      id="student_hub_sync_trigger_btn"
                      onClick={handleLocalSyncTrigger}
                      disabled={isOffline || syncingNow || !syncLogs.some(l => l.pending)}
                      className={`w-full py-2.5 text-xs font-bold rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all ${
                        isOffline 
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                          : !syncLogs.some(l => l.pending) 
                            ? 'bg-slate-100 text-slate-500 cursor-not-allowed'
                            : 'bg-[#3B82F6] hover:bg-blue-600 text-white shadow-sm'
                      }`}
                    >
                      <RefreshCw className={`h-4 w-4 ${syncingNow ? 'animate-spin' : ''}`} />
                      {syncingNow ? 'Transmitting to LMS Database...' : 'Trigger Synchronize'}
                    </button>
                    {isOffline && (
                      <span className="text-3xs text-center text-red-500 font-medium block mt-1">
                        ⚠️ Must be Online to upload reports
                      </span>
                    )}
                  </div>
                </div>

                {/* Log List */}
                <div className="lg:col-span-2 space-y-3">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Activity Transmission Logs</h4>
                  
                  {syncLogs.length === 0 ? (
                    <div className="border border-dashed border-slate-200 p-8 rounded-xl text-center text-slate-400 text-xs">
                      No activity logs detected. Complete lessons or quizzes to record operations!
                    </div>
                  ) : (
                    <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                      {syncLogs.map((log) => (
                        <div 
                          key={log.id} 
                          className="border border-slate-150 p-3 rounded-lg flex items-center justify-between text-xs bg-slate-50/30"
                        >
                          <div className="flex items-center space-x-3">
                            {log.pending ? (
                              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" title="Pending Sync" />
                            ) : (
                              <CheckCircle className="h-4 w-4 text-emerald-500" title="Synchronized" />
                            )}
                            <div>
                              <p className="font-bold text-slate-700 leading-tight">
                                {log.details}
                              </p>
                              <span className="text-3xs font-mono text-slate-400">{log.timestamp}</span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-4">
                            <span className="font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded font-bold">
                              +{log.pointsEarned} XP
                            </span>
                            <span className={`text-3xs uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                              log.pending ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                            }`}>
                              {log.pending ? 'Queued' : 'Synced'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

            </div>
          )}

          {/* Tab 4: Daily Challenges Hub */}
          {activeTab === 'challenges' && (
            <div className="space-y-6" id="student_tab_challenges_wrapper">
              
              {/* Challenge Banner Header with clean high-contrast card styling */}
              <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-xl p-6 shadow-md border border-slate-800 relative overflow-hidden" id="student_challenges_hero">
                <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-300 via-indigo-950 to-indigo-950 pointer-events-none" />
                <div className="relative z-10 max-w-2xl space-y-2">
                  <div className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-300 px-3 py-1 rounded text-2xs uppercase tracking-wider font-extrabold border border-amber-500/30">
                    <Sparkles className="h-3.5 w-3.5" />
                    Active Engagement Booster
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight">Today's Daily Challenge & Lab Games Hub</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Tackle highly engaging cognitive brainteasers and sandbox science games today! Complete activities below to instantly harvest high-bonus rewards, boost your level, and master STEM concepts.
                  </p>
                </div>
              </div>

              {/* Challenge Sub Nav Buttons */}
              <div className="flex border-b border-slate-200 gap-4 sm:gap-6 flex-wrap" id="student_challenges_sub_tabs">
                <button
                  type="button"
                  onClick={() => setChallengeSubTab('brainteasers')}
                  className={`pb-3 font-semibold text-xs transition-colors border-b-2 cursor-pointer flex items-center gap-2 ${
                    challengeSubTab === 'brainteasers' 
                      ? 'border-[#3B82F6] text-[#3B82F6] font-bold' 
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Sparkles className="h-4 w-4" />
                  Cognitive Brainteasers
                </button>
                <button
                  type="button"
                  onClick={() => setChallengeSubTab('science')}
                  className={`pb-3 font-semibold text-xs transition-colors border-b-2 cursor-pointer flex items-center gap-2 ${
                    challengeSubTab === 'science' 
                      ? 'border-[#3B82F6] text-[#3B82F6] font-bold' 
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Atom className="h-4 w-4" />
                  Chemistry Neutralization Sim 🧪
                </button>
                <button
                  type="button"
                  onClick={() => setChallengeSubTab('orbit')}
                  className={`pb-3 font-semibold text-xs transition-colors border-b-2 cursor-pointer flex items-center gap-2 ${
                    challengeSubTab === 'orbit' 
                      ? 'border-[#3B82F6] text-[#3B82F6] font-bold' 
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Compass className="h-4 w-4" />
                  Planetary Gravity Orbit Flight 🌌
                </button>
              </div>

              {/* Rendering Tab content based on challengeSubTab */}
              {challengeSubTab === 'brainteasers' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="student_challenges_grid">
                
                  {/* CHALLENGE 1: Daily Trivia Game */}
                  {(() => {
                    const challengeId = 'daily_trivia_au_o';
                    const title = 'Daily Trivia: Chemical Symbols';
                    const isClaimed = activeStudent.completedChallenges?.includes(challengeId) || false;
                    
                    return (
                      <div className="bg-white border border-slate-150 rounded-xl p-5 shadow-sm flex flex-col justify-between space-y-4" id={`challenge_card_${challengeId}`}>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-3xs uppercase tracking-widest font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded">Science Trivia</span>
                            <span className="text-2xs font-mono font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded leading-none flex items-center gap-0.5">🏆 +80 XP</span>
                          </div>
                          
                          <h4 className="text-sm font-bold text-slate-800 font-sans tracking-tight">Quiz Clue: Element O</h4>
                          <p className="text-xs text-slate-500 leading-relaxed">Atomic structure challenge: Which of the following chemical elements is represented by the atomic symbol 'O'?</p>
                          
                          {/* Options */}
                          <div className="space-y-2 pt-2">
                            {['Osmium (Os)', 'Carbon (C)', 'Oxygen (O)', 'Gold (Au)'].map((opt, idx) => {
                              const isSelected = selectedTriviaOption === idx;
                              return (
                                <button
                                  key={idx}
                                  disabled={isClaimed || triviaSubmitted}
                                  onClick={() => setSelectedTriviaOption(idx)}
                                  type="button"
                                  className={`w-full text-left p-2.5 rounded-lg border text-xs font-medium cursor-pointer transition-all ${
                                    isClaimed && idx === 2 
                                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold' 
                                      : isSelected 
                                        ? 'border-blue-500 bg-blue-50/50 text-blue-700 font-semibold' 
                                        : 'border-slate-150 text-slate-600 hover:bg-slate-50'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          {/* Submission feedback */}
                          {triviaSubmitted && triviaFeedback && (
                            <div className={`p-2.5 rounded-lg text-2xs border ${
                              triviaFeedback === 'correct' 
                                ? 'bg-emerald-50 border-emerald-250 text-emerald-800' 
                                : 'bg-red-50 border-red-200 text-red-800'
                            }`}>
                              {triviaFeedback === 'correct' 
                                ? "✨ Correct! Oxygen holds the element symbol O and atomic number 8." 
                                : "❌ Not quite! Please try again."}
                            </div>
                          )}
                        </div>

                        {/* Card Action footer button */}
                        <div className="pt-4 border-t border-slate-100 flex items-center">
                          {isClaimed ? (
                            <div className="w-full text-center py-2 bg-emerald-50 text-emerald-700 font-extrabold text-xs rounded-lg border border-emerald-200 flex items-center justify-center gap-2">
                              <Check className="h-4 w-4" /> Claimed Successfully
                            </div>
                          ) : triviaSubmitted && triviaFeedback === 'correct' ? (
                            <button
                              onClick={() => onCompleteChallenge(challengeId, 80, title)}
                              type="button"
                              className="w-full bg-[#10B981] hover:bg-emerald-600 text-white font-bold py-2.5 px-4 rounded-lg text-xs cursor-pointer transition-colors"
                            >
                              Claim +80 XP Reward!
                            </button>
                          ) : (
                            <button
                              disabled={selectedTriviaOption === null}
                              onClick={() => {
                                if (selectedTriviaOption === 2) {
                                  setTriviaFeedback('correct');
                                  setTriviaSubmitted(true);
                                } else {
                                  setTriviaFeedback('incorrect');
                                  setTriviaSubmitted(true);
                                  setTimeout(() => {
                                    setTriviaFeedback(null);
                                    setTriviaSubmitted(false);
                                  }, 2200);
                                }
                              }}
                              type="button"
                              className={`w-full py-2.5 px-4 font-bold rounded-lg text-xs transition-colors cursor-pointer text-center ${
                                selectedTriviaOption !== null 
                                  ? 'bg-[#3B82F6] hover:bg-blue-600 text-white shadow-sm' 
                                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                              }`}
                            >
                              Verify Choice
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })()}

                  {/* CHALLENGE 2: Word Unscramble */}
                  {(() => {
                    const challengeId = 'daily_unscramble_fraction';
                    const title = 'Word Unscramble: Maths Master';
                    const isClaimed = activeStudent.completedChallenges?.includes(challengeId) || false;
                    
                    return (
                      <div className="bg-white border border-slate-150 rounded-xl p-5 shadow-sm flex flex-col justify-between space-y-4" id={`challenge_card_${challengeId}`}>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-3xs uppercase tracking-widest font-extrabold text-violet-600 bg-violet-50 px-2.5 py-1 rounded">Language Workout</span>
                            <span className="text-2xs font-mono font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded leading-none flex items-center gap-0.5">🏆 +120 XP</span>
                          </div>

                          <h4 className="text-sm font-bold text-slate-800 font-sans tracking-tight">Anagram: T A I C R O F N</h4>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            Solve this: Unscramble the letters to reveal an interactive mathematics term.
                          </p>
                          <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-center font-mono font-extrabold text-base tracking-widest text-[#3B82F6]">
                            <span className="text-slate-800">T A I C R O F N</span>
                          </div>
                          <p className="text-3xs text-slate-400 leading-tight">Hint: A quotient of numerical integers representing a part of a whole, written as numerator over denominator.</p>

                          <div className="space-y-1 pt-1">
                            <input
                              type="text"
                              placeholder="Type unscrambled term..."
                              value={scrambleInput}
                              disabled={isClaimed || (scrambleSubmitted && scrambleFeedback === 'correct')}
                              onChange={(e) => setScrambleInput(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && scrambleInput.trim().toLowerCase() === 'fraction') {
                                  setScrambleFeedback('correct');
                                  setScrambleSubmitted(true);
                                }
                              }}
                              className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-400 font-mono text-center uppercase"
                            />
                          </div>

                          {scrambleSubmitted && scrambleFeedback && (
                            <div className={`p-2.5 rounded-lg text-2xs border ${
                              scrambleFeedback === 'correct' 
                                ? 'bg-emerald-50 border-emerald-250 text-emerald-800' 
                                : 'bg-red-50 border-red-200 text-red-800'
                            }`}>
                              {scrambleFeedback === 'correct' 
                                ? "✨ Outstanding! 'FRACTION' is the correct term!" 
                                : "❌ Not quite! Keep trying."}
                            </div>
                          )}
                        </div>

                        {/* Card Action footer button */}
                        <div className="pt-4 border-t border-slate-100 flex items-center">
                          {isClaimed ? (
                            <div className="w-full text-center py-2 bg-emerald-50 text-emerald-700 font-extrabold text-xs rounded-lg border border-emerald-200 flex items-center justify-center gap-2">
                              <Check className="h-4 w-4" /> Claimed Successfully
                            </div>
                          ) : scrambleSubmitted && scrambleFeedback === 'correct' ? (
                            <button
                              onClick={() => onCompleteChallenge(challengeId, 120, title)}
                              type="button"
                              className="w-full bg-[#10B981] hover:bg-emerald-600 text-white font-bold py-2.5 px-4 rounded-lg text-xs cursor-pointer transition-colors"
                            >
                              Claim +120 XP Reward!
                            </button>
                          ) : (
                            <button
                              disabled={!scrambleInput.trim()}
                              onClick={() => {
                                if (scrambleInput.trim().toLowerCase() === 'fraction') {
                                  setScrambleFeedback('correct');
                                  setScrambleSubmitted(true);
                                } else {
                                  setScrambleFeedback('incorrect');
                                  setScrambleSubmitted(true);
                                  setTimeout(() => {
                                    setScrambleFeedback(null);
                                    setScrambleSubmitted(false);
                                  }, 2200);
                                }
                              }}
                              type="button"
                              className={`w-full py-2.5 px-4 font-bold rounded-lg text-xs transition-colors cursor-pointer text-center ${
                                scrambleInput.trim() 
                                  ? 'bg-[#3B82F6] hover:bg-blue-600 text-white shadow-sm' 
                                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                              }`}
                            >
                              Verify Word
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })()}

                  {/* CHALLENGE 3: Mental Math Sprint */}
                  {(() => {
                    const challengeId = 'daily_math_sprint_3';
                    const title = 'Mental Math Sprint';
                    const isClaimed = activeStudent.completedChallenges?.includes(challengeId) || false;
                    
                    return (
                      <div className="bg-white border border-slate-150 rounded-xl p-5 shadow-sm flex flex-col justify-between space-y-4" id={`challenge_card_${challengeId}`}>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-3xs uppercase tracking-widest font-extrabold text-amber-600 bg-amber-50 px-2.5 py-1 rounded">Numeracy Sprint</span>
                            <span className="text-2xs font-mono font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded leading-none flex items-center gap-0.5">🏆 +150 XP</span>
                          </div>

                          <h4 className="text-sm font-bold text-slate-800 font-sans tracking-tight">Mental Math: 3-in-a-Row</h4>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            Answer all three mental calculations correctly to unlock the massive premium XP reward!
                          </p>
                          
                          <div className="space-y-3 pt-2">
                            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                              <span className="text-xs font-mono font-semibold text-slate-700">12 × 8 =</span>
                              <input
                                type="number"
                                disabled={isClaimed || (mathSubmitted && mathFeedback === 'correct')}
                                placeholder="?"
                                value={mathQ1}
                                onChange={(e) => setMathQ1(e.target.value)}
                                className="w-20 font-mono text-center text-xs p-1.5 border border-slate-200 rounded focus:ring-1 focus:ring-blue-400 focus:outline-none"
                              />
                            </div>
                            
                            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                              <span className="text-xs font-mono font-semibold text-slate-700">15% of 200 =</span>
                              <input
                                type="number"
                                disabled={isClaimed || (mathSubmitted && mathFeedback === 'correct')}
                                placeholder="?"
                                value={mathQ2}
                                onChange={(e) => setMathQ2(e.target.value)}
                                className="w-20 font-mono text-center text-xs p-1.5 border border-slate-200 rounded focus:ring-1 focus:ring-blue-400 focus:outline-none"
                              />
                            </div>

                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-mono font-semibold text-slate-700">Double of 4.5 =</span>
                              <input
                                type="number"
                                disabled={isClaimed || (mathSubmitted && mathFeedback === 'correct')}
                                placeholder="?"
                                value={mathQ3}
                                onChange={(e) => setMathQ3(e.target.value)}
                                className="w-20 font-mono text-center text-xs p-1.5 border border-slate-200 rounded focus:ring-1 focus:ring-blue-400 focus:outline-none"
                              />
                            </div>
                          </div>

                          {mathSubmitted && mathFeedback && (
                            <div className={`p-2.5 rounded-lg text-2xs border ${
                              mathFeedback === 'correct' 
                                ? 'bg-emerald-50 border-emerald-250 text-emerald-800' 
                                : 'bg-red-50 border-red-200 text-red-800'
                            }`}>
                              {mathFeedback === 'correct' 
                                ? "✨ Brilliant! You aced the numeracy sprint!" 
                                : `❌ Got some calculations incorrect. Please try again.`}
                            </div>
                          )}
                        </div>

                        {/* Card Action footer button */}
                        <div className="pt-4 border-t border-slate-100 flex items-center">
                          {isClaimed ? (
                            <div className="w-full text-center py-2 bg-emerald-50 text-emerald-700 font-extrabold text-xs rounded-lg border border-emerald-200 flex items-center justify-center gap-2">
                              <Check className="h-4 w-4" /> Claimed Successfully
                            </div>
                          ) : mathSubmitted && mathFeedback === 'correct' ? (
                            <button
                              onClick={() => onCompleteChallenge(challengeId, 150, title)}
                              type="button"
                              className="w-full bg-[#10B981] hover:bg-emerald-600 text-white font-bold py-2.5 px-4 rounded-lg text-xs cursor-pointer transition-colors"
                            >
                              Claim +150 XP Reward!
                            </button>
                          ) : (
                            <button
                              disabled={!mathQ1 || !mathQ2 || !mathQ3}
                              onClick={() => {
                                const check1 = parseInt(mathQ1) === 96;
                                const check2 = parseInt(mathQ2) === 30;
                                const check3 = parseFloat(mathQ3) === 9;
                                
                                if (check1 && check2 && check3) {
                                  setMathFeedback('correct');
                                  setMathSubmitted(true);
                                } else {
                                  setMathFeedback('incorrect');
                                  setMathSubmitted(true);
                                  setTimeout(() => {
                                    setMathFeedback(null);
                                    setMathSubmitted(false);
                                  }, 2200);
                                }
                              }}
                              type="button"
                              className={`w-full py-2.5 px-4 font-bold rounded-lg text-xs transition-colors cursor-pointer text-center ${
                                (mathQ1 && mathQ2 && mathQ3) 
                                  ? 'bg-[#3B82F6] hover:bg-blue-600 text-white shadow-sm' 
                                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                              }`}
                            >
                              Verify Sprint Math
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })()}

                </div>
              )}

              {/* Chemistry Lab Tab */}
              {challengeSubTab === 'science' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="chemistry_titration_game_module">
                  {/* Left beaker box */}
                  <div className="lg:col-span-2 bg-white border border-slate-150 rounded-xl p-6 shadow-sm space-y-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-3xs uppercase tracking-widest font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded">Science Lab Simulator</span>
                        <h4 className="text-base font-extrabold text-slate-800 mt-2">Chemistry Titration Experiment Game</h4>
                        <p className="text-xs text-slate-500 mt-1">Goal: Neutralize the reactive solution precisely to exactly <span className="font-bold text-emerald-600">pH 7.0</span> by adding acidic or basic drops. Keep inside the safe zone!</p>
                      </div>
                      <div className="text-right">
                        <span className="text-2xs font-mono font-bold text-amber-500 bg-amber-50 px-2 py-1 rounded flex items-center gap-0.5 justify-end">🏆 +150 XP Reward</span>
                        <div className="text-2xs text-slate-400 mt-1">Initial pH: <span className="font-mono font-bold">{initialPh}</span></div>
                      </div>
                    </div>

                    {/* Interactive Arena */}
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-6 flex flex-col md:flex-row items-center justify-around gap-6">
                      
                      {/* Beaker Graphics representation using SVG */}
                      <div className="relative flex flex-col items-center">
                        <svg className="w-48 h-52 drop-shadow-sm" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                          {/* Liquid shape that morphs color depending on pH */}
                          {/* Y goes from 50 (empty) to 110 (bottom of flask) */}
                          <path 
                            d="M 38 65 L 62 65 L 82 105 A 4 4 0 0 1 78 110 L 22 110 A 4 4 0 0 1 18 105 Z" 
                            fill={
                              phValue <= 3.0 ? '#EF4444' // Strong acid - Red
                              : phValue < 6.8 ? '#F59E0B' // Weak acid - Amber
                              : phValue >= 6.8 && phValue <= 7.2 ? '#10B981' // Neutral - Emerald Green
                              : phValue > 7.2 && phValue <= 10.0 ? '#3B82F6' // Weak base - Ocean Blue
                              : '#7C3AED' // Strong base - Imperial Purple
                            } 
                            opacity="0.85" 
                            className="transition-all duration-300"
                          />
                          
                          {/* Outer Glass Beaker flask body */}
                          <path d="M 38 30 L 38 60 L 16 104 A 6 6 0 0 0 21 112 L 79 112 A 6 6 0 0 0 84 104 L 62 60 L 62 30" stroke="#475569" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M 35 28 L 65 28" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
                          
                          {/* Graduations/Ticks marks on side */}
                          <line x1="45" y1="75" x2="55" y2="75" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
                          <line x1="42" y1="90" x2="58" y2="90" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
                          <line x1="40" y1="100" x2="60" y2="100" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
                          
                          {/* Bubbles animation inside */}
                          {beakerBubbles.map((bub) => (
                            <circle 
                              key={bub.id} 
                              cx={bub.x} 
                              cy={bub.y} 
                              r={bub.s} 
                              fill="#ffffff" 
                              opacity="0.6"
                              className="animate-pulse"
                            />
                          ))}
                        </svg>

                        {/* Drop reflection indicator text */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center select-none font-mono font-extrabold text-xl py-1 px-3 rounded-md bg-white border border-slate-150 shadow-sm" style={{
                          color: phValue <= 3.0 ? '#EF4444' 
                          : phValue < 6.8 ? '#D97706' 
                          : phValue >= 6.8 && phValue <= 7.2 ? '#059669' 
                          : phValue > 7.2 && phValue <= 10.0 ? '#2563EB' 
                          : '#6D28D9'
                        }}>
                          pH {phValue.toFixed(1)}
                        </div>
                      </div>

                      {/* Readouts & Guage */}
                      <div className="space-y-4 w-full max-w-xs">
                        <div className="bg-white p-4 rounded-lg border border-slate-150 space-y-3">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-700">Solution pH Level Gauge</span>
                            <span className={`px-2 py-0.5 rounded font-extrabold ${
                              phValue === 7.0 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                            }`}>
                              {phValue < 5.0 ? 'Strong Acid' 
                              : phValue < 6.8 ? 'Weak Acid' 
                              : phValue >= 6.8 && phValue <= 7.2 ? '🌿 Fully Neutral' 
                              : phValue < 10.0 ? 'Weak Base' 
                              : 'Strong Alkaline'}
                            </span>
                          </div>

                          {/* Level bar slider indicator */}
                          <div className="relative pt-4">
                            <div className="h-3.5 w-full bg-gradient-to-r from-red-500 via-amber-400 via-emerald-400 to-purple-600 rounded-full relative">
                              <div 
                                className="absolute top-1/2 -translate-y-1/2 h-6 w-3 bg-white border-2 border-slate-700 rounded-sm shadow-md transition-all duration-300"
                                style={{ left: `calc(${(phValue / 14) * 100}% - 6px)` }}
                              />
                            </div>
                            <div className="flex justify-between text-4xs font-mono text-slate-400 font-bold px-1 mt-1.5">
                              <span>0 (ACIDIC)</span>
                              <span>7 (NEUTRAL)</span>
                              <span>14 (ALKALINE)</span>
                            </div>
                          </div>
                        </div>

                        {/* Interactive Droplet Dispenser Controls Grid */}
                        <div className="grid grid-cols-2 gap-2" id="droplet_dispensers">
                          <button
                            type="button"
                            disabled={phValue === 7.0 || activeStudent.completedChallenges?.includes('chemistry_titration_neutralize')}
                            onClick={() => handleAddTitrationDrop(-1.5, 'Concentrated Hydrochloric Acid (pH -1.5)')}
                            className="bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs py-2 px-3 rounded-lg font-bold transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5"
                          >
                            <span className="font-mono text-xs">-1.5 pH</span>
                            <span className="text-3xs text-red-500 font-normal">Strong Acid</span>
                          </button>
                          
                          <button
                            type="button"
                            disabled={phValue === 7.0 || activeStudent.completedChallenges?.includes('chemistry_titration_neutralize')}
                            onClick={() => handleAddTitrationDrop(-0.2, 'Dilute Acid solution (pH -0.2)')}
                            className="bg-orange-50/50 hover:bg-orange-100/50 border border-orange-200 text-amber-700 text-xs py-2 px-3 rounded-lg font-bold transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5"
                          >
                            <span className="font-mono text-xs">-0.2 pH</span>
                            <span className="text-3xs text-amber-600 font-normal">Micro Acid</span>
                          </button>

                          <button
                            type="button"
                            disabled={phValue === 7.0 || activeStudent.completedChallenges?.includes('chemistry_titration_neutralize')}
                            onClick={() => handleAddTitrationDrop(0.2, 'Dilute Alkaline solution (pH +0.2)')}
                            className="bg-blue-50/30 hover:bg-blue-100/30 border border-blue-200 text-blue-700 text-xs py-2 px-3 rounded-lg font-bold transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5"
                          >
                            <span className="font-mono text-xs">+0.2 pH</span>
                            <span className="text-3xs text-blue-500 font-normal">Micro Base</span>
                          </button>

                          <button
                            type="button"
                            disabled={phValue === 7.0 || activeStudent.completedChallenges?.includes('chemistry_titration_neutralize')}
                            onClick={() => handleAddTitrationDrop(1.5, 'Concentrated Sodium Hydroxide (pH +1.5)')}
                            className="bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-700 text-xs py-2 px-3 rounded-lg font-bold transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5"
                          >
                            <span className="font-mono text-xs">+1.5 pH</span>
                            <span className="text-3xs text-purple-500 font-normal">Strong Base</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Claim section */}
                    <div className="flex justify-between items-center bg-emerald-50/40 p-4 border border-emerald-150 rounded-xl">
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold text-slate-800">Target Condition Status</div>
                        <p className="text-2xs text-slate-500">Neutral state is perfectly balanced at 7.0. Current delta: <span className="font-mono font-bold text-slate-700">{Math.abs(7.0 - phValue).toFixed(1)}</span></p>
                      </div>
                      <div>
                        {activeStudent.completedChallenges?.includes('chemistry_titration_neutralize') ? (
                          <div className="py-2 px-5 bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-extrabold rounded-lg flex items-center gap-1.5 shadow-sm font-bold">
                            <Check className="h-4 w-4" /> Challenge Claimed!
                          </div>
                        ) : phValue === 7.0 ? (
                          <button
                            type="button"
                            onClick={() => onCompleteChallenge('chemistry_titration_neutralize', 150, 'Science Experiment: Chemistry Titration Game')}
                            className="py-2.5 px-6 font-extrabold cursor-pointer text-xs rounded-lg text-white bg-[#10B981] hover:bg-emerald-600 transition-all flex items-center gap-1 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                          >
                            Claim Neutralized Bonus +150 XP!
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={startNewTitration}
                            className="py-2.5 px-5 font-bold cursor-pointer text-xs rounded-lg border border-slate-200 text-slate-600 bg-white hover:bg-slate-50 transition-all flex items-center gap-1"
                          >
                            <RotateCcw className="h-3.5 w-3.5" /> Reload New Compound
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right side history log screen */}
                  <div className="bg-white border border-slate-150 rounded-xl p-5 shadow-sm flex flex-col h-full space-y-4">
                    <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Lab Log Monitor</h4>
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                    </div>
                    <div className="flex-1 overflow-y-auto max-h-80 font-mono text-3xs text-slate-600 space-y-2 pr-1" id="titration_runs_history">
                      {titrationHistory.map((log, idx) => (
                        <div key={idx} className="p-2 bg-slate-50 rounded border border-slate-100 leading-normal font-mono">
                          {log}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Space Physics Tab */}
              {challengeSubTab === 'orbit' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="orbit_flight_game_module">
                  {/* Flight Arena Left */}
                  <div className="lg:col-span-2 bg-white border border-slate-150 rounded-xl p-6 shadow-sm space-y-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-3xs uppercase tracking-widest font-extrabold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded">Interactive Physics Sandbox</span>
                        <h4 className="text-base font-extrabold text-slate-800 mt-2">Orbital Rocket Deflection & Gravity Simulator</h4>
                        <p className="text-xs text-slate-500 mt-1">Goal: Adjust ejection launch speed & tangential angle to lock the spacecraft inside the green stable orbital band for <span className="font-bold text-blue-600">3.0 full seconds</span>!</p>
                      </div>
                      <div className="text-right">
                        <span className="text-2xs font-mono font-bold text-amber-500 bg-amber-50 px-2 py-1 rounded flex items-center gap-0.5 justify-end">🏆 +200 XP Reward</span>
                        <div className="text-2xs text-slate-400 mt-1">Active Mass Model: <span className="capitalize font-bold text-slate-700">{orbitPlanet}</span></div>
                      </div>
                    </div>

                    {/* Interactive Sandbox Arena */}
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 flex flex-col md:flex-row items-center justify-around gap-6 relative overflow-hidden">
                      {/* Interactive SVG Sandbox */}
                      <div className="relative">
                        <svg className="w-85 h-80 bg-slate-950 rounded-lg border border-slate-800" viewBox="0 0 300 300">
                          {/* Stars Background pattern */}
                          <circle cx="20" cy="40" r="1" fill="#ffffff" opacity="0.3" />
                          <circle cx="280" cy="80" r="1.5" fill="#ffffff" opacity="0.4" />
                          <circle cx="80" cy="280" r="1" fill="#ffffff" opacity="0.2" />
                          <circle cx="260" cy="270" r="1.2" fill="#ffffff" opacity="0.5" />
                          <circle cx="40" cy="180" r="1" fill="#ffffff" opacity="0.35" />

                          {/* Gravitational Field concentric lines */}
                          <circle cx="150" cy="150" r="45" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" fill="none" />
                          <circle cx="150" cy="150" r="120" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" fill="none" />

                          {/* Stable Green Orbital Target Zone Ring Band */}
                          <circle 
                            cx="150" 
                            cy="150" 
                            r="82" 
                            stroke="#059669" 
                            strokeWidth="28" 
                            strokeOpacity="0.12" 
                            fill="none" 
                          />
                          <circle cx="150" cy="150" r="68" stroke="#10b981" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="2 2" fill="none" />
                          <circle cx="150" cy="150" r="96" stroke="#10b981" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="2 2" fill="none" />

                          {/* Central Planet Mass node */}
                          <circle 
                            cx="150" 
                            cy="150" 
                            r="22" 
                            fill={
                              orbitPlanet === 'moon' ? '#94a3b8' 
                              : orbitPlanet === 'earth' ? '#3b82f6' 
                              : '#f59e0b'
                            } 
                            stroke="#ffffff" 
                            strokeWidth="1.5"
                          />
                          {/* Inner details for Earth */}
                          {orbitPlanet === 'earth' && (
                            <>
                              <path d="M 134 146 Q 140 140 148 143 A 3 3 0 0 1 146 148 Z" fill="#10b981" opacity="0.8" />
                              <path d="M 152 154 Q 158 152 163 158 A 3 3 0 0 1 155 162 Z" fill="#10b981" opacity="0.8" />
                            </>
                          )}
                          
                          {/* Trajectory flight path line trail */}
                          {orbitTrail.length > 1 && (
                            <polyline
                              points={orbitTrail.map(p => `${p.x},${p.y}`).join(' ')}
                              fill="none"
                              stroke="#60a5fa"
                              strokeWidth="1.5"
                              strokeOpacity="0.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          )}

                          {/* Spacecraft node vector */}
                          {orbitStatus === 'running' || orbitStatus === 'stable' ? (
                            <g transform={`translate(${ship.x - 7}, ${ship.y - 7})`}>
                              <polygon points="7,2 12,12 7,10 2,12" fill="#ef4444" stroke="#ffffff" strokeWidth="1" />
                            </g>
                          ) : orbitStatus === 'idle' ? (
                            <g transform="translate(143, 48)">
                              <polygon points="7,2 12,12 7,10 2,12" fill="#64748b" stroke="#ffffff" strokeWidth="1" />
                              <circle cx="7" cy="12" r="3" fill="#eab308" className="animate-ping" />
                            </g>
                          ) : null}
                        </svg>

                        {/* Live readouts embedded */}
                        <div className="absolute top-2 left-2 text-3xs font-mono text-slate-400 space-y-1 bg-slate-905 p-2 rounded border border-slate-800">
                          <div>Position: X {(ship.x - 150).toFixed(0)}, Y {(ship.y - 150).toFixed(0)}</div>
                          <div>Velocity: {Math.sqrt(ship.vx*ship.vx + ship.vy*ship.vy).toFixed(1)} km/s</div>
                          <div>Distance: {Math.sqrt((ship.x-150)*(ship.x-150) + (ship.y-150)*(ship.y-150)).toFixed(0)} px</div>
                        </div>

                        {/* Circularization countdown dial */}
                        {orbitStatus === 'running' && orbitTimeInBand > 0 && (
                          <div className="absolute right-2 top-2 bg-emerald-950/90 border border-emerald-500 text-emerald-300 font-mono text-2xs px-2.5 py-1.5 rounded animate-pulse">
                            Establishing Orbit: <span className="font-bold">{((orbitTimeInBand / 3.0) * 100).toFixed(0)}%</span>
                          </div>
                        )}
                      </div>

                      {/* Flight controls panel */}
                      <div className="space-y-4 w-full max-w-xs text-white">
                        <div className="space-y-3 bg-slate-900 p-4 rounded-lg border border-slate-800">
                          
                          {/* Celestial gravity preset selectors */}
                          <div className="space-y-1">
                            <label className="text-3xs uppercase text-slate-400 font-bold">Target Planet Mass</label>
                            <div className="grid grid-cols-3 gap-1">
                              {['moon', 'earth', 'jupiter'].map((pName) => (
                                <button
                                  key={pName}
                                  type="button"
                                  disabled={orbitStatus === 'running'}
                                  onClick={() => setOrbitPlanet(pName as any)}
                                  className={`text-3xs py-1 px-1.5 font-bold uppercase rounded border cursor-pointer transition-all ${
                                    orbitPlanet === pName 
                                      ? 'bg-blue-600 border-blue-500 text-white' 
                                      : 'border-slate-800 text-slate-400 hover:border-slate-700 bg-slate-950'
                                  }`}
                                >
                                  {pName}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Velocity thrust slider */}
                          <div className="space-y-1 pt-1">
                            <div className="flex justify-between items-center text-3xs">
                              <span className="uppercase text-slate-400 font-bold">Initial Speed</span>
                              <span className="font-mono text-blue-400 font-bold">{orbitSpeed.toFixed(1)} km/s</span>
                            </div>
                            <input 
                              type="range"
                              min="2.0"
                              max="9.0"
                              step="0.1"
                              disabled={orbitStatus === 'running'}
                              value={orbitSpeed}
                              onChange={(e) => setOrbitSpeed(parseFloat(e.target.value))}
                              className="w-full h-1 bg-slate-800 rounded-sm appearance-none cursor-pointer accent-blue-500"
                            />
                          </div>

                          {/* Angle launch slider */}
                          <div className="space-y-1 pt-1">
                            <div className="flex justify-between items-center text-3xs">
                              <span className="uppercase text-slate-400 font-bold">Thrust Yaw Angle</span>
                              <span className="font-mono text-blue-400 font-bold">{orbitAngle}°</span>
                            </div>
                            <input 
                              type="range"
                              min="-35"
                              max="35"
                              step="1"
                              disabled={orbitStatus === 'running'}
                              value={orbitAngle}
                              onChange={(e) => setOrbitAngle(parseInt(e.target.value))}
                              className="w-full h-1 bg-slate-800 rounded-sm appearance-none cursor-pointer accent-blue-500"
                            />
                          </div>

                        </div>

                        {/* Launch Trigger Button stack */}
                        <div className="space-y-2">
                          {orbitStatus === 'running' ? (
                            <button
                              type="button"
                              onClick={() => setOrbitStatus('idle')}
                              className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-2.5 px-4 rounded-lg text-xs cursor-pointer flex items-center justify-center gap-1.5 transition-colors"
                            >
                              Emergency Abort Systems
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={handleLaunchOrbit}
                              className="w-full bg-[#3B82F6] hover:bg-blue-600 text-white font-extrabold py-2.5 px-4 rounded-lg text-xs cursor-pointer flex items-center justify-center gap-1.5 transition-colors shadow-md animate-pulse"
                            >
                              <Terminal className="h-4 w-4" /> Fire Physics Launch Vector
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Completion/Claim logic */}
                    <div className="flex justify-between items-center bg-indigo-50/40 p-4 border border-indigo-150 rounded-xl">
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold text-slate-800">Target Envelope Condition</div>
                        <p className="text-2xs text-slate-500">Hold green orbit target band (radius 68px - 96px) for 3.0 full seconds.</p>
                      </div>
                      <div>
                        {activeStudent.completedChallenges?.includes('gravity_orbit_stable') ? (
                          <div className="py-2 px-5 bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-extrabold rounded-lg flex items-center gap-1.5 shadow-sm font-bold">
                            <Check className="h-4 w-4" /> Gravity Challenge Claimed!
                          </div>
                        ) : orbitStatus === 'stable' ? (
                          <button
                            type="button"
                            onClick={() => onCompleteChallenge('gravity_orbit_stable', 200, 'Science Experiment: Planetary Gravity Flight Game')}
                            className="py-2.5 px-6 font-extrabold cursor-pointer text-xs rounded-lg text-white bg-[#10B981] hover:bg-emerald-600 transition-all flex items-center gap-1 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                          >
                            Claim Orbit Bonus +200 XP!
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setOrbitStatus('idle');
                              setOrbitTrail([]);
                              setOrbitTimeInBand(0);
                              setOrbitLogs(['Simulation recalibrated. System standing by.']);
                            }}
                            className="py-2.5 px-5 font-bold cursor-pointer text-xs rounded-lg border border-slate-200 text-slate-600 bg-white hover:bg-slate-50 transition-all flex items-center gap-1"
                          >
                            <RotateCcw className="h-3.5 w-3.5" /> Recalibrate Flight Path
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Flight Telemetry Logs */}
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 shadow-inner flex flex-col h-full space-y-4">
                    <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">Telemetry Feed Logs</h4>
                      <div className="flex items-center gap-1">
                        <span className={`h-2 w-2 rounded-full ${orbitStatus === 'running' ? 'bg-amber-400 animate-ping' : 'bg-slate-600'}`} />
                        <span className="text-4xs font-mono text-slate-500 uppercase font-bold">{orbitStatus}</span>
                      </div>
                    </div>
                    <div className="flex-1 overflow-y-auto max-h-80 font-mono text-3xs text-sky-450 space-y-2 pr-1" id="flight_telemetry_history">
                      {orbitLogs.map((logMsg, idx) => (
                        <div key={idx} className="p-2 bg-slate-900 border border-slate-800 rounded text-sky-300 leading-relaxed font-mono">
                          {logMsg}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}
        </>
      ) : (
        /* Slide and quiz Active panel layout */
        <div className="bg-white border border-slate-150 rounded-xl p-6 shadow-sm max-w-3xl mx-auto space-y-6" id="student_active_lesson_screen">
          
          <div className="flex justify-between items-center border-b border-slate-150 pb-4">
            <div>
              <span className={`text-2xs font-bold px-2 py-0.5 border rounded-md ${getSubjectColor(selectedLesson.subject)}`}>
                {selectedLesson.subject}
              </span>
              <h3 className="text-base font-extrabold text-slate-800 mt-1">{selectedLesson.title}</h3>
            </div>
            
            <button
              onClick={handleCloseLessonOrQuiz}
              type="button"
              className="text-slate-400 hover:text-slate-600 text-xs font-semibold px-2.5 py-1 rounded-lg border border-slate-150 cursor-pointer"
            >
              Close
            </button>
          </div>

          {!activeQuiz ? (
            /* Reading Slides Mode */
            <div className="space-y-6" id="reading_slides_subsection">
              
              <div className="bg-slate-50/50 border border-slate-150 p-6 rounded-xl min-h-48 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-xs text-blue-600 font-bold">
                    <BookOpen className="h-4 w-4" />
                    <span>Slide {currentSlideIndex + 1} of {selectedLesson.slides.length}</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed font-medium">
                    {selectedLesson.slides[currentSlideIndex]}
                  </p>
                </div>

                <div className="text-right text-3xs font-semibold text-blue-500 mt-4 uppercase tracking-wider">
                  Finish all slides to unlock the Quiz challenge!
                </div>
              </div>

              {/* Pagination controls */}
              <div className="flex justify-between items-center">
                <button
                  id="slide_prev_btn"
                  onClick={handlePrevSlide}
                  disabled={currentSlideIndex === 0}
                  className={`px-4 py-2 border rounded-lg font-bold text-xs flex items-center gap-1 cursor-pointer ${
                    currentSlideIndex === 0 ? 'text-slate-300 border-slate-50 cursor-not-allowed' : 'text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back
                </button>

                {/* Progress dot indicators */}
                <div className="flex space-x-1.5">
                  {selectedLesson.slides.map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`h-2 rounded-full transition-all ${
                        idx === currentSlideIndex ? 'w-4 bg-blue-600' : 'w-2 bg-slate-200'
                      }`}
                    />
                  ))}
                </div>

                <button
                  id="slide_next_btn"
                  onClick={handleNextSlide}
                  className="bg-[#3B82F6] hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-bold text-xs flex items-center gap-1 cursor-pointer shadow-sm hover:shadow"
                >
                  {currentSlideIndex === selectedLesson.slides.length - 1 ? 'Start Quiz Challenge' : 'Next'}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

            </div>
          ) : (
            /* Active Quiz Trivia Mode */
            <div className="space-y-6" id="active_quiz_subsection">
              
              {!quizFinished ? (
                <div className="space-y-5">
                  
                  {/* Progress Header */}
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-150">
                    <span className="text-xs text-slate-500 font-medium">
                      Question {currentQuestionIndex + 1} of {activeQuiz.questions.length}
                    </span>
                    <span className="text-2xs font-mono font-bold text-blue-600">
                      Score: {quizScore}/{currentQuestionIndex + (isAnswered ? 1 : 0)} Correct
                    </span>
                  </div>

                  {/* Question Title */}
                  <h4 className="text-sm font-bold text-slate-800 leading-snug">
                    {activeQuiz.questions[currentQuestionIndex].question}
                  </h4>

                  {/* Options List */}
                  <div className="space-y-2.5">
                    {activeQuiz.questions[currentQuestionIndex].options.map((opt, oIdx) => {
                      const isSelected = selectedOption === oIdx;
                      const currentQuestion = activeQuiz.questions[currentQuestionIndex];
                      const isCorrectAnswer = oIdx === currentQuestion.correctAnswerIndex;
                      
                      let optionBg = 'bg-white hover:bg-slate-50/50 border-slate-200';
                      let labelBadge = 'bg-slate-100 text-slate-600';
                      
                      if (isAnswered) {
                        if (isSelected) {
                          if (isCorrectAnswer) {
                            optionBg = 'bg-emerald-50 border-emerald-300 text-emerald-900';
                            labelBadge = 'bg-emerald-500 text-white';
                          } else {
                            optionBg = 'bg-red-50 border-red-300 text-red-900';
                            labelBadge = 'bg-red-500 text-white';
                          }
                        } else if (isCorrectAnswer) {
                          optionBg = 'bg-emerald-50/60 border-emerald-250 text-emerald-900';
                          labelBadge = 'bg-emerald-500 text-white';
                        } else {
                          optionBg = 'bg-slate-50/30 border-slate-100 text-slate-400 opacity-60';
                        }
                      } else if (isSelected) {
                        optionBg = 'bg-blue-55 border-blue-300 text-blue-950';
                        labelBadge = 'bg-blue-600 text-white';
                      }

                      return (
                        <button
                          key={oIdx}
                          id={`quiz_option_btn_${oIdx}`}
                          type="button"
                          onClick={() => handleSelectOption(oIdx)}
                          className={`w-full text-left p-3.5 border rounded-lg flex items-center space-x-3 transition-colors ${optionBg} cursor-pointer`}
                        >
                          <span className={`w-6 h-6 rounded text-xs font-bold font-mono flex items-center justify-center shrink-0 ${labelBadge}`}>
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span className="text-xs font-semibold">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Submission and Explanatory footer */}
                  {isAnswered && (
                    <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-lg text-xs flex gap-2.5 items-start">
                      <AlertCircle className="h-4.5 w-4.5 text-[#3B82F6] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-blue-900 mb-0.5">Explanation</p>
                        <p className="text-blue-850 leading-normal">
                          {activeQuiz.questions[currentQuestionIndex].explanation}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Quiz action button */}
                  <div className="flex justify-end pt-2">
                    {!isAnswered ? (
                      <button
                        id="quiz_submit_ans_btn"
                        type="button"
                        onClick={handleSubmitAnswer}
                        disabled={selectedOption === null}
                        className={`px-6 py-2.5 rounded-lg font-bold text-xs shadow-sm cursor-pointer ${
                          selectedOption === null 
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                            : 'bg-[#3B82F6] hover:bg-blue-600 text-white'
                        }`}
                      >
                        Submit Answer
                      </button>
                    ) : (
                      <button
                        id="quiz_next_quest_btn"
                        type="button"
                        onClick={handleNextQuestion}
                        className="bg-[#3B82F6] hover:bg-blue-600 text-white px-6 py-2.5 rounded-lg font-bold text-xs shadow-sm cursor-pointer"
                      >
                        {currentQuestionIndex === activeQuiz.questions.length - 1 ? 'Finish Challenge' : 'Next Question'}
                        <ChevronRight className="h-4 w-4 ml-1 inline-block" />
                      </button>
                    )}
                  </div>

                </div>
              ) : (
                /* Completed Screen */
                <div className="text-center py-6 space-y-5" id="quiz_completed_summary">
                  <div className="inline-flex h-16 w-16 rounded-full bg-emerald-50 items-center justify-center text-emerald-500 border border-emerald-100">
                    <Smile className="h-10 w-10" />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-base font-extrabold text-slate-800">Quiz Completed!</h4>
                    <p className="text-xs text-slate-500">You completed the {activeQuiz.title}</p>
                  </div>

                  {/* Performance stats layout */}
                  <div className="bg-slate-50 p-4 border border-slate-150 rounded-lg inline-grid grid-cols-2 gap-8 text-center min-w-[280px]">
                    <div>
                      <span className="text-3xs uppercase tracking-wider text-slate-400 font-bold block">Final Score</span>
                      <span className="text-xl font-extrabold text-[#3B82F6] block font-mono">
                        {Math.round((quizScore / activeQuiz.questions.length) * 100)}%
                      </span>
                    </div>
                    <div>
                      <span className="text-3xs uppercase tracking-wider text-slate-400 font-bold block">XP Level-up Reward</span>
                      <span className="text-xl font-extrabold text-[#3B82F6] block font-mono flex items-center justify-center gap-0.5 text-amber-500">
                        {xpEarnedInQuiz} <span className="text-2xs font-sans text-slate-500">XP</span>
                      </span>
                    </div>
                  </div>

                  {isOffline && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 max-w-sm mx-auto text-3xs text-amber-800 leading-normal">
                      📡 <strong>Offline mode active:</strong> Your points of <strong>+{xpEarnedInQuiz} XP</strong> have been queued. Toggle online back again to sync your gradebook automatically!
                    </div>
                  )}

                  <div className="flex justify-center gap-3 pt-4">
                    <button
                      id="quiz_exit_btn"
                      onClick={() => {
                        setSelectedLesson(null);
                        setActiveQuiz(null);
                        setQuizFinished(false);
                      }}
                      className="bg-[#3B82F6] hover:bg-blue-600 text-white rounded-lg text-xs font-bold px-6 py-2.5 shadow-sm cursor-pointer"
                    >
                      Return to Courses
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>
      )}

    </div>
  );
}
