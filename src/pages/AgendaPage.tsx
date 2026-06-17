import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Clock, Calendar as CalendarIcon } from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

interface Event {
  id: string;
  title: string;
  category: string;
  date: Date;
  timeRange: string;
  location: string;
  description: string;
}

export default function AgendaPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const q = query(collection(db, 'events'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const eventsData = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title || '',
          category: data.category || '',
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

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const monthNames = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
  const dayNames = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

  const formatDate = (y: number, m: number, d: number) => {
    return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  };

  const currentMonthEvents = events.filter(event => {
    return event.date.getFullYear() === year && event.date.getMonth() === month;
  }).sort((a, b) => a.date.getTime() - b.date.getTime());

  return (
    <div className="min-h-screen w-full bg-[#f8fafc] dark:bg-[#030712] font-sans text-slate-900 dark:text-white transition-colors relative overflow-y-auto">
      <SecondaryNav />
      
      {/* 1. Background Layer (Optional extra depth) */}
      <div className="fixed inset-0 z-0 opacity-5 sm:opacity-5 dark:opacity-10 pointer-events-none select-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-red-500 rounded-full blur-[150px]" />
      </div>

      {/* 2. Opaque Centered Calendar Layer (Sticky/Relative depending on screen) */}
      <div className="relative sm:sticky sm:top-0 w-full h-auto py-8 sm:py-12 flex items-center justify-center z-30 bg-[#f8fafc] dark:bg-[#030712] shadow-2xl transition-all duration-500 border-b border-gray-200/20 dark:border-white/5">
        <div className="max-w-4xl w-[95%] sm:w-full p-6 sm:px-12 pointer-events-auto relative">
          
          {/* Superior Header - Within the opaque block for better context */}
          <div className="flex items-center gap-4 mb-4">
            <h1 className="text-xs font-bold tracking-widest uppercase text-[#00209F] dark:text-blue-300">
              Calendrier LEPAEH
            </h1>
          </div>

          <div className="flex items-center justify-between mb-8">
            <h2 className="luxury-title-left text-3xl sm:text-5xl tracking-wide dark:text-white">
              {monthNames[month]} <span className="font-semibold">{year}</span>
            </h2>
            <div className="flex items-center gap-4">
              <button 
                onClick={prevMonth}
                className="p-3 text-gray-400 hover:text-[#E31837] hover:bg-[#E31837]/5 rounded-full transition-all"
              >
                <ChevronLeft className="w-6 h-6" strokeWidth={1.5} />
              </button>
              <button 
                onClick={nextMonth}
                className="p-3 text-gray-400 hover:text-[#E31837] hover:bg-[#E31837]/5 rounded-full transition-all"
              >
                <ChevronRight className="w-6 h-6" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 mb-4">
            {dayNames.map(day => (
              <div key={day} className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest py-2">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-y-2 sm:gap-y-4 gap-x-2">
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}
            
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const hasEvent = events.some(e => 
                e.date.getDate() === day && 
                e.date.getMonth() === month && 
                e.date.getFullYear() === year
              );
              
              return (
                <div 
                  key={day} 
                  className="aspect-square flex items-center justify-center"
                >
                  <div className={`
                    w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full text-base sm:text-lg
                    transition-all duration-300
                    ${hasEvent 
                      ? 'text-[#E31837] font-bold border-2 border-[#E31837] shadow-[0_0_20px_rgba(227,24,55,0.15)] bg-[#E31837]/5' 
                      : 'text-slate-600 dark:text-gray-300 font-light hover:bg-black/5 dark:hover:bg-white/5'}
                  `}>
                    {day}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Scrolling Events Layer */}
      <div className="relative z-10 custom-scrollbar scroll-smooth pb-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-8 sm:mt-16">
          <div className="relative p-5 sm:p-12 md:p-16 rounded-[2rem] sm:rounded-[2.5rem] bg-white dark:bg-[#030712] border border-gray-100 dark:border-white/5 mb-10 shadow-lg">
            <h3 className="text-xs font-bold text-[#00209F] dark:text-blue-300 uppercase tracking-[0.3em] mb-8 sm:mb-12 border-b border-black/5 dark:border-white/10 pb-6 sm:pb-8 flex items-center justify-between">
              <span>Événements du mois</span>
              <CalendarIcon className="w-4 h-4 opacity-30" />
            </h3>

            <div className="space-y-12">
              {currentMonthEvents.length > 0 ? (
                currentMonthEvents.map(event => (
                  <div key={event.id} className="py-6 sm:py-8 border-b border-gray-100 dark:border-white/5 last:border-0 group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-12 hover:px-4 sm:hover:px-6 transition-all duration-500 px-1 hover:bg-white/40 dark:hover:bg-white/5 rounded-2xl text-left">
                    <div className="w-24 shrink-0 flex flex-col">
                      <span className="text-2xl font-bold tracking-tighter text-[#E31837]">
                        {event.date.getDate()}
                      </span>
                      <span className="text-xs uppercase tracking-widest font-bold text-gray-400">
                        {event.date.toLocaleDateString('fr-FR', { month: 'short' })}
                      </span>
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="text-xl sm:text-2xl font-bold font-serif text-slate-800 dark:text-white group-hover:text-[#E31837] dark:group-hover:text-[#E31837] transition-colors mb-2">{event.title}</h4>
                      <div className="flex flex-wrap gap-4 sm:gap-8 text-sm text-slate-500 dark:text-gray-400 font-light">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#E31837]/50" strokeWidth={1.5} />
                          <span>{event.timeRange}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#E31837]/50" strokeWidth={1.5} />
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
                      <div className="p-3 rounded-full border border-[#E31837] text-[#E31837]">
                         <ChevronRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-32 text-center text-gray-400 font-light italic">
                  <p className="text-lg">Aucun événement de prévu pour ce mois-ci.</p>
                  <p className="text-sm mt-2">Revenez bientôt pour de nouvelles mises à jour.</p>
                </div>
              )}
            </div>
            
            {/* Page Footer inside scrollable area if needed */}
            <div className="mt-40 text-center pb-20 opacity-40">
              <p className="text-xs tracking-widest uppercase">&copy; 2026 LEPAEH</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
