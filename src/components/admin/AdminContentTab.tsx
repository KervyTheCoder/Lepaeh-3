import React from 'react';
import { Compass, Briefcase, Megaphone, BookOpen, ChevronDown, ChevronRight, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminContentTabProps {
  expandedSection: string | null;
  setExpandedSection: (section: string | null) => void;
  activeCMSKey: string;
  setActiveCMSKey: (key: string) => void;
  activeCMSItem: any;
  editorText: string;
  setEditorText: (text: string) => void;
  handleSaveCMSContent: () => void;
}

export default function AdminContentTab({
  expandedSection,
  setExpandedSection,
  activeCMSKey,
  setActiveCMSKey,
  activeCMSItem,
  editorText,
  setEditorText,
  handleSaveCMSContent
}: AdminContentTabProps) {
  return (
    <div className="space-y-6">
      <div className="pb-3 border-b border-gray-200 dark:border-white/10 text-left flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight mb-2 uppercase">
            EDITION & CMS <span className="text-[#E31837]">DES SEGMENTS</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-light mt-0.5">
            Modifiez les textes, objectifs, images de la page de garde ou les configurations cinématiques des départements.
          </p>
        </div>
        
        {/* Unified drop down select (menu déroulant) */}
        <div className="w-full md:w-72 bg-white/70 dark:bg-slate-900/40 p-2.5 rounded-2xl border border-gray-200 dark:border-white/10 text-left shrink-0">
          <label className="block text-[8px] font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1 font-bold">
            MENU DÉROULANT DES SEGMENTS :
          </label>
          <select
            value={activeCMSKey}
            onChange={(e) => {
              const key = e.target.value;
              setActiveCMSKey(key);
              if (key.startsWith('org_')) setExpandedSection('organisation');
              if (key.startsWith('team_')) setExpandedSection('team');
              if (key.startsWith('media_')) setExpandedSection('media');
              if (key.startsWith('prog_')) setExpandedSection('programmes');
            }}
            className="w-full text-xs font-bold bg-white dark:bg-[#0c101d] border border-gray-300 dark:border-slate-850 text-slate-700 dark:text-slate-200 rounded-lg px-2.5 py-2 cursor-pointer focus:outline-none focus:border-[#E31837]"
          >
            <optgroup label="Organisation" className="bg-white dark:bg-[#030712] font-black text-[#00209F]">
              <option value="org_missions">Missions Globales</option>
              <option value="org_vision">Vision Institutionnelle</option>
              <option value="org_valeurs">Valeurs & Charte</option>
            </optgroup>
            <optgroup label="Notre Team" className="bg-white dark:bg-[#030712] font-black text-[#E31837]">
              <option value="team_membres">Membres & Conseil</option>
              <option value="team_engrenages">Pôles & Engrenages</option>
            </optgroup>
            <optgroup label="Nos Médias" className="bg-white dark:bg-[#030712] font-black text-[#00209F]">
              <option value="media_articles">Nos Articles</option>
              <option value="media_news">News & Alertes</option>
            </optgroup>
            <optgroup label="Académie & Programmes" className="bg-white dark:bg-[#030712] font-black text-[#E31837]">
              <option value="prog_formations">Formations / Syllabus</option>
              <option value="prog_evenements">Événements / Séances</option>
            </optgroup>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Sidebar navigation controls */}
        <div className="md:col-span-4 space-y-3">
          
          {/* Section 1: Organisation */}
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white/40 dark:bg-black/20 overflow-hidden">
            <button
              onClick={() => setExpandedSection(expandedSection === 'organisation' ? null : 'organisation')}
              className="w-full flex items-center justify-between p-4 bg-gray-50/50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 font-bold">
                <Compass className="w-4 h-4 text-[#00209F]" /> Organisation
              </span>
              {expandedSection === 'organisation' ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>
            
            <AnimatePresence>
              {expandedSection === 'organisation' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-t border-gray-200 dark:border-white/10 bg-gray-100/30 dark:bg-black/40 text-left"
                >
                  <div className="p-1 px-2.5 divide-y divide-gray-250 dark:divide-white/5">
                    <button
                      onClick={() => setActiveCMSKey('org_missions')}
                      className={`w-full text-left py-2 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                        activeCMSKey === 'org_missions' ? 'text-[#E31837] bg-white dark:bg-slate-800/40 font-bold' : 'text-[#00209F] dark:text-slate-400 hover:text-[#E31837]'
                      }`}
                    >
                      Missions Globales
                    </button>
                    <button
                      onClick={() => setActiveCMSKey('org_vision')}
                      className={`w-full text-left py-2 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                        activeCMSKey === 'org_vision' ? 'text-[#E31837] bg-white dark:bg-slate-800/40 font-bold' : 'text-[#00209F] dark:text-slate-400 hover:text-[#E31837]'
                      }`}
                    >
                      Vision Institutionnelle
                    </button>
                    <button
                      onClick={() => setActiveCMSKey('org_valeurs')}
                      className={`w-full text-left py-2 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                        activeCMSKey === 'org_valeurs' ? 'text-[#E31837] bg-white dark:bg-slate-800/40 font-bold' : 'text-[#00209F] dark:text-slate-400 hover:text-[#E31837]'
                      }`}
                    >
                      Valeurs & Charte
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Section 2: Team */}
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white/40 dark:bg-black/20 overflow-hidden">
            <button
              onClick={() => setExpandedSection(expandedSection === 'team' ? null : 'team')}
              className="w-full flex items-center justify-between p-4 bg-gray-50/50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 font-bold">
                <Briefcase className="w-4 h-4 text-[#E31837]" /> Notre Team
              </span>
              {expandedSection === 'team' ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>
            
            <AnimatePresence>
              {expandedSection === 'team' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-t border-gray-200 dark:border-white/10 bg-gray-100/30 dark:bg-black/40 text-left"
                >
                  <div className="p-1 px-2.5 divide-y divide-gray-250 dark:divide-white/5">
                    <button
                      onClick={() => setActiveCMSKey('team_membres')}
                      className={`w-full text-left py-2 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                        activeCMSKey === 'team_membres' ? 'text-[#E31837] bg-white dark:bg-slate-800/40 font-bold' : 'text-[#00209F] dark:text-slate-400 hover:text-[#E31837]'
                      }`}
                    >
                      Membres & Conseil
                    </button>
                    <button
                      onClick={() => setActiveCMSKey('team_engrenages')}
                      className={`w-full text-left py-2 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                        activeCMSKey === 'team_engrenages' ? 'text-[#E31837] bg-white dark:bg-slate-800/40 font-bold' : 'text-[#00209F] dark:text-slate-400 hover:text-[#E31837]'
                      }`}
                    >
                      Pôles & Engrenages
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Section 3: Média */}
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white/40 dark:bg-black/20 overflow-hidden">
            <button
              onClick={() => setExpandedSection(expandedSection === 'media' ? null : 'media')}
              className="w-full flex items-center justify-between p-4 bg-gray-50/50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 font-bold">
                <Megaphone className="w-4 h-4 text-[#00209F]" /> Nos Médias
              </span>
              {expandedSection === 'media' ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>
            
            <AnimatePresence>
              {expandedSection === 'media' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-t border-gray-200 dark:border-white/10 bg-gray-100/30 dark:bg-black/40 text-left"
                >
                  <div className="p-1 px-2.5 divide-y divide-gray-250 dark:divide-white/5">
                    <button
                      onClick={() => setActiveCMSKey('media_articles')}
                      className={`w-full text-left py-2 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                        activeCMSKey === 'media_articles' ? 'text-[#E31837] bg-white dark:bg-slate-800/40 font-bold' : 'text-[#00209F] dark:text-slate-400 hover:text-[#E31837]'
                      }`}
                    >
                      Nos Articles
                    </button>
                    <button
                      onClick={() => setActiveCMSKey('media_news')}
                      className={`w-full text-left py-2 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                        activeCMSKey === 'media_news' ? 'text-[#E31837] bg-white dark:bg-slate-800/40 font-bold' : 'text-[#00209F] dark:text-slate-400 hover:text-[#E31837]'
                      }`}
                    >
                      News & Alertes
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Section 4: Programmes */}
          <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white/40 dark:bg-black/20 overflow-hidden">
            <button
              onClick={() => setExpandedSection(expandedSection === 'programmes' ? null : 'programmes')}
              className="w-full flex items-center justify-between p-4 bg-gray-50/50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 font-bold">
                <BookOpen className="w-4 h-4 text-[#E31837]" /> Académie & Progs
              </span>
              {expandedSection === 'programmes' ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>
            
            <AnimatePresence>
              {expandedSection === 'programmes' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-t border-gray-200 dark:border-white/10 bg-gray-100/30 dark:bg-black/40 text-left"
                >
                  <div className="p-1 px-2.5 divide-y divide-gray-250 dark:divide-white/5">
                    <button
                      onClick={() => setActiveCMSKey('prog_formations')}
                      className={`w-full text-left py-2 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                        activeCMSKey === 'prog_formations' ? 'text-[#E31837] bg-white dark:bg-slate-800/40 font-bold' : 'text-[#00209F] dark:text-slate-400 hover:text-[#E31837]'
                      }`}
                    >
                      Formations / Syllabus
                    </button>
                    <button
                      onClick={() => setActiveCMSKey('prog_evenements')}
                      className={`w-full text-left py-2 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                        activeCMSKey === 'prog_evenements' ? 'text-[#E31837] bg-white dark:bg-slate-800/40 font-bold' : 'text-[#00209F] dark:text-slate-400 hover:text-[#E31837]'
                      }`}
                    >
                      Événements / Séances
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Central Editor component block */}
        <div className="md:col-span-8 p-6 sm:p-8 rounded-[2.5rem] bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-white/10 shadow-sm space-y-4">
          <div className="flex items-baseline justify-between border-b border-gray-200 dark:border-white/10 pb-3 text-left">
            <div>
              <span className="text-[9px] font-black uppercase text-[#E31837] tracking-widest block font-bold">
                CMS EDITEUR EN DIRECT
              </span>
              <h4 className="text-sm font-extrabold text-[#00209F] dark:text-white">
                {activeCMSItem?.title || 'Segment de Contenu'}
              </h4>
            </div>
            <span className="text-[10px] font-mono text-slate-450 dark:text-slate-500">
              Dernier Sync: {activeCMSItem?.updatedAt || 'Jamais'}
            </span>
          </div>

          <div className="space-y-1.5 text-left">
            <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 ml-1 font-bold">
              Corps du Segment de Texte
            </label>
            <textarea
              value={editorText}
              onChange={(e) => setEditorText(e.target.value)}
              rows={8}
              className="block w-full text-sm font-mono p-4 bg-white/70 dark:bg-black/60 border border-gray-200 dark:border-white/10 rounded-xl text-emerald-600 dark:text-emerald-400 placeholder-slate-400 focus:outline-none focus:border-[#E31837] focus:dark:border-amber-500 leading-relaxed shadow-inner"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-gray-200 dark:border-white/10 text-xs text-slate-500 text-left">
            <div className="flex items-center gap-1.5 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span>Rendu en markdown / JSX auto-injecté</span>
            </div>

            <button
              onClick={handleSaveCMSContent}
              className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#00209F] hover:bg-[#E31837] text-xs font-black uppercase tracking-widest text-white shadow-md hover:shadow-lg transition-all cursor-pointer leading-none font-bold"
            >
              <Save className="w-4 h-4" /> Enregistrer le Segment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
