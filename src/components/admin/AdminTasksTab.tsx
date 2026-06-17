import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Shield, 
  Megaphone, 
  Heart, 
  Calculator, 
  Lock, 
  Truck, 
  Users, 
  TrendingUp, 
  GraduationCap, 
  Cpu,
  X,
  Sparkles,
  ClipboardList,
  CheckCircle2,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { collection, onSnapshot, query, doc, setDoc, updateDoc, deleteDoc, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../firebase';

export interface Task {
  id: string;
  title: string;
  description: string;
  department: string; // Nom exact du département
  dueDate: string;
  priority: 'Basse' | 'Moyenne' | 'Haute';
  progress: number;
  createdAt: string;
}

export interface TaskUpdate {
  id: string;
  taskId: string;
  userName: string;
  explanation: string;
  progress: number;
  createdAt: string;
}

// 10 Departments as requested by the user, matching exactly registration labels
const DEPARTMENTS = [
  { id: 'juridique', label: 'Département Juridique', icon: Shield, color: 'from-[#00209F] to-blue-600' },
  { id: 'communication', label: 'Direction de la Communication', icon: Megaphone, color: 'from-[#E31837] to-rose-600' },
  { id: 'sante', label: 'Direction de la Santé et du Bien-être', icon: Heart, color: 'from-emerald-600 to-teal-500' },
  { id: 'financiere', label: 'Direction Administrative et Financière', icon: Calculator, color: 'from-amber-600 to-yellow-500' },
  { id: 'disciplinaire', label: 'Comité Disciplinaire', icon: Lock, color: 'from-purple-600 to-indigo-500' },
  { id: 'logistique', label: 'Direction Logistique', icon: Truck, color: 'from-slate-600 to-slate-500' },
  { id: 'conseil', label: 'Conseil d\'Administration', icon: Users, color: 'from-blue-700 to-[#00209F]' },
  { id: 'marketing', label: 'Direction Marketing', icon: TrendingUp, color: 'from-[#E31837] to-orange-500' },
  { id: 'educatif', label: 'Département Éducatif et Culturel', icon: GraduationCap, color: 'from-violet-600 to-pink-500' },
  { id: 'technologique', label: 'Département Technologique', icon: Cpu, color: 'from-cyan-600 to-blue-500' }
];

export default function AdminTasksTab() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Safe confirmation states (bypasses native alert/confirm blocks in sandboxed browser frames)
  const [confirmDeleteTaskId, setConfirmDeleteTaskId] = useState<string | null>(null);

  // Active Sub-Tab: selected department ID (defaults to 'juridique')
  const [activeDeptId, setActiveDeptId] = useState<string>('juridique');
  const [toast, setToast] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  // New task form fields
  const [showAddModal, setShowAddModal] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskDeptId, setTaskDeptId] = useState('juridique');
  const [taskDueDate, setTaskDueDate] = useState('');
  const [taskPriority, setTaskPriority] = useState<'Basse' | 'Moyenne' | 'Haute'>('Moyenne');
  const [taskProgress, setTaskProgress] = useState<number>(0);

  // Fetch tasks in real-time from Firestore tasks collection
  useEffect(() => {
    setLoading(true);
    const q = query(collection(db, 'tasks'));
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
  }, []);

  // Statistics summaries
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

  // Count helper for specific department badge
  const getDeptTaskCount = (deptId: string) => {
    const deptObj = DEPARTMENTS.find(d => d.id === deptId);
    if (!deptObj) return 0;
    return tasks.filter(t => t.department === deptObj.label).length;
  };

  // Find active department details
  const activeDept = useMemo(() => {
    return DEPARTMENTS.find(d => d.id === activeDeptId) || DEPARTMENTS[0];
  }, [activeDeptId]);

  // Filter tasks shown under the selected subtab
  const filteredTasks = useMemo(() => {
    return tasks.filter(t => t.department === activeDept.label);
  }, [tasks, activeDept]);

  // Handle task addition with Firestore persistence
  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim() || !taskDueDate) return;

    const targetDept = DEPARTMENTS.find(d => d.id === taskDeptId);
    const deptLabel = targetDept ? targetDept.label : 'Département Technologique';

    const taskId = 'task_' + Date.now();
    const newTask: Task = {
      id: taskId,
      title: taskTitle.trim(),
      description: taskDesc.trim(),
      department: deptLabel,
      dueDate: taskDueDate,
      priority: taskPriority,
      progress: taskProgress,
      createdAt: new Date().toISOString().split('T')[0]
    };

    try {
      await setDoc(doc(db, 'tasks', taskId), newTask);
      triggerToast("Directive ajoutée avec succès !");
      
      // Switch to that department view automatically to show the user's action
      setActiveDeptId(taskDeptId);

      // Reset Form & Close Modal
      setTaskTitle('');
      setTaskDesc('');
      setTaskDueDate('');
      setTaskPriority('Moyenne');
      setTaskProgress(0);
      setShowAddModal(false);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `tasks/${taskId}`);
    }
  };

  // Quick state modifiers in-line to Firestore
  const updateTaskProgress = async (taskId: string, targetProgress: number) => {
    const progress = Math.max(0, Math.min(100, targetProgress));
    try {
      await updateDoc(doc(db, 'tasks', taskId), { progress });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `tasks/${taskId}`);
    }
  };

  const updateTaskPriority = async (taskId: string, targetPriority: 'Basse' | 'Moyenne' | 'Haute') => {
    try {
      await updateDoc(doc(db, 'tasks', taskId), { priority: targetPriority });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `tasks/${taskId}`);
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      await deleteDoc(doc(db, 'tasks', taskId));
      triggerToast("Directive supprimée avec succès !");
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `tasks/${taskId}`);
    }
  };

  // UI Helpers
  const renderPriorityBadge = (p: 'Basse' | 'Moyenne' | 'Haute') => {
    switch (p) {
      case 'Haute':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] uppercase font-black tracking-widest px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-450 border border-rose-500/20">
            <AlertTriangle className="w-3 h-3 text-rose-500" /> Haute
          </span>
        );
      case 'Moyenne':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] uppercase font-black tracking-widest px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-450 border border-amber-500/20">
            <Clock className="w-3 h-3 text-amber-500" /> Moyenne
          </span>
        );
      case 'Basse':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] uppercase font-black tracking-widest px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-450 border border-emerald-500/20">
            <CheckCircle className="w-3 h-3 text-emerald-500" /> Basse
          </span>
        );
    }
  };

  const renderStatusBadge = (progress: number) => {
    if (progress === 100) {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-black tracking-widest px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
          Terminé (100%)
        </span>
      );
    } else if (progress === 0) {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-black tracking-widest px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-400 border border-slate-200 dark:border-white/10">
          À Faire (0%)
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-black tracking-widest px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-300 border border-blue-500/10">
          En Cours ({progress}%)
        </span>
      );
    }
  };

  return (
    <div className="space-y-6 text-left w-full select-none">
      
      {/* Header section with Premium design */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-white/10 relative z-10">
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#E31837] mb-1 block">
            SUPERVISION DES PLANS D'ACTION ET DES DIRECTIVES
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
            Tâches <span className="text-[#E31837]">Départementales</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-light mt-0.5">
            Assignez, suivez et validez les livrables stratégiques de chacun de vos 10 départements institutionnels.
          </p>
        </div>

        <button
          onClick={() => {
            setTaskDeptId(activeDeptId);
            setShowAddModal(true);
          }}
          className="relative group overflow-hidden rounded-xl flex items-center justify-center px-5 py-3 cursor-pointer shadow-[0_4px_20px_rgba(227,24,55,0.15)] hover:shadow-[0_4px_30px_rgba(0,32,159,0.3)] transition-all shrink-0"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#00209F] to-[#E31837] transition-all duration-300" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#E31837] to-[#00209F] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className="relative z-10 font-bold uppercase tracking-widest text-[11px] text-white flex items-center gap-2 leading-none">
            <Plus className="w-4 h-4 text-amber-300 animate-pulse" /> Ajouter une Tâche
          </span>
        </button>
      </div>

      {/* Global Task Statistics Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 relative z-10">
        <div className="p-4 bg-white/40 dark:bg-white/5 backdrop-blur-md rounded-2xl border border-gray-100 dark:border-white/5 text-left shadow-sm">
          <p className="text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-450">TÂCHES TOTALES</p>
          <p className="text-2xl font-black text-[#00209F] dark:text-white mt-1">{stats.total}</p>
        </div>

        <div className="p-4 bg-white/40 dark:bg-white/5 backdrop-blur-md rounded-2xl border border-gray-100 dark:border-white/5 text-left shadow-sm">
          <p className="text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-450 font-bold">À FAIRE</p>
          <p className="text-2xl font-black text-slate-700 dark:text-slate-300 mt-1">{stats.todo}</p>
        </div>

        <div className="p-4 bg-white/40 dark:bg-white/5 backdrop-blur-md rounded-2xl border border-gray-100 dark:border-white/5 text-left shadow-sm">
          <p className="text-[9px] font-black uppercase tracking-wider text-[#00209F]/85 dark:text-blue-300">EN COURS</p>
          <p className="text-2xl font-black text-[#00209F] dark:text-blue-400 mt-1">{stats.inProgress}</p>
        </div>

        <div className="p-4 bg-white/40 dark:bg-white/5 backdrop-blur-md rounded-2xl border border-gray-100 dark:border-white/5 text-left shadow-sm">
          <p className="text-[9px] font-black uppercase tracking-wider text-[#E31837]/85 dark:text-rose-400">TERMINÉES</p>
          <p className="text-2xl font-black text-[#E31837] dark:text-rose-450 mt-1">{stats.done}</p>
        </div>

        <div className="p-4 col-span-2 md:col-span-1 bg-white/45 dark:bg-white/10 backdrop-blur-md rounded-2xl border border-[#00209F]/10 dark:border-white/15 text-left shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-300">
            <span>AVANCEMENT</span>
            <span className="text-[#E31837]">{stats.progressPercent}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden mt-3.5 relative">
            <div 
              className="bg-gradient-to-r from-[#00209F] to-[#E31837] h-full rounded-full transition-all duration-700" 
              style={{ width: `${stats.progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Container Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Left column: Vertical/Horizontal scrolling list of 10 Departments as subtabs */}
        <div className="xl:col-span-4 space-y-4">
          <div className="bg-white/40 dark:bg-white/5 backdrop-blur-xl rounded-[2rem] border border-[#00209F]/10 dark:border-white/10 p-5 shadow-sm">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-350 mb-4 pb-2 border-b border-gray-150 dark:border-white/5">
              Sélection du Département
            </h3>

            {/* Department buttons list */}
            <div className="space-y-1.5 max-h-[480px] overflow-y-auto pr-1">
              {DEPARTMENTS.map((dept) => {
                const isSelected = activeDeptId === dept.id;
                const count = getDeptTaskCount(dept.id);
                return (
                  <button
                    key={dept.id}
                    onClick={() => setActiveDeptId(dept.id)}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 group cursor-pointer text-left ${
                      isSelected 
                        ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white shadow-md' 
                        : 'bg-white/30 dark:bg-black/15 text-slate-700 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-white/5 border border-transparent hover:border-gray-150 dark:hover:border-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`p-1.5 rounded-lg shrink-0 ${
                        isSelected ? 'bg-white/20' : 'bg-[#00209F]/5 dark:bg-white/5'
                      }`}>
                        <dept.icon className={`w-4 h-4 shrink-0 transition-transform ${
                          isSelected ? 'text-white' : 'text-slate-450 group-hover:text-[#E31837]'
                        }`} />
                      </div>
                      <span className="text-xs font-bold leading-snug truncate">
                        {dept.label}
                      </span>
                    </div>

                    {/* Badge counter */}
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full shrink-0 transition-all ${
                      isSelected 
                        ? 'bg-white text-slate-900 font-extrabold' 
                        : count > 0 
                          ? 'bg-[#E31837] text-white' 
                          : 'bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-slate-400'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column: Task Card List for the selected department */}
        <div className="xl:col-span-8 space-y-4">
          <div className="bg-white/40 dark:bg-white/5 backdrop-blur-xl rounded-[2rem] border border-[#00209F]/10 dark:border-white/10 p-6 shadow-sm">
            
            {/* Context bar show selected department header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100 dark:border-white/5 mb-6">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-2xl bg-gradient-to-r ${activeDept.color} text-white`}>
                  <activeDept.icon className="w-5 h-5 shadow-sm" />
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-450">DIRECTION SÉLECTIONNÉE</p>
                  <h3 className="text-base font-bold font-serif text-slate-900 dark:text-white">
                    {activeDept.label}
                  </h3>
                </div>
              </div>

              <span className="text-[10px] uppercase font-black tracking-widest text-[#E31837] ml-1 bg-[#E31837]/10 px-3 py-1 rounded-full">
                {filteredTasks.length} {filteredTasks.length > 1 ? 'Directives actives' : 'Directive active'}
              </span>
            </div>

            {/* Task list render */}
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
              <AnimatePresence mode="popLayout">
                {filteredTasks.length > 0 ? (
                  filteredTasks.map((task, index) => (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, scale: 0.98, y: 15 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98, y: -15 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="p-5 rounded-2xl bg-white/70 dark:bg-black/20 border border-gray-150 dark:border-white/5 shadow-sm text-left relative overflow-hidden group hover:shadow-md transition-all duration-300"
                    >
                      {/* Interactive Border accent color of department */}
                      <div className={`absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b ${activeDept.color}`} />

                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pl-2">
                        {/* Task descriptive details */}
                        <div className="space-y-2 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {renderPriorityBadge(task.priority)}
                            {renderStatusBadge(task.progress)}
                          </div>
                          
                          <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-tight">
                            {task.title}
                          </h4>
                          
                          <p className="text-xs sm:text-sm font-light text-slate-500 dark:text-slate-400 leading-relaxed">
                            {task.description}
                          </p>

                          {/* Task Updates History Section (Admin View) */}
                          <AdminTaskUpdatesList taskId={task.id} triggerToast={triggerToast} />

                          <div className="flex flex-wrap gap-x-4 gap-y-2 pt-3 border-t border-dashed border-gray-150 dark:border-white/5 text-[11px] font-bold text-slate-500 dark:text-slate-405">
                            <span className="flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-[#E31837]" />
                              Échéance: {task.dueDate}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-[#00209F] dark:text-blue-300" />
                              Créée le: {task.createdAt}
                            </span>
                          </div>
                        </div>

                        {/* Interactive Direct Actions */}
                        <div className="flex sm:flex-col gap-2 shrink-0 justify-end self-stretch sm:self-auto border-t sm:border-t-0 sm:border-l border-gray-100 dark:border-white/5 pt-3 sm:pt-0 sm:pl-4 min-w-[130px]">
                          
                          {/* Quick change progress selection drop down */}
                          <div className="space-y-1 w-full text-left">
                            <label className="text-[8px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-wider">
                              Progression
                            </label>
                            <select
                              value={task.progress}
                              onChange={(e) => updateTaskProgress(task.id, parseInt(e.target.value, 10))}
                              className="w-full text-[10px] font-black uppercase tracking-wider bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-705 dark:text-slate-202 rounded-lg px-2 py-1.5 cursor-pointer focus:outline-none font-mono"
                            >
                              <option value="0">0% (À Faire)</option>
                              <option value="10">10%</option>
                              <option value="20">20%</option>
                              <option value="30">30%</option>
                              <option value="40">40%</option>
                              <option value="50">50% (En Cours)</option>
                              <option value="60">60%</option>
                              <option value="70">70%</option>
                              <option value="80">80%</option>
                              <option value="90">90%</option>
                              <option value="100">100% (Terminé)</option>
                            </select>
                          </div>

                          {/* Quick change priority selection drop down */}
                          <div className="space-y-1 w-full text-left">
                            <label className="text-[8px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-wider">
                              Priorité
                            </label>
                            <select
                              value={task.priority}
                              onChange={(e) => updateTaskPriority(task.id, e.target.value as any)}
                              className="w-full text-[10px] font-black uppercase tracking-wider bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-705 dark:text-slate-202 rounded-lg px-2 py-1.5 cursor-pointer focus:outline-none"
                            >
                              <option value="Basse">Basse</option>
                              <option value="Moyenne">Moyenne</option>
                              <option value="Haute">Haute</option>
                            </select>
                          </div>

                          {/* Delete Task action with confirmation */}
                          <button
                            onClick={() => {
                              if (confirmDeleteTaskId === task.id) {
                                deleteTask(task.id);
                                setConfirmDeleteTaskId(null);
                              } else {
                                setConfirmDeleteTaskId(task.id);
                                // Automatically clear confirmation after 4 seconds
                                setTimeout(() => setConfirmDeleteTaskId(prev => prev === task.id ? null : prev), 4000);
                              }
                            }}
                            className={`mt-1 w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg border cursor-pointer text-[10px] font-black uppercase tracking-widest transition-all ${
                              confirmDeleteTaskId === task.id
                                ? 'bg-rose-650 text-white border-rose-600 hover:bg-rose-700 font-bold'
                                : 'border-transparent hover:border-rose-500/10 hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 hover:dark:text-rose-450'
                            }`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            {confirmDeleteTaskId === task.id ? 'Confirmer ?' : 'Supprimer'}
                          </button>

                        </div>

                      </div>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-16 px-6 text-center text-slate-400 dark:text-slate-500 flex flex-col items-center justify-center gap-3"
                  >
                    <div className="w-14 h-14 rounded-full border border-dashed border-gray-200 dark:border-white/10 flex items-center justify-center text-slate-350 dark:text-slate-600">
                      <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    </div>
                    <div className="space-y-1 max-w-sm">
                      <p className="text-sm font-bold text-slate-650 dark:text-slate-300">Tout est sous contrôle !</p>
                      <p className="text-xs font-light text-slate-450 dark:text-slate-400">
                        Aucune directive ou tâche n'est actuellement en attente pour le <strong>{activeDept.label}</strong>.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

      </div>

      {/* Pop-up Modal window code aligned with user agenda modal styling but with task details */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop with elegant blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white dark:bg-[#0b101d] rounded-[2rem] border border-[#00209F]/20 dark:border-white/15 w-full max-w-lg overflow-hidden shadow-2xl relative z-10 p-6 sm:p-8"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="absolute top-6 right-6 p-1.5 rounded-lg border border-gray-100 dark:border-white/15 text-slate-450 hover:text-[#E31837] dark:hover:text-white transition-all cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-6 text-left">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#E31837] mb-1 block">
                  Émission de Directive
                </span>
                <h3 className="text-xl font-bold font-serif text-[#00209F] dark:text-white pr-6">
                  Ajouter une <span className="text-[#E31837]">Nouvelle Tâche</span>
                </h3>
              </div>

              <form onSubmit={handleAddTask} className="space-y-4">
                
                {/* Title Input */}
                <div className="space-y-1 text-left">
                  <label className="text-[9px] font-black uppercase tracking-wider text-[#00209F] dark:text-gray-350 ml-1">
                    Titre du livrable ou de la tâche
                  </label>
                  <input
                    type="text"
                    required
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                    placeholder="Ex: Rédaction finale des livrables de recherche"
                    className="block w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#00209F] transition-all"
                  />
                </div>

                {/* Sub-Tab Selector inside form (Which department) */}
                <div className="space-y-1 text-left">
                  <label className="text-[9px] font-black uppercase tracking-wider text-[#00209F] dark:text-gray-350 ml-1">
                    Département d'assignation
                  </label>
                  <select
                    value={taskDeptId}
                    onChange={(e) => setTaskDeptId(e.target.value)}
                    className="block w-full px-3 py-3 rounded-xl bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#00209F] transition-all cursor-pointer"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {dept.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Due Date & Priorities & Status */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-wider text-[#00209F] dark:text-gray-350 ml-1">
                      Date d'échéance
                    </label>
                    <input
                      type="date"
                      required
                      value={taskDueDate}
                      onChange={(e) => setTaskDueDate(e.target.value)}
                      className="block w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#00209F] transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-wider text-[#00209F] dark:text-gray-350 ml-1">
                      Niveau de Priorité
                    </label>
                    <select
                      value={taskPriority}
                      onChange={(e) => setTaskPriority(e.target.value as any)}
                      className="block w-full px-3 py-3 rounded-xl bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#00209F] transition-all cursor-pointer"
                    >
                      <option value="Basse">Basse</option>
                      <option value="Moyenne">Moyenne</option>
                      <option value="Haute">Haute</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-wider text-[#00209F] dark:text-gray-350 ml-1">
                      Avancement Initial (%)
                    </label>
                    <select
                      value={taskProgress}
                      onChange={(e) => setTaskProgress(parseInt(e.target.value, 10))}
                      className="block w-full px-3 py-3 rounded-xl bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#00209F] transition-all cursor-pointer font-mono"
                    >
                      <option value="0">0% (À Faire)</option>
                      <option value="25">25% (Initié)</option>
                      <option value="50">50% (En Cours)</option>
                      <option value="75">75% (Presque Fait)</option>
                      <option value="100">100% (Terminé)</option>
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1 text-left">
                  <label className="text-[9px] font-black uppercase tracking-wider text-[#00209F] dark:text-gray-350 ml-1">
                    Description de la consigne
                  </label>
                  <textarea
                    rows={3}
                    value={taskDesc}
                    onChange={(e) => setTaskDesc(e.target.value)}
                    placeholder="Saisissez les détails opérationnels pour ce département..."
                    className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#00209F] transition-all resize-none"
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-3 justify-end pt-4 border-t border-gray-100 dark:border-white/5">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-5 py-3 rounded-xl border border-gray-200 dark:border-white/10 text-slate-500 dark:text-slate-350 hover:text-slate-900 dark:hover:text-white transition-all text-sm font-black tracking-widest uppercase cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="relative group overflow-hidden rounded-xl flex items-center justify-center px-6 py-3 cursor-pointer shadow-[0_4px_15px_rgba(0,32,159,0.2)] transition-all shrink-0"
                  >
                    <div className="absolute inset-0 bg-[#00209F] hover:bg-[#E31837] transition-all duration-300" />
                    <span className="relative z-10 font-bold uppercase tracking-widest text-[11px] text-white flex items-center gap-1 leading-none">
                      Publier la directive
                    </span>
                  </button>
                </div>

              </form>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

      {/* Toast Notification Container */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-2xl bg-[#00209F] text-white text-xs font-bold uppercase tracking-widest shadow-2xl flex items-center gap-3 border border-white/10"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Sub-component to display and manage updates for a task (Admin View)
function AdminTaskUpdatesList({ taskId, triggerToast }: { taskId: string, triggerToast: (msg: string) => void }) {
  const [updates, setUpdates] = useState<TaskUpdate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showAll, setShowAll] = useState<boolean>(false);
  const [confirmDeleteUpdateId, setConfirmDeleteUpdateId] = useState<string | null>(null);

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

  const deleteUpdate = async (updateId: string) => {
    try {
      await deleteDoc(doc(db, 'tasks', taskId, 'updates', updateId));
      triggerToast("Rapport de progression supprimé.");
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `tasks/${taskId}/updates/${updateId}`);
    }
  };

  if (loading) return null;
  if (updates.length === 0) return null;

  const displayedUpdates = showAll ? updates : updates.slice(0, 1);

  return (
    <div className="mt-4 space-y-3 bg-slate-50/50 dark:bg-black/20 p-4 rounded-2xl border border-slate-100 dark:border-white/5">
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-black uppercase tracking-widest text-[#00209F] dark:text-blue-400 flex items-center gap-1.5">
          <Clock className="w-2.5 h-2.5" /> Rapports de Progression des Membres
        </p>
        <div className="flex items-center gap-3">
          {updates.length > 1 && (
            <button 
              onClick={() => setShowAll(!showAll)}
              className="text-[8px] font-black uppercase tracking-widest text-slate-400 hover:text-[#E31837] transition-all cursor-pointer"
            >
              {showAll ? 'Réduire' : `Voir tout (${updates.length})`}
            </button>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {displayedUpdates.map((update) => (
          <div key={update.id} className="group/item space-y-1.5 border-l-2 border-[#E31837]/30 pl-3 relative pr-8">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-bold text-slate-700 dark:text-slate-200">{update.userName}</p>
              <p className="text-[8px] font-mono text-slate-400">{new Date(update.createdAt).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</p>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 italic leading-relaxed">
              "{update.explanation}"
            </p>
            <div className="flex items-center gap-2">
              <span className={`text-[8px] px-1.5 py-0.5 rounded font-black border ${update.progress === 100 ? 'bg-emerald-500/5 text-emerald-600 border-emerald-500/10' : 'bg-blue-500/5 text-blue-600 border-blue-500/10'}`}>
                Progression rapportée: {update.progress}%
              </span>
            </div>

            {/* Admin Delete Action for logs */}
            <button
              onClick={() => {
                if (confirmDeleteUpdateId === update.id) {
                  deleteUpdate(update.id);
                  setConfirmDeleteUpdateId(null);
                } else {
                  setConfirmDeleteUpdateId(update.id);
                  // Automatically clear confirmation after 4 seconds
                  setTimeout(() => setConfirmDeleteUpdateId(prev => prev === update.id ? null : prev), 4050);
                }
              }}
              className={`absolute right-0 top-0 p-1.5 rounded-lg border cursor-pointer transition-all ${
                confirmDeleteUpdateId === update.id
                  ? 'bg-rose-600 text-white border-rose-650 opacity-100 shadow-sm'
                  : 'text-slate-300 border-transparent hover:text-rose-500 hover:bg-rose-500/10 opacity-0 group-hover/item:opacity-100'
              }`}
              title={confirmDeleteUpdateId === update.id ? "Confirmer la suppression" : "Supprimer ce rapport"}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
