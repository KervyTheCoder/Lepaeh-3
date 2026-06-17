import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  ClipboardList,
  CheckCircle2,
  Calendar,
  AlertCircle,
  FolderDot,
  Check,
  Zap,
  Tag,
  Inbox,
  LayoutDashboard
} from 'lucide-react';
import { useAuth } from '../hooks/AuthContext';
import { collection, query, where, onSnapshot, doc, updateDoc, addDoc, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

export interface Task {
  id: string;
  title: string;
  description: string;
  department: string; // Nom exact du département
  priority: 'Basse' | 'Moyenne' | 'Haute';
  progress: number;
  createdAt: string;
  dueDate: string;
}

export interface TaskUpdate {
  id: string;
  taskId: string;
  userName: string;
  explanation: string;
  progress: number;
  createdAt: string;
}

export default function UserTasksTab() {
  const { department, username } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // States for update reporting modal
  const [reportingTask, setReportingTask] = useState<Task | null>(null);
  const [reportProgress, setReportProgress] = useState<number>(0);
  const [reportExplanation, setReportExplanation] = useState<string>('');
  const [reportUserName, setReportUserName] = useState<string>(username);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Read tasks in real-time from Firestore, filtering by exactly the user's department
  useEffect(() => {
    if (!department) {
      setLoading(false);
      return;
    }
    
    setLoading(true);
    const q = query(
      collection(db, 'tasks'),
      where('department', '==', department)
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const loadedTasks = snapshot.docs.map(docDoc => {
        const data = docDoc.data();
        let formattedCreatedAt = data.createdAt;
        if (data.createdAt && typeof data.createdAt === 'object') {
          if (typeof data.createdAt.toDate === 'function') {
            formattedCreatedAt = data.createdAt.toDate().toLocaleDateString('fr-FR');
          } else if (typeof data.createdAt.seconds === 'number') {
            formattedCreatedAt = new Date(data.createdAt.seconds * 1000).toLocaleDateString('fr-FR');
          }
        }
        return {
          id: docDoc.id,
          title: data.title || '',
          description: data.description || '',
          department: data.department || '',
          priority: data.priority || 'Moyenne',
          progress: typeof data.progress === 'number' ? data.progress : 0,
          dueDate: data.dueDate || '',
          createdAt: formattedCreatedAt || ''
        } as Task;
      });
      setTasks(loadedTasks);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'tasks');
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, [department]);

  // Statistics for the user's department
  const stats = useMemo(() => {
    const total = tasks.length;
    const todo = tasks.filter(t => t.progress === 0).length;
    const inProgress = tasks.filter(t => t.progress > 0 && t.progress < 100).length;
    const done = tasks.filter(t => t.progress === 100).length;
    const progressPercent = total > 0 
      ? Math.round(tasks.reduce((sum, t) => sum + t.progress, 0) / total) 
      : 0;
    return { total, todo, inProgress, done, progressPercent };
  }, [tasks]);

  // Filters state
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'in_progress' | 'done'>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'Basse' | 'Moyenne' | 'Haute'>('all');

  // Filtered list based on controls
  const filteredTasks = useMemo(() => {
    return tasks.filter(t => {
      const matchStatus = statusFilter === 'all' || 
        (statusFilter === 'todo' && t.progress === 0) ||
        (statusFilter === 'in_progress' && t.progress > 0 && t.progress < 100) ||
        (statusFilter === 'done' && t.progress === 100);
      const matchPriority = priorityFilter === 'all' || t.priority === priorityFilter;
      return matchStatus && matchPriority;
    });
  }, [tasks, statusFilter, priorityFilter]);

  // Quick State Updates - Open Reporting Modal instead of direct update
  const openReportingModal = (task: Task, targetProgress: number) => {
    setReportingTask(task);
    setReportProgress(targetProgress);
    setReportExplanation('');
    setReportUserName(username);
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportingTask || !reportExplanation.trim() || !reportUserName.trim()) return;

    setIsSubmitting(true);
    try {
      // 1. Update the task progress
      const taskDocRef = doc(db, 'tasks', reportingTask.id);
      await updateDoc(taskDocRef, { progress: reportProgress });

      // 2. Add the log entry to sub-collection
      const updatesColRef = collection(db, 'tasks', reportingTask.id, 'updates');
      await addDoc(updatesColRef, {
        taskId: reportingTask.id,
        userName: reportUserName,
        explanation: reportExplanation,
        progress: reportProgress,
        createdAt: new Date().toISOString()
      });

      setReportingTask(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `tasks/${reportingTask.id}/updates`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderPriorityBadge = (p: 'Basse' | 'Moyenne' | 'Haute') => {
    switch (p) {
      case 'Haute':
        return (
          <span className="inline-flex items-center gap-1.5 text-[9px] uppercase font-extrabold tracking-wider px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
            <AlertTriangle className="w-3 h-3 text-rose-500" /> Haute Priorité
          </span>
        );
      case 'Moyenne':
        return (
          <span className="inline-flex items-center gap-1.5 text-[9px] uppercase font-extrabold tracking-wider px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-450 border border-amber-500/20">
            <Clock className="w-3 h-3 text-amber-500" /> Moyenne
          </span>
        );
      case 'Basse':
        return (
          <span className="inline-flex items-center gap-1.5 text-[9px] uppercase font-extrabold tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-405 border border-emerald-500/20">
            <CheckCircle className="w-3 h-3 text-emerald-500" /> Basse
          </span>
        );
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="relative w-12 h-12 mb-4">
          <div className="absolute inset-0 rounded-full border-4 border-[#00209F]/10"></div>
          <div className="absolute inset-0 rounded-full border-4 border-t-[#00209F] animate-spin"></div>
        </div>
        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest animate-pulse font-mono">Chargement des tâches...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 animate-fadeIn font-lato">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-md bg-red-500/10 text-red-600 dark:text-red-400 text-[10px] font-black uppercase tracking-wider font-mono">
              Espace de Collaboration
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
            Tâches & <span className="text-[#E31837]">Objectifs</span>
          </h2>
          <p className="text-sm font-light text-slate-500 dark:text-gray-400 mt-1">
            Visualisez et gérez les objectifs stratégiques du <span className="font-semibold text-slate-800 dark:text-slate-200">{department ||'Votre Département'}</span>.
          </p>
        </div>
      </div>

      {/* KPI Overview Grid */}
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        
        {/* Total Tasks Card */}
        <div className="p-2.5 sm:p-5 rounded-[1.25rem] sm:rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-center mb-1 sm:mb-2">
            <p className="text-[7px] sm:text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono truncate">Tâches Assignées</p>
            <ClipboardList className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-[#00209F] dark:text-blue-400 shrink-0" />
          </div>
          <p className="text-lg sm:text-3xl font-bold text-slate-800 dark:text-white leading-tight">{stats.total}</p>
          <p className="text-[7px] sm:text-[10px] text-slate-400 mt-0.5 sm:mt-1 truncate">Total pour votre pôle</p>
        </div>

        {/* Pending Tasks */}
        <div className="p-2.5 sm:p-5 rounded-[1.25rem] sm:rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-center mb-1 sm:mb-2">
            <p className="text-[7px] sm:text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono truncate">À Faire</p>
            <FolderDot className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-[#E31837] shrink-0" />
          </div>
          <p className="text-lg sm:text-3xl font-bold text-slate-800 dark:text-white leading-tight">{stats.todo}</p>
          <p className="text-[7px] sm:text-[10px] text-slate-400 mt-0.5 sm:mt-1 truncate">Non initiées</p>
        </div>

        {/* In Progress */}
        <div className="p-2.5 sm:p-5 rounded-[1.25rem] sm:rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-center mb-1 sm:mb-2">
            <p className="text-[7px] sm:text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono truncate">En Cours</p>
            <Clock className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-amber-500 shrink-0" />
          </div>
          <p className="text-lg sm:text-3xl font-bold text-slate-800 dark:text-white leading-tight">{stats.inProgress}</p>
          <p className="text-[7px] sm:text-[10px] text-slate-400 mt-0.5 sm:mt-1 truncate">Tâches actives</p>
        </div>

        {/* Done Card with Circular progress bar lookalike */}
        <div className="p-2.5 sm:p-5 rounded-[1.25rem] sm:rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-center mb-1 sm:mb-2">
            <p className="text-[7px] sm:text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono truncate">Taux de Réussite</p>
            <CheckCircle2 className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-emerald-500 shrink-0" />
          </div>
          <p className="text-lg sm:text-3xl font-bold text-emerald-500 font-mono leading-tight">{stats.progressPercent}%</p>
          
          <div className="w-full bg-gray-200 dark:bg-white/10 h-1 rounded-full mt-1.5 overflow-hidden">
            <div 
              className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${stats.progressPercent}%` }}
            />
          </div>
        </div>

      </div>

      {/* Filter Controls Bar - Sticky on scroll */}
      <div className="sticky top-0 z-20 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-3xl bg-white/60 dark:bg-[#030712]/60 border border-gray-100 dark:border-white/5 backdrop-blur-xl shadow-sm">
        
        <div className="flex items-center gap-2">
          <LayoutDashboard className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Filtres</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
          
          {/* Status filter buttons */}
          <div className="flex rounded-xl bg-gray-100/50 dark:bg-black/25 p-1 border border-gray-200/50 dark:border-white/5">
            <button 
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-widest transition-all cursor-pointer ${statusFilter === 'all' ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white' : 'text-slate-500 hover:text-[#E31837]'}`}
            >
              Tous
            </button>
            <button 
              onClick={() => setStatusFilter('todo')}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-widest transition-all cursor-pointer ${statusFilter === 'todo' ? 'bg-[#E31837]/15 text-[#E31837]' : 'text-slate-500 hover:text-[#E31837]'}`}
            >
              À Faire
            </button>
            <button 
              onClick={() => setStatusFilter('in_progress')}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-widest transition-all cursor-pointer ${statusFilter === 'in_progress' ? 'bg-amber-500/15 text-amber-600' : 'text-slate-500 hover:text-amber-500'}`}
            >
              En Cours
            </button>
            <button 
              onClick={() => setStatusFilter('done')}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-widest transition-all cursor-pointer ${statusFilter === 'done' ? 'bg-emerald-500/15 text-emerald-600' : 'text-slate-500 hover:text-emerald-500'}`}
            >
              Fait
            </button>
          </div>

          {/* Priority Select */}
          <select 
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as any)}
            className="px-3 py-2 rounded-xl bg-gray-50 dark:bg-black/35 border border-gray-200 dark:border-white/10 text-xs text-slate-600 dark:text-white outline-none cursor-pointer"
          >
            <option value="all">Priorité (Toutes)</option>
            <option value="Haute">Haute</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Basse">Basse</option>
          </select>

        </div>
      </div>

      {/* Tasks List Grid */}
      <AnimatePresence mode="popLayout">
        {filteredTasks.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col items-center justify-center p-16 rounded-[2.5rem] bg-white/30 dark:bg-white/5 border border-dashed border-gray-200 dark:border-white/10 text-center space-y-4 py-20"
          >
            <div className="p-4 rounded-full bg-slate-100 dark:bg-white/5 text-slate-400">
              <Inbox className="w-10 h-10 stroke-[1.5]" />
            </div>
            <div>
              <p className="text-base font-bold text-slate-800 dark:text-white font-serif">Aucune tâche correspondante</p>
              <p className="text-xs text-slate-450 dark:text-slate-400 max-w-sm mt-1 leading-relaxed font-light">
                Aucun objectif stratégique ou d'action n'a été trouvé avec les filtres actuels. Veuillez contacter un administrateur pour l'attribution de nouveaux objectifs.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filteredTasks.map((task) => (
              <motion.div
                layout
                key={task.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="p-6 rounded-[2.5rem] bg-white/60 dark:bg-[#0c101d]/60 border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-lg hover:border-blue-500/20 dark:hover:border-blue-500/20 transition-all flex flex-col justify-between group h-full relative"
              >
                
                {/* Upper Details */}
                <div className="space-y-4">
                  
                  <div className="flex items-center justify-between gap-2">
                    {renderPriorityBadge(task.priority)}
                    
                    {/* Percentage status badge */}
                    <span className="flex items-center gap-1.5 shrink-0">
                      {task.progress === 100 ? (
                        <span className="inline-flex items-center gap-1 text-[9px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/15">
                          100% (Fait)
                        </span>
                      ) : task.progress === 0 ? (
                        <span className="inline-flex items-center gap-1 text-[9px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-400 border border-slate-200 dark:border-white/10">
                          0% (À Faire)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[9px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/15">
                          {task.progress}% (En Cours)
                        </span>
                      )}
                    </span>

                    {/* Due Date Indicator */}
                    <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[10px] font-bold">
                      <Calendar className="w-3.5 h-3.5 text-[#E31837]" /> {task.dueDate}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#00209F] dark:group-hover:text-indigo-300 transition-colors tracking-tight leading-snug">
                      {task.title}
                    </h3>
                    <p className="text-xs font-light text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {task.description}
                    </p>
                  </div>

                  {/* Interactive Progress Slider */}
                  <div className="space-y-2 pt-3 border-t border-gray-100 dark:border-white/5">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-wider text-slate-405 dark:text-slate-400">
                      <span>Progression du Livrable</span>
                      <span className="text-[#00209F] dark:text-blue-400 font-mono text-[11px] font-black">{task.progress}%</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="10"
                        value={task.progress}
                        onChange={(e) => openReportingModal(task, parseInt(e.target.value, 10))}
                        className="flex-1 h-1.5 bg-gray-250 dark:bg-white/10 rounded-full appearance-none cursor-pointer accent-[#E31837] focus:outline-none"
                      />
                      <div className="flex gap-1 shrink-0">
                        <button 
                          onClick={() => openReportingModal(task, Math.max(0, task.progress - 10))}
                          className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-[9px] font-black text-slate-500 dark:text-slate-400 cursor-pointer"
                        >
                          -10%
                        </button>
                        <button 
                          onClick={() => openReportingModal(task, Math.min(100, task.progress + 10))}
                          className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-[9px] font-black text-slate-500 dark:text-slate-400 cursor-pointer"
                        >
                          +10%
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Updates History Section */}
                  <TaskUpdatesList taskId={task.id} />

                </div>

                {/* Footer Controls */}
                <div className="border-t border-gray-100 dark:border-white/5 mt-4 pt-3 flex items-center justify-between">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                    Créé le {task.createdAt}
                  </span>

                  <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 bg-slate-100/50 dark:bg-white/5 px-2 py-0.5 rounded">
                    Mise à jour en temps réel
                  </span>
                </div>

              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reporting Modal */}
      <AnimatePresence>
        {reportingTask && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReportingTask(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white dark:bg-[#0c101d] rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-600">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-serif">Rapport de Progression</h3>
                    <p className="text-[10px] font-black uppercase tracking-widest text-[#E31837] font-mono">Actualisation Stratégique</p>
                  </div>
                </div>

                <form onSubmit={handleReportSubmit} className="space-y-5">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 px-1">Tâche</label>
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-black/30 border border-slate-100 dark:border-white/5 text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {reportingTask.title}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 px-1">Nouvelle Progression</label>
                      <div className={`p-4 rounded-2xl border text-center font-bold text-lg ${reportProgress === 100 ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600' : 'bg-blue-500/10 border-blue-500/20 text-blue-600'}`}>
                        {reportProgress}%
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 px-1">Votre Nom</label>
                      <input
                        type="text"
                        required
                        value={reportUserName}
                        onChange={(e) => setReportUserName(e.target.value)}
                        className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-black/30 border border-slate-100 dark:border-white/5 text-sm font-semibold text-slate-700 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#00209F]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 px-1">Explication & Détails</label>
                    <textarea
                      required
                      placeholder="Pourquoi cette modification ? Quel est l'état d'avancement réel ?"
                      rows={4}
                      value={reportExplanation}
                      onChange={(e) => setReportExplanation(e.target.value)}
                      className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-black/30 border border-slate-100 dark:border-white/5 text-sm text-slate-700 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#00209F] resize-none"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setReportingTask(null)}
                      className="flex-1 py-4 rounded-2xl bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 text-xs font-black uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-white/10 transition-all cursor-pointer"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-[2] py-4 rounded-2xl bg-gradient-to-r from-[#00209F] to-[#E31837] text-white text-xs font-black uppercase tracking-widest hover:opacity-90 shadow-lg shadow-blue-500/10 transition-all disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? 'Publication...' : 'Valider le Rapport'}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Sub-component to display the history of updates for a task
function TaskUpdatesList({ taskId }: { taskId: string }) {
  const [updates, setUpdates] = useState<TaskUpdate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showAll, setShowAll] = useState<boolean>(false);

  useEffect(() => {
    const q = query(
      collection(db, 'tasks', taskId, 'updates'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const loadedUpdates = snapshot.docs.map(docDoc => ({
        id: docDoc.id,
        ...docDoc.data()
      } as TaskUpdate));
      setUpdates(loadedUpdates);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, `tasks/${taskId}/updates`);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [taskId]);

  if (loading) return null;
  if (updates.length === 0) return null;

  const displayedUpdates = showAll ? updates : updates.slice(0, 1);

  return (
    <div className="mt-4 space-y-3 bg-slate-50/50 dark:bg-black/20 p-4 rounded-2xl border border-slate-100 dark:border-white/5">
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-black uppercase tracking-widest text-[#00209F] dark:text-blue-400 flex items-center gap-1.5">
          <Zap className="w-2.5 h-2.5" /> Historique des Mises à Jour
        </p>
        {updates.length > 1 && (
          <button 
            onClick={() => setShowAll(!showAll)}
            className="text-[8px] font-black uppercase tracking-widest text-slate-400 hover:text-[#E31837] transition-all cursor-pointer"
          >
            {showAll ? 'Réduire' : `Voir tout (${updates.length})`}
          </button>
        )}
      </div>

      <div className="space-y-3">
        {displayedUpdates.map((update) => (
          <div key={update.id} className="space-y-1.5 border-l-2 border-[#E31837]/30 pl-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-bold text-slate-700 dark:text-slate-200">{update.userName}</p>
              <p className="text-[8px] font-mono text-slate-400">{new Date(update.createdAt).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</p>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 italic leading-relaxed">
              "{update.explanation}"
            </p>
            <div className="flex items-center gap-2">
              <span className={`text-[8px] px-1.5 py-0.5 rounded font-black border ${update.progress === 100 ? 'bg-emerald-500/5 text-emerald-600 border-emerald-500/10' : 'bg-blue-500/5 text-blue-600 border-blue-500/10'}`}>
                {update.progress}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
