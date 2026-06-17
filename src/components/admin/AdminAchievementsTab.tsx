import React, { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { collection, onSnapshot, query, orderBy, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { Trash2, Edit2, Save, X, PlusCircle, Sparkles } from 'lucide-react';

export default function AdminAchievementsTab() {
  const [achievements, setAchievements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [step, setStep] = useState('');
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [confirmClearAll, setConfirmClearAll] = useState(false);

  // Real-time fetch
  useEffect(() => {
    const q = query(collection(db, 'realisations'), orderBy('step', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as any[];
      setAchievements(data);
      setLoading(false);
      
      // Auto-set next step only if not editing
      if (!editingId && data.length > 0) {
        // Find max step
        const maxStep = Math.max(...data.map(d => d.step || 0));
        setStep((maxStep + 1).toString());
      } else if (!editingId) {
        setStep('1');
      }
    });
    return () => unsubscribe();
  }, [editingId]);

  const handleAddOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const stepNum = parseInt(step, 10) || 1;
      if (editingId) {
        await updateDoc(doc(db, 'realisations', editingId), {
          step: stepNum,
          title,
          year,
          description,
          image
        });
        setEditingId(null);
      } else {
        await addDoc(collection(db, 'realisations'), {
          step: stepNum,
          title,
          year,
          description,
          image,
          createdAt: new Date()
        });
      }
      // Step auto-updates due to effect, resetting other fields:
      setTitle('');
      setYear('');
      setDescription('');
      setImage('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setStep((item.step || 1).toString());
    setTitle(item.title);
    setYear(item.year || '');
    setDescription(item.description || '');
    setImage(item.image || '');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle('');
    setYear('');
    setDescription('');
    setImage('');
    // Step resets automatically via useEffect
  };

  const deleteAchievement = async (id: string) => {
    await deleteDoc(doc(db, 'realisations', id));
    if (editingId === id) handleCancelEdit();
    setConfirmDeleteId(null);
  };

  const clearAllAchievements = async () => {
    try {
      setLoading(true);
      // We delete one by one
      for (const item of achievements) {
        await deleteDoc(doc(db, 'realisations', item.id));
      }
      if (editingId) handleCancelEdit();
      setConfirmClearAll(false);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-2xl font-bold">Gérer les Réalisations</h2>
        {achievements.length > 0 && (
          confirmClearAll ? (
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-red-600 dark:text-red-400">Tout supprimer ?</span>
              <button 
                onClick={clearAllAchievements}
                className="bg-red-600 text-white px-3 py-1.5 rounded text-sm font-bold hover:bg-red-700 transition"
              >
                Oui
              </button>
              <button 
                onClick={() => setConfirmClearAll(false)}
                className="bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white px-3 py-1.5 rounded text-sm font-bold hover:bg-slate-300 dark:hover:bg-slate-600 transition"
              >
                Non
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setConfirmClearAll(true)}
              className="flex items-center gap-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-4 py-2 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors font-medium text-sm"
            >
              <Trash2 className="w-4 h-4" />
              Tout effacer
            </button>
          )
        )}
      </div>
      
      <form onSubmit={handleAddOrUpdate} className="bg-slate-50 dark:bg-white/5 p-6 rounded-3xl space-y-4">
        <h3 className="font-bold mb-4">{editingId ? 'Modifier la réalisation' : 'Ajouter une réalisation'}</h3>
        <div className="flex gap-4">
          <input className="w-24 p-2 border rounded dark:bg-slate-800 dark:border-slate-700" type="number" placeholder="Étape #" value={step} onChange={(e) => setStep(e.target.value)} required />
          <input className="flex-1 p-2 border rounded dark:bg-slate-800 dark:border-slate-700" placeholder="Titre" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <input className="w-full p-2 border rounded dark:bg-slate-800 dark:border-slate-700" placeholder="Année" value={year} onChange={(e) => setYear(e.target.value)} />
        <textarea className="w-full p-2 border rounded dark:bg-slate-800 dark:border-slate-700" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <input className="w-full p-2 border rounded dark:bg-slate-800 dark:border-slate-700" placeholder="URL Image" value={image} onChange={(e) => setImage(e.target.value)} />
        <div className="flex gap-2">
          <button type="submit" className="bg-[#E31837] text-white px-4 py-2 rounded flex items-center gap-2">
            {editingId ? <><Save className="w-4 h-4" /> Enregistrer</> : <><PlusCircle className="w-4 h-4" /> Ajouter</>}
          </button>
          {editingId && (
            <button type="button" onClick={handleCancelEdit} className="bg-slate-500 text-white px-4 py-2 rounded flex items-center gap-2">
              <X className="w-4 h-4" /> Annuler
            </button>
          )}
        </div>
      </form>

      <div className="grid grid-cols-1 gap-4">
        {achievements.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-xl border dark:border-slate-700">
            <div>
              <p className="font-bold"><span className="text-[#E31837] mr-2">#{item.step || '?'}</span> {item.title} {item.year && `(${item.year})`}</p>
              <p className="text-sm text-slate-500">{item.description}</p>
            </div>
            <div className="flex gap-2 items-center">
              <button onClick={() => handleEdit(item)} className="text-blue-500 hover:text-blue-700 p-2"><Edit2 className="w-5 h-5" /></button>
              {confirmDeleteId === item.id ? (
                <div className="flex items-center gap-2">
                  <button onClick={() => deleteAchievement(item.id)} className="bg-red-600 text-white px-2 py-1 rounded text-xs font-bold hover:bg-red-700">Oui</button>
                  <button onClick={() => setConfirmDeleteId(null)} className="bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white px-2 py-1 rounded text-xs font-bold hover:bg-slate-300">Non</button>
                </div>
              ) : (
                <button onClick={() => setConfirmDeleteId(item.id)} className="text-red-500 hover:text-red-700 p-2"><Trash2 className="w-5 h-5" /></button>
              )}
            </div>
          </div>
        ))}
        {achievements.length === 0 && !loading && (
          <p className="text-slate-500 italic">Aucune réalisation pour le moment.</p>
        )}
      </div>
    </div>
  );
}
