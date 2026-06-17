import React, { useState, useEffect } from 'react';
import { 
  PlusCircle, 
  Trash2, 
  Sparkles, 
  Loader2,
  Users,
  Search,
  UserPlus,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, onSnapshot, query, addDoc, deleteDoc, doc, orderBy, updateDoc, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';

interface Pillar {
  id: string;
  pillarName: string;
  departmentName: string;
  description: string;
  imageUrl: string;
  createdAt?: any;
}

interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

const DEPARTMENTS = [
  "DÉPARTEMENT JURIDIQUE",
  "DIRECTION DE LA COMMUNICATION",
  "DIRECTION DE LA SANTÉ ET DU BIEN-ÊTRE",
  "DIRECTION ADMINISTRATIVE ET FINANCIÈRE",
  "COMITÉ DISCIPLINAIRE",
  "DIRECTION LOGISTIQUE",
  "CONSEIL D'ADMINISTRATION",
  "DIRECTION MARKETING",
  "DÉPARTEMENT ÉDUCATIF ET CULTUREL",
  "DÉPARTEMENT TECHNOLOGIQUE"
];

export default function AdminOrganisationTab() {
  const [activeSubTab, setActiveSubTab] = useState<'manage' | 'nominate'>('manage');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Pillar Form State
  const [pillarName, setPillarName] = useState('');
  const [departmentName, setDepartmentName] = useState(DEPARTMENTS[0]);
  const [pillarDescription, setPillarDescription] = useState('');
  const [pillarImageUrl, setPillarImageUrl] = useState('');

  // Logic to calculate Pillars in real-time
  const [pillars, setPillars] = useState<Pillar[]>([]);
  const [isLoadingPillars, setIsLoadingPillars] = useState(true);
  const [confirmDeletePillarId, setConfirmDeletePillarId] = useState<string | null>(null);

  // Nomination State
  const [allUsers, setAllUsers] = useState<UserAccount[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<UserAccount | null>(null);
  const [nominationDept, setNominationDept] = useState(DEPARTMENTS[0]);
  const [isNominating, setIsNominating] = useState(false);

  const triggerToast = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => {
      setSuccessMessage(null);
    }, 4000);
  };

  // Real-time fetch Pillars
  useEffect(() => {
    const q = query(collection(db, 'pillars'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Pillar[];
      setPillars(data);
      setIsLoadingPillars(false);
    });
    return () => unsubscribe();
  }, []);

  // Fetch users for nomination
  useEffect(() => {
    if (activeSubTab === 'nominate') {
      const fetchUsers = async () => {
        try {
          const snapshot = await getDocs(collection(db, 'users'));
          const usersData = snapshot.docs.map(doc => {
            const data = doc.data();
            return {
              id: doc.id,
              ...data,
              name: data.name || `${data.firstName || ''} ${data.lastName || ''}`.trim() || 'Utilisateur sans nom'
            };
          }) as UserAccount[];
          setAllUsers(usersData);
        } catch (error) {
          console.error("Error fetching users:", error);
        }
      };
      fetchUsers();
    }
  }, [activeSubTab]);

  const handleAddPillar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pillarName.trim() || !pillarDescription.trim()) {
      alert('Veuillez entrer un nom et une description.');
      return;
    }

    try {
      await addDoc(collection(db, 'pillars'), {
        pillarName,
        departmentName,
        description: pillarDescription,
        imageUrl: pillarImageUrl || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80',
        createdAt: new Date()
      });
      triggerToast(`Le chef départemental "${pillarName}" a été ajouté.`);
      setPillarName('');
      setPillarDescription('');
      setPillarImageUrl('');
    } catch (error) {
      console.error("Error adding pillar:", error);
      alert('Erreur lors de l\'ajout du chef.');
    }
  };

  const handleNominate = async () => {
    if (!selectedUser) return;
    setIsNominating(true);

    try {
      const newRole = `Chef de Département: ${nominationDept}`;
      
      // 1. Update user role
      await updateDoc(doc(db, 'users', selectedUser.id), {
        role: newRole
      });

      // 2. Add to pillars collection for the department team
      await addDoc(collection(db, 'pillars'), {
        pillarName: selectedUser.name,
        departmentName: nominationDept,
        description: `Responsable du ${nominationDept}.`,
        imageUrl: selectedUser.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80',
        userId: selectedUser.id,
        createdAt: new Date()
      });

      triggerToast(`${selectedUser.name} a été nommé Chef de Département.`);
      setSelectedUser(null);
      setSearchQuery('');
    } catch (error) {
      console.error("Error nominating user:", error);
      alert('Erreur lors de la nomination.');
    } finally {
      setIsNominating(false);
    }
  };

  const handleDeletePillar = async (id: string, name: string) => {
    try {
      await deleteDoc(doc(db, 'pillars', id));
      triggerToast(`Le chef "${name}" a été retiré.`);
      setConfirmDeletePillarId(null);
    } catch (error) {
      console.error("Error deleting pillar:", error);
      alert('Erreur lors de la suppression.');
    }
  };

  const filteredUsers = allUsers.filter(u => 
    u.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email?.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5);

  return (
    <div className="space-y-8 animate-fadeIn text-slate-800 dark:text-slate-200">
      
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 right-6 z-50 bg-[#E31837] text-white text-xs font-black uppercase tracking-widest px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3 border border-red-400/20"
          >
            <Sparkles size={16} className="text-amber-300 animate-spin" />
            <span>{successMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#f8fafc] dark:bg-[#090d1a] border-b border-gray-100 dark:border-slate-800 pb-2">
        <div className="text-left">
          <h2 className="text-2xl font-black uppercase tracking-wider text-slate-900 dark:text-white font-serif">HIÉRARCHIE & ORGANISATION</h2>
          <p className="text-xs text-slate-450 dark:text-slate-400 mt-1">
            Gérez les représentants départementaux et la structure de l'organisation.
          </p>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 rounded-2xl">
          <button
            onClick={() => setActiveSubTab('manage')}
            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              activeSubTab === 'manage' 
                ? 'bg-white dark:bg-slate-800 text-[#00209F] shadow-sm' 
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Gestion
          </button>
          <button
            onClick={() => setActiveSubTab('nominate')}
            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              activeSubTab === 'nominate' 
                ? 'bg-white dark:bg-slate-800 text-[#00209F] shadow-sm' 
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Nomination
          </button>
        </div>
      </div>

      {activeSubTab === 'manage' ? (
        <div className="flex flex-col gap-10 items-center">
          <div className="w-full max-w-5xl bg-white/50 dark:bg-slate-950/20 backdrop-blur-md border border-gray-200/60 dark:border-slate-800/40 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-6 border-b border-gray-100 dark:border-slate-800 pb-4">
              <div className="p-2 rounded-xl bg-blue-500/10 text-[#00209F]">
                <PlusCircle size={20} />
              </div>
              <div className="text-left">
                <h3 className="text-sm font-black uppercase text-slate-800 dark:text-white tracking-wider">Nouveau Chef Départemental</h3>
                <p className="text-[10px] text-slate-400">Ajoutez manuellement un responsable départemental.</p>
              </div>
            </div>

            <form onSubmit={handleAddPillar} className="space-y-4 text-left">
              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Nom du responsable (Chef)</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Jean Dupont"
                  value={pillarName}
                  onChange={(e) => setPillarName(e.target.value)}
                  className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-205 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Nom du département</label>
                <select
                  required
                  value={departmentName}
                  onChange={(e) => setDepartmentName(e.target.value)}
                  className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-205 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                >
                  {DEPARTMENTS.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Description / Mandat</label>
                <textarea
                  required
                  placeholder="Description concise des missions..."
                  value={pillarDescription}
                  onChange={(e) => setPillarDescription(e.target.value)}
                  rows={3}
                  className="w-full text-xs px-4 py-2 bg-white/85 dark:bg-black/35 border border-gray-205 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">URL Image (Photo de profil)</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={pillarImageUrl}
                  onChange={(e) => setPillarImageUrl(e.target.value)}
                  className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-205 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:scale-[1.01] transition-all shadow-md mt-4 cursor-pointer"
              >
                <PlusCircle size={15} />
                Enregistrer le Chef
              </button>
            </form>
          </div>

          <div className="w-full max-w-5xl space-y-4">
            <div className="flex items-center gap-2 mb-4 px-2">
              <Users size={16} className="text-[#00209F]" />
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 dark:text-white">Registre des Chefs Départementaux ({pillars.length})</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[800px] overflow-y-auto pr-2">
              {isLoadingPillars ? (
                <div className="flex flex-col items-center justify-center py-20 col-span-full">
                  <Loader2 className="w-8 h-8 text-[#00209F] animate-spin mb-4" />
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Initialisation...</p>
                </div>
              ) : pillars.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-10 bg-white/50 dark:bg-slate-950/20 rounded-3xl border border-dashed border-gray-200 col-span-full">Aucun responsable départemental enregistré.</p>
              ) : (
                pillars.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="p-4 bg-white/85 dark:bg-slate-900/60 border border-gray-200/50 dark:border-slate-800/60 rounded-2xl flex items-center justify-between gap-4 shadow-sm hover:border-[#00209F]/30 transition-all group"
                  >
                    <div className="flex items-center gap-4 min-w-0 text-left">
                      <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-gray-100 shadow-sm">
                        <img src={pillar.imageUrl} alt={pillar.pillarName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-black text-slate-900 dark:text-white truncate uppercase tracking-wide">
                          {pillar.pillarName}
                        </h4>
                        <p className="text-[9px] text-[#E31837] font-black uppercase tracking-widest truncate">
                          {pillar.departmentName}
                        </p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1 leading-relaxed mt-1">
                          {pillar.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {confirmDeletePillarId === pillar.id ? (
                        <div className="flex items-center gap-1.5 animate-fadeIn">
                          <button
                            type="button"
                            onClick={() => handleDeletePillar(pillar.id, pillar.pillarName)}
                            className="bg-red-600 text-white px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20"
                          >
                            Confirmer
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeletePillarId(null)}
                            className="bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
                          >
                            Annuler
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeletePillarId(pillar.id)}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-[#E31837] border border-[#E31837]/20 hover:bg-[#E31837] hover:text-white transition-all opacity-0 group-hover:opacity-100 shadow-sm"
                        >
                          <Trash2 size={12} />
                          Dénommer
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-10 items-center">
          <div className="w-full max-w-4xl bg-white/50 dark:bg-slate-950/20 backdrop-blur-md border border-gray-200/60 dark:border-slate-800/40 rounded-3xl p-8 shadow-xl">
             <div className="flex items-center gap-3 mb-8 border-b border-gray-100 dark:border-slate-800 pb-4">
              <div className="p-2 rounded-xl bg-red-500/10 text-[#E31837]">
                <UserPlus size={20} />
              </div>
              <div className="text-left">
                <h3 className="text-sm font-black uppercase text-slate-800 dark:text-white tracking-wider">Nominer un Chef</h3>
                <p className="text-[10px] text-slate-400">Transformez un boursier en responsable départemental.</p>
              </div>
            </div>

            <div className="space-y-6 text-left">
              <div className="relative">
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-2">Rechercher un membre</label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    placeholder="Entrez un nom ou un email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/85 dark:bg-black/35 border border-gray-205 dark:border-slate-800 rounded-2xl focus:border-[#00209F] outline-none text-sm text-slate-900 dark:text-white transition-all shadow-inner"
                  />
                </div>

                {searchQuery.length > 0 && !selectedUser && (
                  <div className="absolute z-10 w-full mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-fadeInUp">
                    {filteredUsers.length > 0 ? (
                      <div className="divide-y divide-slate-100 dark:divide-slate-800">
                        {filteredUsers.map(user => (
                          <button
                            key={user.id}
                            onClick={() => setSelectedUser(user)}
                            className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left group"
                          >
                            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#00209F] font-black text-xs shrink-0 overflow-hidden">
                              {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : (user.name?.charAt(0) || "?")}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-black text-slate-900 dark:text-white truncate uppercase tracking-wide group-hover:text-[#00209F] transition-colors">{user.name}</p>
                              <p className="text-[10px] text-slate-400 truncate font-mono">{user.email}</p>
                            </div>
                            <ChevronRight size={14} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="p-8 text-center">
                        <p className="text-xs text-slate-400">Aucun utilisateur trouvé.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <AnimatePresence mode="wait">
                {selectedUser ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-6 bg-blue-50/30 dark:bg-blue-900/10 border border-blue-200/50 dark:border-blue-800/30 rounded-3xl space-y-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 border-2 border-white dark:border-slate-800 shadow-md flex items-center justify-center text-[#00209F] font-black text-lg overflow-hidden">
                          {selectedUser.avatar ? <img src={selectedUser.avatar} className="w-full h-full object-cover" /> : (selectedUser.name?.charAt(0) || "?")}
                        </div>
                        <div>
                          <p className="text-xs font-black uppercase tracking-widest text-[#00209F] dark:text-blue-400">Utilisateur sélectionné</p>
                          <h4 className="text-lg font-black text-slate-900 dark:text-white leading-tight uppercase font-serif">{selectedUser.name}</h4>
                        </div>
                      </div>
                      <button 
                        onClick={() => setSelectedUser(null)}
                        className="text-[10px] font-black uppercase text-[#E31837] hover:underline"
                      >
                        Changer
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                      <div>
                        <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-2">Choisir le département</label>
                        <select
                          value={nominationDept}
                          onChange={(e) => setNominationDept(e.target.value)}
                          className="w-full text-xs px-4 py-4 bg-white dark:bg-black/35 border border-blue-200 dark:border-blue-800/40 rounded-2xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white font-bold transition-all"
                        >
                          {DEPARTMENTS.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                          ))}
                        </select>
                      </div>
                      
                      <button
                        onClick={handleNominate}
                        disabled={isNominating}
                        className="w-full flex items-center justify-center gap-2 py-4 bg-[#00209F] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed group"
                      >
                        {isNominating ? (
                          <Loader2 className="animate-spin" size={14} />
                        ) : (
                          <>
                            <CheckCircle2 size={14} className="group-hover:scale-110 transition-transform" />
                            Nommer Chef de Département
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="py-20 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl flex flex-col items-center justify-center opacity-50 grayscale">
                    <UserPlus size={40} className="text-slate-300 mb-4" />
                    <p className="text-xs font-black uppercase tracking-widest text-slate-400">Recherchez un membre pour commencer</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* List of Nominated Chiefs */}
          <div className="w-full max-w-5xl space-y-4">
            <div className="flex items-center gap-2 mb-4 px-2">
              <Users size={16} className="text-[#E31837]" />
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 dark:text-white">Liste des Chefs Départementaux ({pillars.length})</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {isLoadingPillars ? (
                <div className="flex flex-col items-center justify-center py-10 col-span-full">
                  <Loader2 className="w-6 h-6 text-[#E31837] animate-spin" />
                </div>
              ) : pillars.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-10 bg-white/50 dark:bg-slate-950/20 rounded-3xl border border-dashed border-gray-200 col-span-full">
                  Aucun chef n'a été nominé pour le moment.
                </p>
              ) : (
                pillars.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="p-4 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/60 rounded-2xl flex items-center justify-between gap-3 shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-slate-100 dark:border-slate-800">
                        <img src={pillar.imageUrl} alt={pillar.pillarName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-[11px] font-black text-slate-900 dark:text-white truncate uppercase tracking-tight">
                          {pillar.pillarName}
                        </h4>
                        <p className="text-[9px] text-[#E31837] font-black uppercase tracking-widest truncate">
                          {pillar.departmentName}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0">
                       {confirmDeletePillarId === pillar.id ? (
                        <div className="flex items-center gap-1.5 animate-fadeIn">
                          <button
                            onClick={() => handleDeletePillar(pillar.id, pillar.pillarName)}
                            className="bg-red-600 text-white px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 shadow-lg shadow-red-600/20"
                          >
                            Confirmer
                          </button>
                          <button
                            onClick={() => setConfirmDeletePillarId(null)}
                            className="bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-300 dark:hover:bg-slate-700"
                          >
                            Annuler
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmDeletePillarId(pillar.id)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-[#E31837] border border-[#E31837]/20 hover:bg-[#E31837] hover:text-white transition-all opacity-0 group-hover:opacity-100 shadow-sm"
                        >
                          <Trash2 size={12} />
                          Dénommer
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
