import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  UserCheck, 
  Calendar, 
  BookOpen, 
  ClipboardList, 
  Inbox, 
  TrendingUp, 
  ShieldCheck,
  Globe,
  Award,
  Loader2,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import { collection, query, where, getDocs, onSnapshot } from 'firebase/firestore';
import { db } from '../../firebase';
import { departments } from '../../data/departments';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

interface StatsData {
  activeMembers: number;
  chiefs: number;
  events: number;
  totalActivities: number;
  pendingApplications: number;
  tasksByDept: { department: string; completed: number; pending: number }[];
  applicationsByType: { type: string; count: number }[];
}

export default function AdminStatsTab() {
  const [stats, setStats] = useState<StatsData>({
    activeMembers: 0,
    chiefs: 0,
    events: 0,
    totalActivities: 0,
    pendingApplications: 0,
    tasksByDept: [],
    applicationsByType: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);

        // 1. Members
        const membersSnap = await getDocs(query(collection(db, 'users'), where('status', '==', 'active')));
        const activeMembers = membersSnap.size;

        // 2. Chiefs (Pillars)
        const chiefsSnap = await getDocs(collection(db, 'pillars'));
        const chiefs = chiefsSnap.size;

        // 3. Events
        const eventsSnap = await getDocs(collection(db, 'events'));
        const events = eventsSnap.size;

        // 4. Programs / Activities
        const programsSnap = await getDocs(collection(db, 'programs'));
        const totalActivities = programsSnap.size;

        // 5. Applications (Admissions + Partnership Requests)
        const admissionsSnap = await getDocs(query(collection(db, 'admissions'), where('status', '==', 'pending')));
        const partnershipsSnap = await getDocs(query(collection(db, 'partnership_requests'), where('status', '==', 'pending')));
        const pendingApplications = admissionsSnap.size + partnershipsSnap.size;

        // 6. Tasks by Department
        const tasksSnap = await getDocs(collection(db, 'tasks'));
        const tasksData = tasksSnap.docs.map(doc => doc.data());
        
        const tasksByDeptMap = departments.map(deptName => {
          const deptTasks = tasksData.filter(t => t.department === deptName);
          return {
            department: deptName,
            completed: deptTasks.filter(t => t.status === 'completed').length,
            pending: deptTasks.filter(t => t.status === 'pending' || t.status === 'in_progress').length
          };
        });

        // 7. Applications distribution
        const appsByTypeMap = [
          { type: 'Adhésion', count: admissionsSnap.size },
          { type: 'Partenariat', count: partnershipsSnap.size }
        ];

        setStats({
          activeMembers,
          chiefs,
          events,
          totalActivities,
          pendingApplications,
          tasksByDept: tasksByDeptMap,
          applicationsByType: appsByTypeMap
        });

      } catch (error) {
        console.error("Error fetching admin stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-10 h-10 text-[#E31837] animate-spin mb-4" />
        <p className="text-xs font-black uppercase tracking-widest text-slate-400">Génération du rapport statistique...</p>
      </div>
    );
  }

  const COLORS = ['#00209F', '#E31837', '#F59E0B', '#10B981', '#6366F1', '#EC4899'];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-1 mb-8">
        <div className="flex items-center gap-2">
            <TrendingUp size={20} className="text-[#E31837]" />
            <h2 className="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white">Tableau de Bord Stratégique</h2>
        </div>
        <p className="text-xs text-slate-400 font-semibold uppercase tracking-widest pl-7">Aperçu analytique des performances LEPAEH</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Membres Actifs', value: stats.activeMembers, icon: UserCheck, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950/20' },
          { label: 'Chefs Départ.', value: stats.chiefs, icon: ShieldCheck, color: 'text-[#E31837]', bg: 'bg-red-50 dark:bg-red-950/20' },
          { label: 'Événements', value: stats.events, icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-950/20' },
          { label: 'Activités & Formations', value: stats.totalActivities, icon: BookOpen, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-950/20' },
        ].map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-5 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/60 shadow-sm"
          >
            <div className={`w-10 h-10 rounded-2xl ${card.bg} flex items-center justify-center mb-4`}>
              <card.icon size={20} className={card.color} />
            </div>
            <div className="space-y-1">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">{card.label}</h4>
              <p className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">{card.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Task Completion Bar Chart */}
        <div className="lg:col-span-8 p-6 rounded-[2.5rem] bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/50 shadow-lg backdrop-blur-xl">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400">
                <ClipboardList size={16} />
              </div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-800 dark:text-white">Performance par Département</h3>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#00209F]" />
                <span className="text-[9px] font-bold uppercase text-slate-400">Terminées</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                <span className="text-[9px] font-bold uppercase text-slate-400">En cours</span>
              </div>
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.tasksByDept} margin={{ top: 20, right: 30, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F030" />
                <XAxis 
                    dataKey="department" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 900, fill: '#64748B' }}
                    interval={0}
                    angle={-15}
                    textAnchor="end"
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748B' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 'bold' }}
                />
                <Bar dataKey="completed" fill="#00209F" radius={[4, 4, 0, 0]} barSize={24} />
                <Bar dataKey="pending" fill="#CBD5E1" radius={[4, 4, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Applications Pie Chart / Stats */}
        <div className="lg:col-span-4 p-6 rounded-[2.5rem] bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/50 shadow-lg backdrop-blur-xl flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400">
              <Inbox size={16} />
            </div>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-800 dark:text-white">Demandes en attente</h3>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-6">
            <div className="flex flex-col items-center">
              <div className="text-4xl font-black text-[#E31837] tracking-tighter mb-1">{stats.pendingApplications}</div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Candidatures</span>
            </div>

            <div className="space-y-3">
              {stats.applicationsByType.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                    <span className="text-[10px] font-bold uppercase text-slate-600 dark:text-slate-300">{item.type}</span>
                  </div>
                  <span className="text-sm font-black text-slate-900 dark:text-white">{item.count}</span>
                </div>
              ))}
              
              {stats.pendingApplications === 0 && (
                <div className="flex flex-col items-center gap-2 py-6 text-slate-400">
                  <CheckCircle2 size={32} className="opacity-20" />
                  <p className="text-[10px] font-bold uppercase">Aucune demande</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 text-[#00209F]">
              <AlertCircle size={14} />
              <span className="text-[10px] font-black uppercase tracking-wide">Action Prioritaire : Traiter les dossiers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row - Department Insights */}
      <div className="p-8 rounded-[3rem] bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/60 shadow-lg">
        <div className="flex flex-col gap-1 mb-8">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-800 dark:text-white">Santé des Départements</h3>
          <p className="text-[10px] text-slate-400">Vue d'ensemble de la productivité par pôle d'activité.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.tasksByDept.slice(0, 8).map((dept, i) => {
            const total = dept.completed + dept.pending;
            const percentage = total > 0 ? Math.round((dept.completed / total) * 100) : 0;
            
            return (
              <div key={i} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-slate-700 dark:text-slate-200 truncate pr-2">{dept.department}</span>
                  <span className="text-[10px] font-black text-[#00209F]">{percentage}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    className="h-full bg-gradient-to-r from-[#00209F] to-[#E31837]"
                  />
                </div>
                <div className="flex items-center justify-between text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                  <span>{dept.completed} Complétées</span>
                  <span>{dept.pending} À faire</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
