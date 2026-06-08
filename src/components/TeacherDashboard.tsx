import React, { useState } from 'react';
import { 
  TrendingUp, Users, AlertTriangle, FileText, Download, 
  Settings, CheckCircle, Database, Calendar, Mail, 
  ChevronRight, RefreshCw, PlusCircle, Check, X, Sliders, Edit2
} from 'lucide-react';
import { StudentProfile, SubjectType, LMSConfig, SubjectStats } from '../types';
import { GRADE_THRESHOLDS, getGradeFromScore } from '../data';

interface TeacherDashboardProps {
  students: StudentProfile[];
  lmsConfig: LMSConfig;
  onUpdateStudents: (updated: StudentProfile[]) => void;
  onUpdateLmsConfig: (updated: LMSConfig) => void;
}

export default function TeacherDashboard({
  students,
  lmsConfig,
  onUpdateStudents,
  onUpdateLmsConfig
}: TeacherDashboardProps) {
  const [selectedSubject, setSelectedSubject] = useState<SubjectType | 'All'>('All');
  const [selectedLms, setSelectedLms] = useState<LMSConfig['platform']>(lmsConfig.platform);
  const [isLmsSyncing, setIsLmsSyncing] = useState(false);
  const [syncHistory, setSyncHistory] = useState<string[]>([
    ' Lms sync initialized successfully with Moodle servers.',
    ' Automatic night syncing executed. 5 students updated.'
  ]);

  // Attendance simulation state
  const [attendanceDate, setAttendanceDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, 'present' | 'absent' | 'excused'>>({
    'stud_alex': 'present',
    'stud_jamia': 'present',
    'stud_marcus': 'present',
    'stud_elena': 'present',
    'stud_devon': 'absent'
  });

  // Score override editing modal-like simulation
  const [editingCell, setEditingCell] = useState<{ studentId: string; subject: SubjectType } | null>(null);
  const [editingValue, setEditingValue] = useState<number>(0);

  // Intervention email simulator state
  const [interventionLog, setInterventionLog] = useState<{ studentName: string; subject: string; sent: boolean } | null>(null);

  // Calculate subject indexes
  const subjects: SubjectType[] = ['Maths', 'Science', 'English', 'SS', 'Computer Science'];

  // Calculate high-fidelity class performance stats
  const getSubjectAverage = (sub: SubjectType) => {
    let sum = 0;
    let count = 0;
    students.forEach(st => {
      const stats = st.subjectPerformance[sub];
      if (stats && stats.averageScore > 0) {
        sum += stats.averageScore;
        count++;
      }
    });
    return count > 0 ? Math.round(sum / count) : 0;
  };

  // Find struggling students (<60% on finished lessons)
  const getStrugglingStudents = () => {
    const list: { student: StudentProfile; subject: SubjectType; score: number }[] = [];
    students.forEach(st => {
      subjects.forEach(sub => {
        const stats = st.subjectPerformance[sub];
        if (stats && stats.averageScore > 0 && stats.averageScore < 60) {
          list.push({ student: st, subject: sub, score: stats.averageScore });
        }
      });
    });
    return list;
  };

  const strugglingList = getStrugglingStudents();

  // Export reports to CSV
  const handleExportCSV = () => {
    let headers = 'Student ID,Student Name,Email,Streak Length,Science Score,Maths Score,English Score,SS Score,Computer Science Score,Total XP Points\n';
    let rows = students.map(st => {
      return `${st.id},"${st.name}",${st.email},${st.streak},${
        st.subjectPerformance['Science'].averageScore || 'N/A'
      },${
        st.subjectPerformance['Maths'].averageScore || 'N/A'
      },${
        st.subjectPerformance['English'].averageScore || 'N/A'
      },${
        st.subjectPerformance['SS'].averageScore || 'N/A'
      },${
        st.subjectPerformance['Computer Science'].averageScore || 'N/A'
      },${st.points}`;
    }).join('\n');

    const combinedStr = headers + rows;
    const blob = new Blob([combinedStr], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Hillside_AcademicReview_Report_${selectedSubject}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export raw text Printable Summary report
  const handlePrintReport = () => {
    window.print();
  };

  // LMS Connection Setup trigger
  const handleToggleLmsConnection = () => {
    const updated = {
      ...lmsConfig,
      connected: !lmsConfig.connected,
      platform: selectedLms,
      lastSyncTimestamp: new Date().toLocaleTimeString()
    };
    onUpdateLmsConfig(updated);
    
    const newHistory = [
      ` LMS status transitioned: ${updated.connected ? 'CONNECTED TO ' + updated.platform.toUpperCase() : 'DISCONNECTED'}`,
      ...syncHistory
    ];
    setSyncHistory(newHistory);
  };

  // Manual Trigger Force LMS Grade Push
  const handleTriggerLmsSync = () => {
    if (!lmsConfig.connected) return;
    setIsLmsSyncing(true);
    setTimeout(() => {
      const updated = {
        ...lmsConfig,
        lastSyncTimestamp: new Date().toLocaleTimeString()
      };
      onUpdateLmsConfig(updated);
      
      const newHistory = [
        ` Automated class grade transmission completed with ${lmsConfig.platform}. (Status 200 OK — 5 out of 5 rosters authenticated)`,
        ` Centralized attendance logs synced for ${attendanceDate}.`,
        ...syncHistory
      ];
      setSyncHistory(newHistory);
      setIsLmsSyncing(false);
    }, 1500);
  };

  // Toggle single attendance log
  const handleToggleAttendance = (studId: string) => {
    const current = attendanceRecords[studId];
    let next: 'present' | 'absent' | 'excused' = 'present';
    if (current === 'present') next = 'absent';
    else if (current === 'absent') next = 'excused';
    else next = 'present';

    setAttendanceRecords({
      ...attendanceRecords,
      [studId]: next
    });

    const newHistory = [
      ` Modified local attendance for ${students.find(s => s.id === studId)?.name}: marked as ${next.toUpperCase()}`,
      ...syncHistory
    ];
    setSyncHistory(newHistory);
  };

  // Edit custom grade overrides
  const handleStartEditingCell = (stId: string, sub: SubjectType, currScore: number) => {
    setEditingCell({ studentId: stId, subject: sub });
    setEditingValue(currScore);
  };

  const handleSaveCellOverride = () => {
    if (!editingCell) return;
    const { studentId, subject } = editingCell;

    const updatedStudents = students.map(st => {
      if (st.id === studentId) {
        const stats = st.subjectPerformance[subject];
        const newStats: SubjectStats = {
          ...stats,
          averageScore: Number(editingValue),
          lessonsCompleted: Number(editingValue) > 0 ? 1 : 0,
          grade: getGradeFromScore(Number(editingValue))
        };

        const updatedPerformance = {
          ...st.subjectPerformance,
          [subject]: newStats
        };

        return {
          ...st,
          subjectPerformance: updatedPerformance
        };
      }
      return st;
    });

    onUpdateStudents(updatedStudents);
    setEditingCell(null);

    const newHistory = [
      ` Override grade applied manually. Adjusted ${students.find(s => s.id === studentId)?.name} in ${subject} to ${editingValue}%.`,
      ...syncHistory
    ];
    setSyncHistory(newHistory);
  };

  const handleSendIntervention = (stName: string, sub: string) => {
    setInterventionLog({ studentName: stName, subject: sub, sent: true });
    setTimeout(() => {
      setInterventionLog(null);
    }, 3000);
  };

  // Master class averages
  const classAvgTotal = Math.round(subjects.reduce((sum, s) => sum + getSubjectAverage(s), 0) / subjects.length);

  return (
    <div className="space-y-6" id="teacher_hub_container">
      
      {/* Overview Analytics Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4" id="teacher_analytics_grid">
        
        {/* Class GPA equivalent indicator */}
        <div className="bg-white border border-slate-150 p-4 rounded-xl flex items-center space-x-4 shadow-sm">
          <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium tracking-tight block">CLASS GPA AVERAGE</span>
            <span className="text-2xl font-bold font-mono text-slate-800">{classAvgTotal}%</span>
            <span className="text-3xs text-emerald-605 font-medium block">Avg Grade: {getGradeFromScore(classAvgTotal)}</span>
          </div>
        </div>

        {/* Dynamic Class Size */}
        <div className="bg-white border border-slate-150 p-4 rounded-xl flex items-center space-x-4 shadow-sm">
          <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium tracking-tight block">ACTIVE ROSTERS</span>
            <span className="text-2xl font-bold text-slate-800 font-mono">05 <span className="text-xs text-slate-400 font-sans">Students</span></span>
            <span className="text-3xs text-slate-405 font-medium block">100% completion logging</span>
          </div>
        </div>

        {/* Real-time concept struggle flags counter */}
        <div className="bg-white border border-slate-150 p-4 rounded-xl flex items-center space-x-4 shadow-sm">
          <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${strugglingList.length > 0 ? 'bg-amber-50 text-amber-500 animate-pulse' : 'bg-slate-50 text-slate-400'}`}>
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium tracking-tight block">STRUGGLE ALERTS</span>
            <span className="text-2xl font-bold text-slate-800 font-mono">{strugglingList.length}</span>
            <span className="text-3xs text-red-500 font-medium block">Requires personalized intervention</span>
          </div>
        </div>

        {/* LMS Push Configuration status */}
        <div className="bg-white border border-slate-150 p-4 rounded-xl flex items-center space-x-4 shadow-sm">
          <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${lmsConfig.connected ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
            <Database className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <span className="text-xs text-slate-400 font-medium tracking-tight block">LMS DATABASE SYNC</span>
            <span className="text-sm font-extrabold text-slate-800 uppercase block leading-tight">
              {lmsConfig.connected ? lmsConfig.platform : 'DISCONNECTED'}
            </span>
            <span className="text-3xs text-slate-400 font-mono block">
              {lmsConfig.connected ? `Last: ${lmsConfig.lastSyncTimestamp}` : 'Automatic grade syncing off'}
            </span>
          </div>
        </div>

      </div>

      {/* Main Grid: Left column analytics & grading, Right column LMS integration config */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Course performance + Gradebook Grade sheet */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Custom SVG Class performance visual bar graphs */}
          <div className="bg-white border border-slate-150 p-6 rounded-xl shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-base font-bold text-slate-800">Dynamic Subject-Specific analytics</h3>
                <p className="text-xs text-slate-500">Real-time cohort performance indicator per lesson module</p>
              </div>
              <span className="text-2xs text-blue-600 font-bold bg-blue-50 px-2.5 py-1 rounded uppercase">Tracking Enabled</span>
            </div>

            {/* Simulated Custom Responsive SVG/HTML Bar Diagram for subject outcomes */}
            <div className="space-y-3 pt-2">
              {subjects.map(sub => {
                const subAvg = getSubjectAverage(sub);
                return (
                  <div key={sub} className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex justify-between items-center font-semibold">
                      <span>{sub} Breakdown</span>
                      <span className="font-mono text-slate-800">{subAvg > 0 ? `${subAvg}%` : '0%'}</span>
                    </div>

                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden relative flex items-center">
                      <div 
                        className={`h-full rounded-full transition-all duration-700 ${
                          subAvg >= 90 ? 'bg-gradient-to-r from-emerald-500 to-teal-500' :
                          subAvg >= 70 ? 'bg-gradient-to-r from-indigo-500 to-blue-500' :
                          subAvg > 0 ? 'bg-gradient-to-r from-amber-500 to-red-500' : 'bg-slate-200'
                        }`}
                        style={{ width: `${subAvg || 0}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Core School Grading Sheet Gradebook Matrix */}
          <div className="bg-white border border-slate-150 p-6 rounded-xl shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-150 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-800">Unified Student Gradebook Matrix</h3>
                <p className="text-xs text-slate-500">Manage, edit, or override student scholastic values</p>
              </div>
              
              {/* Export Controls */}
              <div className="flex gap-2 shrink-0">
                <button
                  id="teacher_export_csv_btn"
                  onClick={handleExportCSV}
                  className="bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 px-3 py-2 rounded-lg text-3xs font-bold border border-slate-200 cursor-pointer flex items-center gap-1 shadow-sm"
                >
                  <Download className="h-3.5 w-3.5" /> Export CSV
                </button>
                <button
                  id="teacher_print_report_btn"
                  onClick={handlePrintReport}
                  className="bg-[#3B82F6] hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-3xs font-bold cursor-pointer flex items-center gap-1 shadow-sm transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" /> System PDF Print
                </button>
              </div>
            </div>

            {/* Scrollable table container */}
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-bold bg-slate-50/50">
                    <th className="py-2.5 px-3">Student Name</th>
                    <th className="py-2.5 px-2">Maths</th>
                    <th className="py-2.5 px-2">Science</th>
                    <th className="py-2.5 px-2">English</th>
                    <th className="py-2.5 px-2">SS</th>
                    <th className="py-2.5 px-2">Comp Sci</th>
                    <th className="py-2.5 px-2 text-center">Total XP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {students.map((st) => (
                    <tr key={st.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-2.5 px-3 flex items-center space-x-2">
                        <img src={st.avatar} alt={st.name} className="h-6 w-6 rounded-full object-cover" />
                        <div>
                          <p className="font-bold text-slate-800 leading-tight">{st.name}</p>
                          <span className="text-3xs text-slate-400 font-mono block">{st.email}</span>
                        </div>
                      </td>

                      {subjects.map((sub) => {
                        const score = st.subjectPerformance[sub].averageScore;
                        const isStruggling = score > 0 && score < 60;
                        const isEditing = editingCell?.studentId === st.id && editingCell?.subject === sub;

                        return (
                          <td key={sub} className="py-2.5 px-2">
                            {isEditing ? (
                              <div className="flex items-center space-x-1">
                                <input
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={editingValue}
                                  onChange={(e) => setEditingValue(Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}
                                  className="w-12 p-1 border border-blue-400 rounded text-xs px-1.5 focus:outline-none"
                                />
                                <button onClick={handleSaveCellOverride} className="p-1 text-emerald-600 hover:text-emerald-800">
                                  <Check className="h-3 w-3" />
                                </button>
                                <button onClick={() => setEditingCell(null)} className="p-1 text-red-500 hover:text-red-700">
                                  <X className="h-3 w-3" />
                                </button>
                              </div>
                            ) : (
                              <div className="group flex items-center space-x-1.5">
                                <span className={`px-2 py-0.5 rounded font-bold font-mono inline-block ${
                                  score >= 90 ? 'bg-emerald-50 text-emerald-700' :
                                  score >= 70 ? 'bg-blue-50 text-blue-700' :
                                  score > 0 ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-400'
                                }`}>
                                  {score > 0 ? `${score}%` : 'N/A'}
                                </span>
                                
                                {isStruggling && (
                                  <span className="text-red-500 animate-pulse font-bold text-2xs" title="Strugling score block">⚠️</span>
                                )}

                                <button
                                  onClick={() => handleStartEditingCell(st.id, sub, score)}
                                  className="opacity-0 group-hover:opacity-100 p-0.5 text-slate-400 hover:text-slate-600 transition-opacity cursor-pointer"
                                  title="Manually adjust score"
                                >
                                  <Edit2 className="h-3 w-3" />
                                </button>
                              </div>
                            )}
                          </td>
                        );
                      })}

                      <td className="py-2.5 px-2 text-center font-mono font-bold text-blue-600">
                        {st.points} XP
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* LMS and Classroom Configuration Workspace */}
        <div className="space-y-6">
          
          {/* Struggle & Tutoring Intervention alert boxes */}
          <div className="bg-white border border-slate-150 p-5 rounded-xl shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 text-red-600">
              <AlertTriangle className="h-4.5 w-4.5" />
              Proactive Struggle Interventions
            </h3>

            {strugglingList.length === 0 ? (
              <div className="text-3xs text-slate-400 text-center border border-dashed border-slate-200 p-4 rounded-xl">
                No acute student struggle alerts triggered. All students pacing above 60%!
              </div>
            ) : (
              <div className="space-y-2 max-h-[220px] overflow-y-auto">
                {strugglingList.map(({ student, subject, score }, idx) => (
                  <div key={idx} className="border border-red-50 bg-red-50/10 p-3 rounded-lg flex justify-between items-start text-3xs">
                    <div>
                      <p className="font-bold text-slate-800">{student.name}</p>
                      <p className="text-slate-500 leading-tight">
                        Concept Struggle: <strong>{subject} ({score}%)</strong>
                      </p>
                      <p className="text-red-600 font-medium leading-relaxed mt-1">
                        Requires personalized curriculum modification.
                      </p>
                    </div>

                    <button
                      onClick={() => handleSendIntervention(student.name, subject)}
                      className="bg-blue-50 hover:bg-blue-100 text-blue-600 px-2 py-1 rounded font-bold cursor-pointer transition-colors"
                    >
                      Mail Tutor
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Email Toast Dialog message */}
            {interventionLog && (
              <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-3xs text-emerald-800 font-bold text-center">
                ✅ Interventions dispatched for {interventionLog.studentName}! Study guide scheduled.
              </div>
            )}
          </div>

          {/* Learning Management Systems (LMS Setup Center) */}
          <div className="bg-white border border-slate-150 p-5 rounded-xl shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              <Settings className="h-4.5 w-4.5 text-blue-600" />
              LMS Integration Core
            </h3>

            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-600">Select Campus Platform</div>
              
              <div className="grid grid-cols-2 gap-2" id="lms_platform_selector_btns">
                {['Canvas', 'Moodle', 'Blackboard', 'Schoology'].map((plat) => {
                  const isActive = selectedLms === plat;
                  return (
                    <button
                      key={plat}
                      id={`lms_plat_btn_${plat}`}
                      onClick={() => setSelectedLms(plat as LMSConfig['platform'])}
                      className={`py-2 px-3 border rounded-lg text-xs font-bold text-center cursor-pointer transition-colors ${
                        isActive 
                        ? 'border-[#3B82F6] bg-blue-50/50 text-blue-700' 
                        : 'border-slate-150 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {plat}
                    </button>
                  );
                })}
              </div>

              {/* Action connections toggles */}
              <div className="pt-3 border-t border-slate-150 flex items-center justify-between">
                <div>
                  <span className="text-3xs text-slate-400 uppercase tracking-widest block font-bold">LMS NETWORK STATE</span>
                  <span className={`text-xs font-bold leading-none ${lmsConfig.connected ? 'text-emerald-500' : 'text-slate-400'}`}>
                    {lmsConfig.connected ? 'ONLINE SYNC' : 'OFFLINE MODE'}
                  </span>
                </div>
                <button
                  id="teacher_lms_toggle_conn_btn"
                  onClick={handleToggleLmsConnection}
                  className={`px-3 py-1.5 text-3xs font-bold rounded-lg cursor-pointer transition-colors ${
                    lmsConfig.connected ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-[#3B82F6] text-white hover:bg-blue-600'
                  }`}
                >
                  {lmsConfig.connected ? 'Disconnect Platform' : 'Connect Platform'}
                </button>
              </div>

              {/* Automatic grading settings checkboxes */}
              {lmsConfig.connected && (
                <div className="pt-3 space-y-2 border-t border-slate-100 text-xs">
                  <label className="flex items-center space-x-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={lmsConfig.autoGradeSync}
                      onChange={(e) => onUpdateLmsConfig({ ...lmsConfig, autoGradeSync: e.target.checked })}
                      className="rounded accent-blue-600"
                    />
                    <span className="text-slate-600 font-medium text-3xs">Enable automated Grade Synchronization</span>
                  </label>
                  <label className="flex items-center space-x-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={lmsConfig.autoAttendanceSync}
                      onChange={(e) => onUpdateLmsConfig({ ...lmsConfig, autoAttendanceSync: e.target.checked })}
                      className="rounded accent-blue-600"
                    />
                    <span className="text-slate-600 font-medium text-3xs">Enable centralized attendance synchronization</span>
                  </label>
                  
                  {/* Manual force Sync */}
                  <button
                    id="teacher_force_lms_sync_btn"
                    onClick={handleTriggerLmsSync}
                    disabled={isLmsSyncing}
                    className="w-full mt-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-800 text-3xs font-bold py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <RefreshCw className={`h-3 w-3 ${isLmsSyncing ? 'animate-spin' : ''}`} />
                    {isLmsSyncing ? 'Transmitting XML Roster...' : 'Manual Sync Override'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Centralized Student Attendance Tracker card */}
          <div className="bg-white border border-slate-150 p-5 rounded-xl shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Calendar className="h-4.5 w-4.5 text-blue-600" />
                Deduplicated Attendance
              </h3>
              <input
                type="date"
                value={attendanceDate}
                onChange={(e) => setAttendanceDate(e.target.value)}
                className="text-xs p-1 border rounded focus:outline-blue-500 font-mono"
              />
            </div>
            
            <div className="space-y-2 mt-1">
              {students.map(st => {
                const status = attendanceRecords[st.id] || 'present';
                return (
                  <div key={st.id} className="flex justify-between items-center text-3xs border-b border-slate-50 pb-1.5">
                    <span className="font-semibold text-slate-700">{st.name}</span>
                    <button
                      id={`attendance_btn_${st.id}`}
                      type="button"
                      onClick={() => handleToggleAttendance(st.id)}
                      className={`px-2 py-1 rounded font-bold capitalize cursor-pointer tracking-wide ${
                        status === 'present' ? 'bg-emerald-50 text-emerald-600' :
                        status === 'absent' ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {status}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* LMS Sync Activity Log Console Panel */}
          <div className="bg-slate-950 p-4 rounded-3xl shadow-sm text-slate-300 space-y-2 font-mono">
            <h4 className="text-3xs text-slate-400 font-bold uppercase tracking-wider">Sync Log Terminal</h4>
            <div className="space-y-1.5 text-3xs leading-relaxed max-h-24 overflow-y-auto pr-1">
              {syncHistory.map((item, index) => (
                <p key={index} className="text-slate-300">
                  <span className="text-emerald-500 font-bold">&gt;</span>{item}
                </p>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
