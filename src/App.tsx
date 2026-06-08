import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, User, Users, CheckCircle2, 
  WifiOff, Database, Sparkles, LogOut, LayoutDashboard 
} from 'lucide-react';
import StudentPortal from './components/StudentPortal';
import TeacherDashboard from './components/TeacherDashboard';
import { ALL_LESSONS, ALL_QUIZZES, INITIAL_STUDENTS, INITIAL_BADGES, getGradeFromScore } from './data';
import { StudentProfile, Lesson, Quiz, SyncLog, LMSConfig, SubjectType, Badge } from './types';

export default function App() {
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [students, setStudents] = useState<StudentProfile[]>(() => {
    const saved = localStorage.getItem('school_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });
  const [activeStudentId, setActiveStudentId] = useState<string>(() => {
    const saved = localStorage.getItem('school_active_student_id');
    return saved || 'stud_alex';
  });
  const [isOffline, setIsOffline] = useState<boolean>(() => {
    const saved = localStorage.getItem('school_is_offline');
    return saved ? JSON.parse(saved) === true : false;
  });
  const [syncLogs, setSyncLogs] = useState<SyncLog[]>(() => {
    const saved = localStorage.getItem('school_sync_logs');
    return saved ? JSON.parse(saved) : [];
  });
  const [lmsConfig, setLmsConfig] = useState<LMSConfig>(() => {
    const saved = localStorage.getItem('school_lms_config');
    return saved ? JSON.parse(saved) : {
      platform: 'Moodle',
      connected: true,
      autoGradeSync: true,
      autoAttendanceSync: true,
      lastSyncTimestamp: new Date().toLocaleTimeString()
    };
  });

  // Level-up celebratory announcement tracker
  const [unlockedToast, setUnlockedToast] = useState<{ studentName: string; text: string; subtext: string } | null>(null);

  // Synchronize state changes to localStorage
  useEffect(() => {
    localStorage.setItem('school_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('school_active_student_id', activeStudentId);
  }, [activeStudentId]);

  useEffect(() => {
    localStorage.setItem('school_is_offline', JSON.stringify(isOffline));
  }, [isOffline]);

  useEffect(() => {
    localStorage.setItem('school_sync_logs', JSON.stringify(syncLogs));
  }, [syncLogs]);

  useEffect(() => {
    localStorage.setItem('school_lms_config', JSON.stringify(lmsConfig));
  }, [lmsConfig]);

  // Handle network transition toggle
  const handleToggleOffline = () => {
    const nextVal = !isOffline;
    setIsOffline(nextVal);

    // If switching back online, trigger auto synchronize if credentials exist
    if (!nextVal && syncLogs.some(log => log.pending)) {
      handleCompleteSync();
    }
  };

  // Synchronize queued offline items back with mock server
  const handleCompleteSync = () => {
    if (isOffline) return;
    
    // Simulate background process syncing entries
    setSyncLogs(prev => prev.map(log => ({ ...log, pending: false })));
    
    // Auto sync message
    const syncCount = syncLogs.filter(l => l.pending).length;
    if (syncCount > 0) {
      setUnlockedToast({
        studentName: 'Roster Synchronization',
        text: `Transmitted ${syncCount} activity logs safely!`,
        subtext: `Uploaded scores to ${lmsConfig.platform} gradebook channels.`
      });
      setTimeout(() => setUnlockedToast(null), 4000);
    }
  };

  const handleTriggerSync = () => {
    handleCompleteSync();
  };

  // Handle completed quiz scoring, gamified points, streaks, badges
  const handleCompleteQuiz = (
    quizId: string, 
    scorePercentage: number, 
    xpReward: number, 
    pointsReward: number
  ) => {
    // Find active quiz
    const quiz = ALL_QUIZZES.find(q => q.id === quizId);
    if (!quiz) return;

    const timestamp = new Date().toLocaleDateString();

    // Create a new background transaction log
    const newLog: SyncLog = {
      id: 'log_' + Date.now(),
      action: 'quiz_completed',
      details: `Completed ${quiz.title} quiz: Score ${scorePercentage}%`,
      timestamp: new Date().toLocaleTimeString(),
      pending: isOffline,
      pointsEarned: xpReward,
      subject: quiz.subject
    };

    setSyncLogs(prev => [newLog, ...prev]);

    // Update active student scores, levels, streaks, and check badges
    setStudents(prevStudents => {
      return prevStudents.map(st => {
        if (st.id === activeStudentId) {
          // Increment points & XP
          let updatedPoints = st.points + pointsReward + xpReward;
          let updatedXp = st.xp + xpReward;
          let updatedLevel = st.level;
          let updatedXpToNext = st.xpToNextLevel;

          // Leveling up formula
          while (updatedXp >= updatedXpToNext) {
            updatedXp -= updatedXpToNext;
            updatedLevel += 1;
            updatedXpToNext = Math.round(updatedXpToNext * 1.25);
            // Announce leveling
            setUnlockedToast({
              studentName: st.name,
              text: `🌟 LEVELED UP TO LEVEL ${updatedLevel}!`,
              subtext: `You have advanced to higher academic standing.`
            });
            setTimeout(() => setUnlockedToast(null), 4500);
          }

          // Save quiz score
          const updatedQuizzes = {
            ...st.completedQuizzes,
            [quizId]: scorePercentage
          };

          // Recalculate subject performance metrics
          const currentSubStats = st.subjectPerformance[quiz.subject];
          const newAvg = currentSubStats.averageScore > 0 
            ? Math.round((currentSubStats.averageScore + scorePercentage) / 2)
            : scorePercentage;
          
          const updatedSubStats = {
            ...currentSubStats,
            averageScore: newAvg,
            lessonsCompleted: currentSubStats.lessonsCompleted + 1,
            grade: getGradeFromScore(newAvg)
          };

          const updatedPerformance = {
            ...st.subjectPerformance,
            [quiz.subject]: updatedSubStats
          };

          // Increment daily study streak
          const updatedStreak = st.streak + 1;

          // Badge checking rules
          const curBadges = [...st.badges];

          // 1. Badge "First Steps" (First interactive slide complete)
          if (!curBadges.some(b => b.id === 'first_steps')) {
            const b = INITIAL_BADGES.find(x => x.id === 'first_steps');
            if (b) curBadges.push({ ...b, unlockedAt: timestamp });
          }

          // 2. Badge "maths_wizard" (Equation Master score 100%)
          if (quiz.subject === 'Maths' && scorePercentage === 100 && !curBadges.some(b => b.id === 'maths_wizard')) {
            const b = INITIAL_BADGES.find(x => x.id === 'maths_wizard');
            if (b) curBadges.push({ ...b, unlockedAt: timestamp });
          }

          // 3. Badge "science_titan" (Atom Smasher)
          if (quiz.subject === 'Science' && scorePercentage >= 80 && !curBadges.some(b => b.id === 'science_titan')) {
            const b = INITIAL_BADGES.find(x => x.id === 'science_titan');
            if (b) curBadges.push({ ...b, unlockedAt: timestamp });
          }

          // 4. Badge "english_expert" (Poetry Scholar)
          if (quiz.subject === 'English' && scorePercentage >= 80 && !curBadges.some(b => b.id === 'english_expert')) {
            const b = INITIAL_BADGES.find(x => x.id === 'english_expert');
            if (b) curBadges.push({ ...b, unlockedAt: timestamp });
          }

          // 5. Badge "ss_pioneer" (Time Traveler)
          if (quiz.subject === 'SS' && scorePercentage === 100 && !curBadges.some(b => b.id === 'ss_pioneer')) {
            const b = INITIAL_BADGES.find(x => x.id === 'ss_pioneer');
            if (b) curBadges.push({ ...b, unlockedAt: timestamp });
          }

          // 6. Badge "cs_guru" (Net Cadet)
          if (quiz.subject === 'Computer Science' && scorePercentage === 100 && !curBadges.some(b => b.id === 'cs_guru')) {
            const b = INITIAL_BADGES.find(x => x.id === 'cs_guru');
            if (b) curBadges.push({ ...b, unlockedAt: timestamp });
          }

          // 7. Badge "streak_3" (Consistency Star)
          if (updatedStreak >= 3 && !curBadges.some(b => b.id === 'streak_3')) {
            const b = INITIAL_BADGES.find(x => x.id === 'streak_3');
            if (b) curBadges.push({ ...b, unlockedAt: timestamp });
          }

          // 8. Badge "offline_champion" (Offline Explorer)
          if (isOffline && !curBadges.some(b => b.id === 'offline_champion')) {
            const b = INITIAL_BADGES.find(x => x.id === 'offline_champion');
            if (b) curBadges.push({ ...b, unlockedAt: timestamp });
          }

          return {
            ...st,
            points: updatedPoints,
            xp: updatedXp,
            level: updatedLevel,
            xpToNextLevel: updatedXpToNext,
            completedQuizzes: updatedQuizzes,
            subjectPerformance: updatedPerformance,
            streak: updatedStreak,
            badges: curBadges
          };
        }
        return st;
      });
    });
  };

  // Record slide activity for sync queueing
  const handleViewSlide = (subject: SubjectType) => {
    // Generate a simple sync log for slide interaction
    const newLog: SyncLog = {
      id: 'log_' + Date.now(),
      action: 'lesson_slide',
      details: `Studied lesson slides: ${subject}`,
      timestamp: new Date().toLocaleTimeString(),
      pending: isOffline,
      pointsEarned: 15,
      subject
    };
    setSyncLogs(prev => [newLog, ...prev]);

    // Give minor XP reward
    setStudents(prevStudents => {
      return prevStudents.map(st => {
        if (st.id === activeStudentId) {
          let updatedXp = st.xp + 15;
          let updatedLevel = st.level;
          let updatedXpToNext = st.xpToNextLevel;

          while (updatedXp >= updatedXpToNext) {
            updatedXp -= updatedXpToNext;
            updatedLevel += 1;
            updatedXpToNext = Math.round(updatedXpToNext * 1.25);
          }

          return {
            ...st,
            xp: updatedXp,
            level: updatedLevel,
            xpToNextLevel: updatedXpToNext
          };
        }
        return st;
      });
    });
  };

  // Complete Daily Challenge & claim bonus XP/points
  const handleCompleteChallenge = (challengeId: string, xpReward: number, challengeTitle: string) => {
    const timestamp = new Date().toLocaleDateString();
    
    // Create sync log
    const newLog: SyncLog = {
      id: 'log_' + Date.now(),
      action: 'streak_increment',
      details: `Completed Daily Challenge: ${challengeTitle}`,
      timestamp: new Date().toLocaleTimeString(),
      pending: isOffline,
      pointsEarned: xpReward
    };
    setSyncLogs(prev => [newLog, ...prev]);

    setStudents(prevStudents => {
      return prevStudents.map(st => {
        if (st.id === activeStudentId) {
          const completedChallenges = st.completedChallenges || [];
          if (completedChallenges.includes(challengeId)) return st;

          let updatedPoints = st.points + xpReward;
          let updatedXp = st.xp + xpReward;
          let updatedLevel = st.level;
          let updatedXpToNext = st.xpToNextLevel;

          while (updatedXp >= updatedXpToNext) {
            updatedXp -= updatedXpToNext;
            updatedLevel += 1;
            updatedXpToNext = Math.round(updatedXpToNext * 1.25);
            setUnlockedToast({
              studentName: st.name,
              text: `🌟 LEVELED UP TO LEVEL ${updatedLevel}!`,
              subtext: `You have advanced to higher academic standing.`
            });
            setTimeout(() => setUnlockedToast(null), 4500);
          }

          setUnlockedToast({
            studentName: 'CHALLENGE SUCCESS',
            text: `🎯 Completed: ${challengeTitle}!`,
            subtext: `Gained +${xpReward} XP & Reward Points!`
          });
          setTimeout(() => setUnlockedToast(null), 4000);

          return {
            ...st,
            points: updatedPoints,
            xp: updatedXp,
            level: updatedLevel,
            xpToNextLevel: updatedXpToNext,
            completedChallenges: [...completedChallenges, challengeId]
          };
        }
        return st;
      });
    });
  };

  const activeStudent = students.find(s => s.id === activeStudentId) || students[0];

  return (
    <div className="min-h-screen bg-slate-50/40 text-slate-900 font-sans antialiased pb-12" id="app_frame">
      
      {/* Universal Head Header with Geometric Balance Dark Block style */}
      <header className="bg-[#111827] text-white py-4 px-6 md:px-12 sticky top-0 z-30 shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4" id="universal_app_navbar">
        
        {/* Institutional Branding */}
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-lg bg-[#3B82F6] text-white flex items-center justify-center font-bold shadow-lg">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-wider leading-none">LUMINA ED</h1>
            <span className="text-3xs uppercase tracking-widest text-[#3B82F6] font-bold">Geometric Learning Portal</span>
          </div>
        </div>

        {/* Global Control Switches */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Quick Roster Switching Dropdown for Testing Student Views */}
          {role === 'student' && (
            <div className="flex items-center space-x-2 bg-gray-800 px-3 py-1.5 rounded-xl border border-gray-700">
              <span className="text-3xs text-gray-400 font-bold uppercase shrink-0">Student:</span>
              <select 
                id="global_student_profile_switcher"
                value={activeStudentId} 
                onChange={(e) => setActiveStudentId(e.target.value)}
                className="text-xs bg-transparent border-0 font-bold text-gray-100 outline-none pr-1 focus:ring-0 cursor-pointer"
              >
                {students.map(st => (
                  <option key={st.id} value={st.id} className="bg-gray-900 text-white">{st.name}</option>
                ))}
              </select>
            </div>
          )}

          {/* Unified Role Portal Toggle switches in Dark Geometric theme style */}
          <div className="flex bg-gray-800 p-1 rounded-xl border border-gray-700" id="main_role_toggler">
            <button
              id="switch_to_student_portal_btn"
              onClick={() => setRole('student')}
              className={`flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-lg transition-all cursor-pointer ${
                role === 'student' 
                  ? 'bg-[#3B82F6] text-white shadow' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <User className="h-4 w-4" />
              Student Portal
            </button>
            <button
              id="switch_to_teacher_portal_btn"
              onClick={() => setRole('teacher')}
              className={`flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-lg transition-all cursor-pointer ${
                role === 'teacher' 
                  ? 'bg-[#3B82F6] text-white shadow' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Users className="h-4 w-4" />
              Teacher Portal
            </button>
          </div>

        </div>

      </header>

      {/* Primary Workspace Sheet */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
        
        {role === 'student' ? (
          <StudentPortal
            activeStudent={activeStudent}
            lessons={ALL_LESSONS}
            quizzes={ALL_QUIZZES}
            syncLogs={syncLogs}
            isOffline={isOffline}
            onToggleOffline={handleToggleOffline}
            onCompleteQuiz={handleCompleteQuiz}
            onTriggerSync={handleTriggerSync}
            onViewSlide={handleViewSlide}
            onCompleteChallenge={handleCompleteChallenge}
          />
        ) : (
          <TeacherDashboard
            students={students}
            lmsConfig={lmsConfig}
            onUpdateStudents={setStudents}
            onUpdateLmsConfig={setLmsConfig}
          />
        )}

      </main>

      {/* Global Bottom Toast Notification of Rewards achieved */}
      {unlockedToast && (
        <div 
          className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white p-5 rounded-2xl shadow-2xl flex items-start space-x-3 animate-bounce border border-slate-800 max-w-sm"
          id="global_gamified_badge_toast"
        >
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-400 to-orange-500 text-white flex items-center justify-center shrink-0">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <span className="text-3xs uppercase tracking-widest text-amber-400 font-bold block">{unlockedToast.studentName}</span>
            <p className="text-xs font-bold leading-normal block">{unlockedToast.text}</p>
            <p className="text-3xs text-slate-400 mt-0.5">{unlockedToast.subtext}</p>
          </div>
        </div>
      )}

    </div>
  );
}
