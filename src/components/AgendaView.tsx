import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  MapPin, 
  Clock, 
  CalendarDays, 
  Check, 
  SlidersHorizontal,
  X,
  Sparkles
} from 'lucide-react';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../hooks/AuthContext';

interface Event {
  id: string;
  title: string;
  category: 'activity' | 'event' | 'meeting';
  date: Date; // Keep as standard Date
  timeRange: string;
  location: string;
  description: string;
}

export default function AgendaView() {
  const { role } = useAuth();
  // Today's Date
  const today = useMemo(() => new Date(), []);
  
  // Current calendar view state
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDay, setSelectedDay] = useState<number>(today.getDate());
  
  // Filtering state
  // 'all' represents no specific single filter, showing all events, 
  // or we can toggle filters individually.
  const [activeFilter, setActiveFilter] = useState<'all' | 'activity' | 'event' | 'meeting'>('all');

  const [events, setEvents] = useState<Event[]>([]);

  // Firestore sync for events
  useEffect(() => {
    const q = query(collection(db, 'events'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const eventsData = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title || '',
          category: data.category || 'activity',
          date: data.date?.toDate ? data.date.toDate() : new Date(data.date),
          timeRange: data.timeRange || '',
          location: data.location || '',
          description: data.description || ''
        };
      }) as Event[];
      setEvents(eventsData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'events');
    });
    return () => unsubscribe();
  }, []);

  // Modal State for adding events
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<'activity' | 'event' | 'meeting'>('activity');
  const [newDay, setNewDay] = useState(today.getDate());
  const [newTime, setNewTime] = useState('10:00 - 12:00');
  const [newLocation, setNewLocation] = useState('Campus LEPAEH');
  const [newDescription, setNewDescription] = useState('');

  // Calendar logic helper variables
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  const daysOfWeek = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

  // Days count of target month
  const daysInMonth = useMemo(() => {
    return new Date(currentYear, currentMonth + 1, 0).getDate();
  }, [currentYear, currentMonth]);

  // Find day of week of 1st day of target month (0: Sunday, 1: Monday, etc.)
  // Shift so that Monday is index 0
  const firstDayIndex = useMemo(() => {
    const day = new Date(currentYear, currentMonth, 1).getDay();
    return day === 0 ? 6 : day - 1; // Translate so Monday=0 to Sunday=6
  }, [currentYear, currentMonth]);

  // Days count of previous month to pad the grid beautifully
  const daysInPrevMonth = useMemo(() => {
    return new Date(currentYear, currentMonth, 0).getDate();
  }, [currentYear, currentMonth]);

  // Month navigation
  const prevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
    setSelectedDay(1);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
    setSelectedDay(1);
  };

  const setTodayMonth = () => {
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDay(today.getDate());
  };

  // Check if a specific date has any event of activeFilter
  const getEventsForDate = (day: number, isCurrentMonth = true) => {
    if (!isCurrentMonth) return [];
    return events.filter(event => {
      const matchDate = event.date.getDate() === day &&
                         event.date.getMonth() === currentMonth &&
                         event.date.getFullYear() === currentYear;
      if (!matchDate) return false;
      if (activeFilter === 'all') return true;
      return event.category === activeFilter;
    });
  };

  // All events matching filters for current month view
  const monthlyFilteredEvents = useMemo(() => {
    return events.filter(event => {
      const isCurrentMonthView = event.date.getMonth() === currentMonth &&
                                 event.date.getFullYear() === currentYear;
      if (!isCurrentMonthView) return false;
      if (activeFilter === 'all') return true;
      return event.category === activeFilter;
    });
  }, [events, currentMonth, currentYear, activeFilter]);

  // Selected Day detailed events
  const selectedDayEvents = useMemo(() => {
    return events.filter(event => {
      return event.date.getDate() === selectedDay &&
             event.date.getMonth() === currentMonth &&
             event.date.getFullYear() === currentYear &&
             (activeFilter === 'all' || event.category === activeFilter);
    });
  }, [events, selectedDay, currentMonth, currentYear, activeFilter]);

  // Add event form submit
  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const eventDate = new Date(currentYear, currentMonth, Number(newDay));

    const addedEvent: Event = {
      id: Math.random().toString(36).substring(2, 9),
      title: newTitle,
      category: newType,
      date: eventDate,
      timeRange: newTime || '12:00',
      location: newLocation || 'À distance / En ligne',
      description: newDescription || 'Aucune description additionnelle fournie.'
    };

    setEvents(prev => [...prev, addedEvent]);
    setSelectedDay(Number(newDay));
    setShowAddModal(false);
    
    // Reset states
    setNewTitle('');
    setNewDescription('');
    setNewTime('10:00 - 12:00');
    setNewLocation('Campus LEPAEH');
  };

  // Render Category Badge helper
  const renderCategoryBadge = (type: 'activity' | 'event' | 'meeting') => {
    switch (type) {
      case 'activity':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-[#00209F]/10 text-[#00209F] dark:bg-[#00209F]/20 dark:text-blue-300 border border-[#00209F]/20">
            Activités
          </span>
        );
      case 'event':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-[#E31837]/10 text-[#E31837] dark:bg-[#E31837]/20 dark:text-rose-400 border border-[#E31837]/20">
            Événements
          </span>
        );
      case 'meeting':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-gray-300 border border-slate-200 dark:border-white/10">
            Réunions
          </span>
        );
    }
  };

  return (
    <div className="space-y-8 select-none w-full">
      {/* Dynamic glow decoration */}
      <div className="absolute -inset-[100%] max-w-[300%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00209F]/5 via-[#E31837]/5 to-transparent opacity-50 dark:opacity-30 blur-[120px] pointer-events-none mix-blend-screen z-0" />

      {/* Header section with Glassmorphic Accent */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100 dark:border-white/15 relative z-10">
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#E31837] mb-1 block">
            Planification & Événements
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
            Agenda <span className="text-[#E31837]">Interactif</span>
          </h2>
        </div>

        {role === 'admin' && (
          <button
            onClick={() => {
              setNewDay(selectedDay);
              setShowAddModal(true);
            }}
            className="relative group overflow-hidden rounded-xl flex items-center justify-center px-5 py-3 cursor-pointer shadow-[0_4px_20px_rgba(227,24,55,0.15)] hover:shadow-[0_4px_30px_rgba(0,32,159,0.3)] transition-all"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#00209F] to-[#E31837] transition-all duration-300" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#E31837] to-[#00209F] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 font-bold uppercase tracking-widest text-[11px] text-white flex items-center gap-2">
              <Plus className="w-4 h-4" /> Planifier un événement
            </span>
          </button>
        )}
      </div>

      {/* Main Grid: Left Calendar / Right List side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 items-start">
        
        {/* Left Side: Modern Interactive Calendar (7 Cols on large screen) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white/40 dark:bg-white/5 backdrop-blur-xl rounded-[2rem] border border-[#00209F]/10 dark:border-white/10 p-5 sm:p-6 shadow-sm card-glow">
            
            {/* Calendar Controls */}
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-gray-100 dark:border-white/5">
              <div className="flex items-center gap-1">
                <h3 className="text-lg font-black font-serif text-[#00209F] dark:text-white uppercase tracking-wider">
                  {monthNames[currentMonth]}
                </h3>
                <span className="text-xs font-extrabold text-[#E31837] ml-1 px-2.5 py-0.5 rounded-full bg-[#E31837]/10">
                  {currentYear}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={setTodayMonth}
                  className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-[#00209F] dark:text-slate-350 dark:hover:text-white bg-white/40 dark:bg-white/5 cursor-pointer transition-all hover:bg-slate-50"
                >
                  Aujourd'hui
                </button>
                <button
                  onClick={prevMonth}
                  className="p-1.5 rounded-lg border border-gray-200 dark:border-white/10 text-slate-500 hover:text-[#00209F] dark:text-slate-350 dark:hover:text-white cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5 transition-all"
                  aria-label="Mois précédent"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextMonth}
                  className="p-1.5 rounded-lg border border-gray-200 dark:border-white/10 text-slate-500 hover:text-[#00209F] dark:text-slate-350 dark:hover:text-white cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5 transition-all"
                  aria-label="Mois suivant"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Grid Header: Days of Week */}
            <div className="grid grid-cols-7 gap-2 text-center mb-2">
              {daysOfWeek.map((day, idx) => (
                <div key={idx} className="text-[10px] font-black text-slate-450 dark:text-slate-400 py-1 uppercase tracking-widest">
                  {day}
                </div>
              ))}
            </div>

            {/* Grid Body: Month Calendar Days */}
            <div className="grid grid-cols-7 gap-1.5 relative">
              {/* Previous Month Pad Padding */}
              {Array.from({ length: firstDayIndex }).map((_, idx) => {
                const dayNum = daysInPrevMonth - firstDayIndex + idx + 1;
                return (
                  <div
                    key={`prev-${idx}`}
                    className="aspect-square flex flex-col justify-between p-2 rounded-xl border border-transparent text-slate-300 dark:text-gray-700 font-light text-xs pointer-events-none select-none"
                  >
                    <span>{dayNum}</span>
                  </div>
                );
              })}

              {/* Current Month Days */}
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const dayNum = idx + 1;
                const dateEvents = getEventsForDate(dayNum, true);
                
                // Active calendar checks
                const isSelected = selectedDay === dayNum;
                const isToday = 
                  dayNum === today.getDate() && 
                  currentMonth === today.getMonth() && 
                  currentYear === today.getFullYear();

                return (
                  <button
                    key={`curr-${dayNum}`}
                    type="button"
                    onClick={() => setSelectedDay(dayNum)}
                    className={`aspect-square flex flex-col justify-between p-1.5 sm:p-2.5 rounded-xl border transition-all relative group cursor-pointer ${
                      isSelected 
                        ? 'bg-gradient-to-br from-[#00209F]/10 to-[#E31837]/10 border-solid border-[#00209F] shadow-inner dark:border-white/40 ring-1 ring-[#00209F]/30' 
                        : isToday
                          ? 'border-dashed border-[#E31837] bg-[#E31837]/5 dark:bg-[#E31837]/10'
                          : 'border-transparent hover:border-gray-200 dark:hover:border-white/10 hover:bg-slate-50/50 dark:hover:bg-white/5'
                    }`}
                  >
                    {/* Day number */}
                    <span className={`text-xs ml-0.5 sm:ml-1 font-bold ${
                      isSelected 
                        ? 'text-[#00209F] dark:text-white font-extrabold scale-110' 
                        : isToday 
                          ? 'text-[#E31837] font-extrabold'
                          : 'text-slate-700 dark:text-slate-300'
                    }`}>
                      {dayNum}
                    </span>

                    {/* Today Badge Glow / Mini Dot */}
                    {isToday && !isSelected && (
                      <span className="absolute top-1.5 right-1.5 w-1 h-1 rounded-full bg-[#E31837] animate-ping" />
                    )}

                    {/* Dots indicator container underneath */}
                    <div className="flex gap-1 justify-center w-full mt-1.5">
                      {dateEvents.map((ev, evIdx) => {
                        let dotColor = 'bg-slate-400';
                        if (ev.category === 'activity') dotColor = 'bg-[#00209F]';
                        if (ev.category === 'event') dotColor = 'bg-[#E31837]';
                        
                        // If active filter matches, render dot prominently, otherwise standard opacity
                        const isMainFilter = activeFilter === 'all' || activeFilter === ev.category;

                        return (
                          <span
                            key={ev.id || evIdx}
                            className={`w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full transition-all duration-300 ${dotColor} ${
                              isMainFilter ? 'opacity-100 scale-110' : 'opacity-20'
                            }`}
                            title={ev.title}
                          />
                        );
                      })}
                    </div>
                  </button>
                );
              })}

              {/* Next Month Pad Padding */}
              {Array.from({ length: 42 - (daysInMonth + firstDayIndex) }).map((_, idx) => {
                const dayNum = idx + 1;
                return (
                  <div
                    key={`next-${idx}`}
                    className="aspect-square flex flex-col justify-between p-2 rounded-xl border border-transparent text-slate-300 dark:text-gray-700 font-light text-xs pointer-events-none select-none"
                  >
                    <span>{dayNum}</span>
                  </div>
                );
              })}
            </div>

            {/* Filter controls inside the container - Styled beautifully with horizontal scrolling for responsive states */}
            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/5 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Filtrer par Catégorie
              </div>
              
              {/* Horizontal Scroll bar for mobile and adaptive row for desktop */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none -mx-2 px-2">
                <button
                  type="button"
                  onClick={() => setActiveFilter('all')}
                  className={`px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-widest whitespace-nowrap border cursor-pointer transition-all ${
                    activeFilter === 'all'
                      ? 'bg-slate-800 text-white dark:bg-white dark:text-slate-900 border-transparent shadow'
                      : 'bg-white/50 border-gray-200 dark:bg-white/5 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10'
                  }`}
                >
                  Tous ({events.filter(e => e.date.getMonth() === currentMonth).length})
                </button>

                {/* Activités Button (Bleu) */}
                <button
                  type="button"
                  onClick={() => setActiveFilter('activity')}
                  className={`px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-widest whitespace-nowrap border cursor-pointer transition-all flex items-center gap-2 ${
                    activeFilter === 'activity'
                      ? 'bg-[#00209F] text-white border-transparent shadow-[0_4px_15px_rgba(0,32,159,0.3)] scale-102'
                      : 'bg-white/50 border-gray-200 dark:bg-white/5 dark:border-white/10 text-[#00209F] dark:text-blue-300 hover:bg-[#00209F]/5 hover:border-[#00209F]/30'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${activeFilter === 'activity' ? 'bg-white' : 'bg-[#00209F]'}`} />
                  Activités
                </button>

                {/* Événements Button (Rouge) */}
                <button
                  type="button"
                  onClick={() => setActiveFilter('event')}
                  className={`px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-widest whitespace-nowrap border cursor-pointer transition-all flex items-center gap-2 ${
                    activeFilter === 'event'
                      ? 'bg-[#E31837] text-white border-transparent shadow-[0_4px_15px_rgba(227,24,55,0.3)] scale-102'
                      : 'bg-white/50 border-gray-200 dark:bg-white/5 dark:border-white/10 text-[#E31837] dark:text-rose-400 hover:bg-[#E31837]/5 hover:border-[#E31837]/30'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${activeFilter === 'event' ? 'bg-white' : 'bg-[#E31837]'}`} />
                  Événements
                </button>

                {/* Réunions Button (Gris-bleu) */}
                <button
                  type="button"
                  onClick={() => setActiveFilter('meeting')}
                  className={`px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-widest whitespace-nowrap border cursor-pointer transition-all flex items-center gap-2 ${
                    activeFilter === 'meeting'
                      ? 'bg-slate-500 text-white dark:bg-slate-400 dark:text-slate-900 border-transparent shadow-sm scale-102'
                      : 'bg-white/50 border-gray-200 dark:bg-white/5 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${activeFilter === 'meeting' ? 'bg-white' : 'bg-slate-450 dark:bg-gray-300'}`} />
                  Réunions
                </button>
              </div>
            </div>
            
          </div>
        </div>

        {/* Right Side: Detailed Event Lists (5 Cols on large screen) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Active Title Section for list */}
          <div className="bg-white/40 dark:bg-white/5 backdrop-blur-xl rounded-[2rem] border border-[#00209F]/10 dark:border-white/10 p-6 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 mb-6 pb-2 border-b border-gray-100 dark:border-white/5">
              <div className="flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-[#E31837]" />
                <h3 className="text-base font-bold text-slate-800 dark:text-white">
                  Événements du <span className="text-[#00209F] dark:text-blue-300">{selectedDay} {monthNames[currentMonth]}</span>
                </h3>
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-450">
                {selectedDayEvents.length} {selectedDayEvents.length > 1 ? 'items' : 'item'}
              </span>
            </div>

            {/* List scroll container */}
            <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
              <AnimatePresence mode="popLayout">
                {selectedDayEvents.length > 0 ? (
                  selectedDayEvents.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.25, delay: index * 0.05 }}
                      className="p-5 rounded-2xl bg-white/65 dark:bg-black/20 border border-gray-200/60 dark:border-white/5 shadow-sm space-y-3 relative group overflow-hidden"
                    >
                      {/* Accent corner line glow based on category */}
                      <div className={`absolute top-0 left-0 w-1 h-full ${
                        item.category === 'activity' ? 'bg-[#00209F]' : item.category === 'event' ? 'bg-[#E31837]' : 'bg-slate-400'
                      }`} />

                      <div className="flex items-start justify-between gap-3 pl-1">
                        <div className="space-y-1">
                          {renderCategoryBadge(item.category)}
                          <h4 className="text-sm font-bold text-slate-850 dark:text-white leading-tight mt-1.5 group-hover:text-[#E31837] dark:group-hover:text-amber-300 transition-colors">
                            {item.title}
                          </h4>
                        </div>
                      </div>

                      <p className="text-xs font-light text-slate-500 dark:text-gray-400 leading-relaxed pl-1">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2.5 border-t border-dashed border-gray-100 dark:border-white/5 pl-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#E31837]" />
                          {item.timeRange}
                        </span>
                        <span className="flex items-center gap-1 max-w-[200px] truncate">
                          <MapPin className="w-3.5 h-3.5 text-[#00209F] dark:text-blue-300 shrink-0" />
                          <span className="truncate">{item.location}</span>
                        </span>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-12 px-6 text-center text-slate-400 dark:text-slate-500 flex flex-col items-center justify-center gap-3"
                  >
                    <div className="w-12 h-12 rounded-full border border-dashed border-gray-200 dark:border-white/10 flex items-center justify-center text-slate-350 dark:text-slate-600">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-600 dark:text-slate-400">Pas d'événements prévus</p>
                      <p className="text-[11px] font-light text-slate-400 dark:text-gray-500">
                        Aucun item pour le filtre de catégorie sélectionné sur ce jour.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Quick Recap of All Active Month Events */}
          <div className="bg-white/30 dark:bg-[#030712]/40 backdrop-blur-md rounded-[2rem] border border-gray-200 dark:border-white/5 p-6 shadow-sm">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#00209F] dark:text-gray-300 mb-4 flex items-center justify-between">
              <span>Vue d'ensemble : {monthNames[currentMonth]}</span>
              <span className="text-[#E31837]">{monthlyFilteredEvents.length} au total</span>
            </h4>
            
            <div className="space-y-2.5">
              {monthlyFilteredEvents.slice(0, 3).map((event) => (
                <div 
                  key={event.id}
                  onClick={() => setSelectedDay(event.date.getDate())}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer border border-transparent hover:border-gray-100 dark:hover:border-white/5 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-lg flex flex-col items-center justify-center text-[10px] font-black shrink-0 ${
                      event.category === 'activity' 
                        ? 'bg-[#00209F]/10 text-[#00209F]' 
                        : event.category === 'event' 
                          ? 'bg-[#E31837]/10 text-[#E31837]' 
                          : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                    }`}>
                      <span>{event.date.getDate()}</span>
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 dark:text-white truncate max-w-[170px] sm:max-w-xs">{event.title}</p>
                      <p className="text-[10px] font-light text-slate-400 dark:text-gray-500">{event.timeRange}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </div>
              ))}
              {monthlyFilteredEvents.length > 3 && (
                <div className="text-center pt-1">
                  <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                    + {monthlyFilteredEvents.length - 3} autres événements ce mois-ci
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Dynamic Pop-up Modal Form: Planifier un Événement */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop slide-in */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white dark:bg-[#0b101d] rounded-[2rem] border border-[#00209F]/20 dark:border-white/15 w-full max-w-lg overflow-hidden shadow-2xl relative z-10 card-glow p-6 sm:p-8"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="absolute top-6 right-6 p-1.5 rounded-lg border border-gray-100 dark:border-white/15 text-slate-400 hover:text-[#E31837] dark:hover:text-white transition-all cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-6">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#E31837] mb-1 block">
                  Nouveauté
                </span>
                <h3 className="text-xl font-bold font-serif text-[#00209F] dark:text-white pr-6">
                  Planifier un <span className="text-[#E31837]">Nouvel Événement</span>
                </h3>
              </div>

              <form onSubmit={handleAddEvent} className="space-y-4">
                
                {/* Title Line */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-[#00209F] dark:text-gray-300 ml-1">
                    Titre de la tâche / événement
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Ex: Conférence Réforme Académique"
                    className="block w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#00209F] transition-all"
                  />
                </div>

                {/* Event Type / Category Selector Grid */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-[#00209F] dark:text-gray-300 ml-1">
                    Catégorie d'événement
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setNewType('activity')}
                      className={`py-2 rounded-xl text-xs font-bold transition-all text-center border cursor-pointer ${
                        newType === 'activity'
                          ? 'bg-[#00209F] text-white border-transparent'
                          : 'bg-slate-50 dark:bg-white/5 border-gray-200 dark:border-white/10 text-[#00209F] dark:text-blue-300 hover:bg-[#00209F]/5'
                      }`}
                    >
                      Activité
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewType('event')}
                      className={`py-2 rounded-xl text-xs font-bold transition-all text-center border cursor-pointer ${
                        newType === 'event'
                          ? 'bg-[#E31837] text-white border-transparent'
                          : 'bg-slate-50 dark:bg-white/5 border-gray-200 dark:border-white/10 text-[#E31837] dark:text-rose-400 hover:bg-[#E31837]/5'
                      }`}
                    >
                      Événement
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewType('meeting')}
                      className={`py-2 rounded-xl text-xs font-bold transition-all text-center border cursor-pointer ${
                        newType === 'meeting'
                          ? 'bg-slate-500 text-white border-transparent'
                          : 'bg-slate-50 dark:bg-white/5 border-gray-200 dark:border-white/10 text-slate-600 dark:text-slate-350 hover:bg-slate-100'
                      }`}
                    >
                      Réunion
                    </button>
                  </div>
                </div>

                {/* Day of Month selection & Time */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-[#00209F] dark:text-gray-300 ml-1">
                      Jour de ce mois ({monthNames[currentMonth]})
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={daysInMonth}
                      value={newDay}
                      onChange={(e) => setNewDay(Math.min(daysInMonth, Math.max(1, Number(e.target.value))))}
                      className="block w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#00209F] transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-[#00209F] dark:text-gray-300 ml-1">
                      Plage horaire
                    </label>
                    <input
                      type="text"
                      required
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      placeholder="Ex: 14:00 - 15:30"
                      className="block w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#00209F] transition-all"
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-[#00209F] dark:text-gray-300 ml-1">
                    Lieu ou Lien Virtuel
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      placeholder="Ex: Bureau National / Zoom"
                      className="block w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#00209F] transition-all"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-[#00209F] dark:text-gray-300 ml-1">
                    Description / Détails additionnels
                  </label>
                  <textarea
                    rows={3}
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="Saisissez la description du plan d'action..."
                    className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#00209F] transition-all resize-none"
                  />
                </div>

                {/* Action controls */}
                <div className="flex gap-3 justify-end pt-4 border-t border-gray-100 dark:border-white/5">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-5 py-3 rounded-xl border border-gray-200 dark:border-white/10 text-slate-500 dark:text-slate-350 hover:text-slate-900 dark:hover:text-white transition-all text-xs font-black tracking-widest uppercase cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="relative group overflow-hidden rounded-xl flex items-center justify-center px-6 py-3 cursor-pointer shadow-[0_4px_15px_rgba(0,32,159,0.2)] transition-all"
                  >
                    <div className="absolute inset-0 bg-[#00209F] hover:bg-[#E31837] transition-all duration-300" />
                    <span className="relative z-10 font-bold uppercase tracking-widest text-[11px] text-white flex items-center gap-1 leading-none">
                      Confirmer / Ajouter
                    </span>
                  </button>
                </div>

              </form>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
