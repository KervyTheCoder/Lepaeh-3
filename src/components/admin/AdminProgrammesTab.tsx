import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { db } from '../../firebase';
import { collection, onSnapshot, query, orderBy, addDoc, deleteDoc, doc, updateDoc, setDoc } from 'firebase/firestore';
import { createNotification } from '../../services/notificationService';
import { 
  Plus, 
  Trash2, 
  Edit2, 
  BookOpen, 
  Calendar, 
  Clock, 
  MapPin, 
  Tag, 
  CheckCircle2, 
  Sparkles, 
  X, 
  Save, 
  Layers, 
  Award,
  Image as ImageIcon,
  Loader2,
  Archive,
  ExternalLink,
  Inbox,
  ArrowUp,
  ArrowDown,
  Check,
  PlusCircle,
  HelpCircle
} from 'lucide-react';

// Default mock Formations list to initialize cache if missing
const DEFAULT_TRAININGS = [
  {
    id: 1,
    title: "Leadership Civique & Gouvernance",
    subtitle: "Maîtrisez les fondamentaux de l'engagement citoyen et de la gestion publique.",
    description: "Une formation intensive destinée aux jeunes leaders souhaitant influencer positivement les politiques publiques en Haïti. Ce programme couvre l'éthique, la gestion de projet social et le plaidoyer.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop",
    level: 75,
    levelName: "Avancé",
    duration: "12 Semaines",
    modules: 8,
    benefits: ["Certification Nationale", "Réseautage avec des décideurs", "Mentorat personnalisé"],
    color: "#E31837"
  },
  {
    id: 2,
    title: "Innovation Numérique & IA",
    subtitle: "Préparez-vous aux métiers de demain avec nos pôles technologiques.",
    description: "Découvrez comment l'intelligence artificielle et les outils numériques peuvent transformer les secteurs clés de l'économie haïtienne. De la programmation à la data science.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop",
    level: 40,
    levelName: "Débutant",
    duration: "16 Semaines",
    modules: 12,
    benefits: ["Accès aux hubs technologiques", "Projets pratiques réels", "Bourses de mérite"],
    color: "#00209F"
  },
  {
    id: 3,
    title: "Entrepreneuriat Social Durable",
    subtitle: "Créez des entreprises qui ont un impact réel sur la communauté.",
    description: "Apprenez à bâtir un modèle économique viable tout en répondant aux besoins sociaux les plus pressants. Incorporez la durabilité au cœur de votre vision.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop",
    level: 60,
    levelName: "Intermédiaire",
    duration: "10 Semaines",
    modules: 6,
    benefits: ["Accompagnement Business", "Financement participatif", "Impact certifié"],
    color: "#002147"
  }
];

// Default mock Events list to initialize cache if missing
const monthNames = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
];

const DEFAULT_EVENTS = [
  {
    id: 1,
    title: "Forum de l'Innovation Haïtienne 2026",
    date: "15-17 Juillet 2026",
    day: "15",
    month: "JUIL",
    location: "Hôtel Karibe, Port-au-Prince",
    time: "09:00 - 18:00",
    description: "Le plus grand rassemblement annuel consacré aux solutions technologiques et sociales pour le développement national. Ateliers, conférences et networking.",
    category: "Conférence",
    status: "upcoming"
  },
  {
    id: 2,
    title: "Gala de Bienfaisance : L'Éducation en Lumière",
    date: "25 Août 2026",
    day: "25",
    month: "AOÛT",
    location: "Musée d'Art Haïtien",
    time: "19:00 - 23:00",
    description: "Une soirée d'exception pour soutenir les programmes de bourses d'excellence de la LEPAEH. Dîner, vente aux enchères et performances artistiques.",
    category: "Social",
    status: "upcoming"
  },
  {
    id: 3,
    title: "Atelier Civil : Jeunesse et Citoyenneté",
    date: "12 Mai 2026",
    day: "12",
    month: "MAI",
    location: "Université d'État d'Haïti",
    time: "10:00 - 14:00",
    description: "Session de formation sur l'engagement civique et les mécanismes de gouvernance locale.",
    category: "Atelier",
    status: "past"
  },
  {
    id: 4,
    title: "Webinaire : L'IA au service de l'école haïtienne",
    date: "10 Avril 2026",
    day: "10",
    month: "AVR",
    location: "Virtuel (Zoom)",
    time: "15:00 - 16:30",
    description: "Présentation des résultats de notre étude sur l'adoption des outils numériques dans les salles de classe.",
    category: "Education",
    status: "past"
  }
];

// Default mock Activities list to initialize cache if missing
const DEFAULT_ACTIVITIES = [
  {
    id: 1,
    title: "Clubs de Débat & d'Art Oratoire",
    subtitle: "Développez votre éloquence, votre pensée critique et l'art de convaincre.",
    description: "Des tournois inter-scolaires et universitaires pour encourager la joute intellectuelle, la tolérance d'opinion et l'analyse critique sur les grands enjeux sociopolitiques d'Haïti.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop",
    level: 50,
    levelName: "Ouvert à tous",
    duration: "Tout au long de l'année",
    modules: 6,
    benefits: ["Prise de parole en public", "Structuration de plaidoyer", "Tournois nationaux"],
    color: "#E31837"
  },
  {
    id: 2,
    title: "Carrefours Littéraires et Poétiques",
    subtitle: "Honorer nos écrivains et éveiller la passion des mots chez la jeunesse.",
    description: "Une célébration vivante de la richesse littéraire d'Haïti à travers des séances de lecture de contes, des récitals de poésie rurale, des soirées de slam et des rencontres exclusives avec des écrivains de renom.",
    image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?q=80&w=1000&auto=format&fit=crop",
    level: 30,
    levelName: "Tous niveaux",
    duration: "Mensuel (Chaque 3e Vendredi)",
    modules: 4,
    benefits: ["Rencontres littéraires d'auteurs", "Ateliers d'écriture créative", "Scène ouverte & Slam"],
    color: "#00209F"
  },
  {
    id: 3,
    title: "Projet d'Éducation Civique & Artistique",
    subtitle: "Rallier la jeunesse autour d'initiatives citoyennes par le prisme de l'expression artistique.",
    description: "Ateliers intensifs de théâtre-forum, de peinture de fresques murales engagées et de musique chorale civique pour véhiculer des messages constructifs de paix, d'engagement patriotique et d'esprit communautaire.",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1000&auto=format&fit=crop",
    level: 70,
    levelName: "Intervenant / Participant",
    duration: "8 Semaines",
    modules: 5,
    benefits: ["Théâtre forum & Scénographie", "Pratique de fresques murales", "Sensibilisation aux droits"],
    color: "#002147"
  }
];

export default function AdminProgrammesTab() {
  const [activeSubTab, setActiveSubTab] = useState<'formations' | 'evenements' | 'activites'>('formations');
  
  // Firestore-backed state
  const [trainings, setTrainings] = useState<any[]>([]);
  const [culturalActivities, setCulturalActivities] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [isLoadingTrainings, setIsLoadingTrainings] = useState(true);
  const [confirmArchiveTrainingId, setConfirmArchiveTrainingId] = useState<string | null>(null);
  const [isLoadingActivities, setIsLoadingActivities] = useState(true);
  const [isLoadingEvents, setIsLoadingEvents] = useState(true);

  // Sync events to localStorage - NO, we are moving to Firestore
  // useEffect(() => {
  //   localStorage.setItem('lepaeh_custom_events', JSON.stringify(events));
  // }, [events]);

  // Real-time Trainings fetch from Firestore
  useEffect(() => {
    const q = query(collection(db, 'trainings'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTrainings(data);
      setIsLoadingTrainings(false);
    }, (error) => {
      console.error("Error fetching trainings:", error);
      setIsLoadingTrainings(false);
    });
    return () => unsubscribe();
  }, []);

  // Real-time Cultural Activities fetch from Firestore
  useEffect(() => {
    const q = query(collection(db, 'cultural_activities'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCulturalActivities(data);
      setIsLoadingActivities(false);
    }, (error) => {
      console.error("Error fetching cultural activities:", error);
      setIsLoadingActivities(false);
    });
    return () => unsubscribe();
  }, []);

  // Real-time Events fetch from Firestore
  useEffect(() => {
    const q = query(collection(db, 'events'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => {
        const item = doc.data();
        let formattedDate = item.date;
        if (item.date && typeof item.date === 'object') {
          if (typeof item.date.toDate === 'function') {
            formattedDate = item.date.toDate().toLocaleDateString('fr-FR');
          } else if (typeof item.date.seconds === 'number') {
            formattedDate = new Date(item.date.seconds * 1000).toLocaleDateString('fr-FR');
          }
        }
        return {
          id: doc.id,
          ...item,
          date: formattedDate || ''
        };
      });
      setEvents(data);
      setIsLoadingEvents(false);
    }, (error) => {
      console.error("Error fetching events:", error);
      setIsLoadingEvents(false);
    });
    return () => unsubscribe();
  }, []);

  const [toast, setToast] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  // DYNAMIC FORM BUILDER STATES
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [builderId, setBuilderId] = useState('');
  const [builderTitle, setBuilderTitle] = useState('');
  const [builderTargetType, setBuilderTargetType] = useState<'training' | 'activity' | 'event'>('training');
  const [builderTargetMode, setBuilderTargetMode] = useState<'add' | 'edit'>('add');
  const [builderFields, setBuilderFields] = useState<any[]>([
    { id: 'f1', label: 'Nom Complet', type: 'text', required: true, placeholder: 'Votre nom complet' },
    { id: 'f2', label: 'Adresse E-mail', type: 'email', required: true, placeholder: 'votre.email@exemple.com' },
    { id: 'f3', label: 'Numéro de Téléphone', type: 'phone', required: true, placeholder: 'Ex: +509 3700 0000' },
    { id: 'f4', label: 'Lettre de Motivation / Message', type: 'textarea', required: true, placeholder: 'Décrivez votre intérêt pour ce programme...' }
  ]);

  const openFormBuilder = (
    type: 'training' | 'activity' | 'event',
    mode: 'add' | 'edit',
    currentTitle: string
  ) => {
    setBuilderTargetType(type);
    setBuilderTargetMode(mode);
    setBuilderTitle(currentTitle ? `Inscription - ${currentTitle}` : "Formulaire d'Inscription");
    
    // Generate a new random form ID
    setBuilderId('form_' + Math.random().toString(36).substr(2, 9));
    
    // Default standard fields
    setBuilderFields([
      { id: 'f1', label: 'Nom Complet', type: 'text', required: true, placeholder: 'Votre nom complet' },
      { id: 'f2', label: 'Adresse E-mail', type: 'email', required: true, placeholder: 'votre.email@exemple.com' },
      { id: 'f3', label: 'Numéro de Téléphone', type: 'phone', required: true, placeholder: 'Ex: +509 3700 0000' },
      { id: 'f4', label: 'Lettre de Motivation', type: 'textarea', required: true, placeholder: 'Intérêt pour ce programme...' }
    ]);
    
    setIsBuilderOpen(true);
  };

  const addBuilderField = () => {
    const newField = {
      id: 'f_' + Date.now(),
      label: 'Nouveau Champ',
      type: 'text',
      required: false,
      placeholder: '',
      options: ''
    };
    setBuilderFields([...builderFields, newField]);
  };

  const removeBuilderField = (id: string) => {
    setBuilderFields(builderFields.filter(f => f.id !== id));
  };

  const updateBuilderField = (id: string, updates: any) => {
    setBuilderFields(builderFields.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const moveBuilderField = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === builderFields.length - 1) return;
    
    const newFields = [...builderFields];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    const temp = newFields[index];
    newFields[index] = newFields[targetIdx];
    newFields[targetIdx] = temp;
    setBuilderFields(newFields);
  };

  const saveCustomForm = async () => {
    if (!builderTitle) {
      alert("Veuillez donner un titre au formulaire.");
      return;
    }
    
    try {
      const generatedLink = `/inscription/${builderId}`;
      
      // Save form schema to Firestore custom_forms collection
      await setDoc(doc(db, 'custom_forms', builderId), {
        id: builderId,
        title: builderTitle,
        targetType: builderTargetType,
        fields: builderFields,
        createdAt: new Date()
      });
      
      // Link the form back to the specific input field based on targetType and targetMode
      if (builderTargetType === 'training') {
        if (builderTargetMode === 'add') {
          setTRegistrationUrl(generatedLink);
        } else {
          setETRegistrationUrl(generatedLink);
        }
      } else if (builderTargetType === 'activity') {
        if (builderTargetMode === 'add') {
          setARegistrationUrl(generatedLink);
        } else {
          setEARegistrationUrl(generatedLink);
        }
      } else if (builderTargetType === 'event') {
        if (builderTargetMode === 'add') {
          setERegistrationUrl(generatedLink);
        } else {
          setEERegistrationUrl(generatedLink);
        }
      }
      
      setIsBuilderOpen(false);
      triggerToast(`✓ Formulaire "${builderTitle}" lié !`);
    } catch (err) {
      console.error("Error saving custom form: ", err);
      alert("Erreur de sauvegarde Firestore.");
    }
  };

  // Editing structures
  const [editingTrainingId, setEditingTrainingId] = useState<any | null>(null);
  const [editingActivityId, setEditingActivityId] = useState<any | null>(null);
  const [editingEventId, setEditingEventId] = useState<any | null>(null);

  // Delete Confirm structures
  const [confirmDeleteTrainingId, setConfirmDeleteTrainingId] = useState<string | null>(null);
  const [confirmDeleteActivityId, setConfirmDeleteActivityId] = useState<string | null>(null);
  const [confirmDeleteEventId, setConfirmDeleteEventId] = useState<string | null>(null);

  // ACTIVITES state variables
  const [aTitle, setATitle] = useState('');
  const [aSubtitle, setASubtitle] = useState('');
  const [aDesc, setADesc] = useState('');
  const [aImage, setAImage] = useState('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop');
  const [aLevel, setALevel] = useState(50);
  const [aLevelName, setALevelName] = useState('Intermédiaire');
  const [aDuration, setADuration] = useState('Mensuel');
  const [aModules, setAModules] = useState(4);
  const [aBenefits, setABenefits] = useState('Ateliers d\'écriture, Prise de parole');
  const [aColor, setAColor] = useState('#E31837');
  const [aRegistrationUrl, setARegistrationUrl] = useState('');
  const [aStatus, setAStatus] = useState<'upcoming' | 'past'>('upcoming');

  // ACTIVITES edit variables
  const [eATitle, setEATitle] = useState('');
  const [eASubtitle, setEASubtitle] = useState('');
  const [eADesc, setEADesc] = useState('');
  const [eAImage, setEAImage] = useState('');
  const [eALevel, setEALevel] = useState(50);
  const [eALevelName, setEALevelName] = useState('');
  const [eADuration, setEADuration] = useState('');
  const [eAModules, setEAModules] = useState(4);
  const [eABenefits, setEABenefits] = useState('');
  const [eAColor, setEAColor] = useState('#E31837');
  const [eARegistrationUrl, setEARegistrationUrl] = useState('');
  const [eAStatus, setEAStatus] = useState<'upcoming' | 'past'>('upcoming');

  // FORMATION state variables for additive form
  const [tTitle, setTTitle] = useState('');
  const [tSubtitle, setTSubtitle] = useState('');
  const [tDesc, setTDesc] = useState('');
  const [tImage, setTImage] = useState('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop');
  const [tLevelName, setTLevelName] = useState('Intermédiaire');
  const [tDuration, setTDuration] = useState('10 Semaines');
  const [tModules, setTModules] = useState('8');
  const [tBenefits, setTBenefits] = useState('Certification Académique, Accompagnement Pro');
  const [tRegistrationUrl, setTRegistrationUrl] = useState('');
  const [tStatus, setTStatus] = useState<'active' | 'completed'>('active');
  const [tMemoriesRaw, setTMemoriesRaw] = useState(''); // comma separated photo urls

  // FORMATION edit state variables
  const [eTTitle, setETTitle] = useState('');
  const [eTSubtitle, setETSubtitle] = useState('');
  const [eTDesc, setETDesc] = useState('');
  const [eTImage, setETImage] = useState('');
  const [eTLevelName, setETLevelName] = useState('');
  const [eTDuration, setETDuration] = useState('');
  const [eTModules, setETModules] = useState('8');
  const [eTBenefits, setETBenefits] = useState('');
  const [eTRegistrationUrl, setETRegistrationUrl] = useState('');
  const [eTStatus, setETStatus] = useState<'active' | 'completed'>('active');
  const [eTMemoriesRaw, setETMemoriesRaw] = useState('');

  // EVENEMENT state variables for additive form
  const [evtTitle, setEvtTitle] = useState('');
  const [eDate, setEDate] = useState(''); // Raw date selector or string text, we'll parse helper
  const [eDay, setEDay] = useState('');
  const [eMonth, setEMonth] = useState('JUIL');
  const [eLocation, setELocation] = useState('Port-au-Prince, Haïti');
  const [eTime, setETime] = useState('09:00 - 15:00');
  const [eDesc, setEDesc] = useState('');
  const [eCategory, setECategory] = useState('Atelier');
  const [eStatus, setEStatus] = useState<'upcoming' | 'past'>('upcoming');
  const [eRegistrationUrl, setERegistrationUrl] = useState('');

  // EVENEMENT edit state variables
  const [eETitle, setEETitle] = useState('');
  const [eEDate, setEEDate] = useState('');
  const [eEDay, setEEDay] = useState('');
  const [eEMonth, setEEMonth] = useState('');
  const [eELocation, setEELocation] = useState('');
  const [eETime, setEETime] = useState('');
  const [eEDesc, setEEDesc] = useState('');
  const [eECategory, setEECategory] = useState('');
  const [eEStatus, setEEStatus] = useState<'upcoming' | 'past'>('upcoming');
  const [eERegistrationUrl, setEERegistrationUrl] = useState('');

  // SYNC states for auto-calendar addition
  const [syncTraining, setSyncTraining] = useState(false);
  const [trainingCalDate, setTrainingCalDate] = useState('');
  const [trainingCalCategory, setTrainingCalCategory] = useState<'activity' | 'event' | 'meeting'>('activity');

  const [syncActivity, setSyncActivity] = useState(false);
  const [activityCalDate, setActivityCalDate] = useState('');
  const [activityCalCategory, setActivityCalCategory] = useState<'activity' | 'event' | 'meeting'>('activity');

  const [syncEvent, setSyncEvent] = useState(false);
  const [eventCalDate, setEventCalDate] = useState('');
  const [eventCalCategory, setEventCalCategory] = useState<'activity' | 'event' | 'meeting'>('event');

  const handleAddTraining = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tTitle || !tSubtitle || !tDesc) {
      alert("Veuillez remplir tous les champs cruciaux.");
      return;
    }

    try {
      const benefitsArray = tBenefits
        .split(',')
        .map(b => b.trim())
        .filter(Boolean);

      const memoriesArray = tMemoriesRaw
        .split(',')
        .map(m => m.trim())
        .filter(Boolean);

      const newT = {
        title: tTitle,
        subtitle: tSubtitle,
        description: tDesc,
        bannerUrl: tImage || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop",
        difficulty: tLevelName,
        duration: tDuration,
        modules: tModules,
        benefits: benefitsArray.length ? benefitsArray : ["Certification Nationale"],
        registrationLink: tRegistrationUrl,
        status: tStatus,
        memories: memoriesArray,
        createdAt: new Date()
      };

      if (tStatus === 'completed') {
        await addDoc(collection(db, 'archive-formation'), newT);
        triggerToast("Formation archivée directement !");
      } else {
        const docRef = await addDoc(collection(db, 'trainings'), newT);
        
        // Add to calendar if requested
        if (syncTraining && trainingCalDate) {
          try {
            await addDoc(collection(db, 'events'), {
              title: tTitle,
              description: tSubtitle,
              date: new Date(trainingCalDate),
              category: trainingCalCategory,
              location: "Campus LEPAEH / En ligne",
              timeRange: tDuration || "10:00 - 12:00",
              status: 'upcoming',
              createdAt: new Date()
            });
          } catch (calErr) {
            console.error("Error syncing training to calendar:", calErr);
          }
        }

        // Create notification
        await createNotification({
          title: `Nouvelle formation : ${tTitle}`,
          description: tSubtitle,
          category: 'formations',
          targetId: docRef.id
        });

        triggerToast("Formation ajoutée avec succès !");
      }

      // Reset fields
      setTTitle('');
      setTSubtitle('');
      setTDesc('');
      setTBenefits('Certification Académique, Accompagnement Pro');
      setTRegistrationUrl('');
      setTStatus('active');
      setTMemoriesRaw('');
    } catch (error) {
      console.error("Error adding training:", error);
      alert("Erreur lors de l'ajout.");
    }
  };

  // Delete Training
  const deleteTraining = async (id: any) => {
    try {
      await deleteDoc(doc(db, 'trainings', id));
      triggerToast("Formation retirée.");
      setConfirmDeleteTrainingId(null);
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  // Archive Training (Move from trainings to archived_trainings)
  const archiveTraining = async (item: any) => {
    try {
      console.log("Archiving item:", item);
      const archivedItem = {
        ...item,
        status: 'completed',
        archivedAt: new Date()
      };
      // Remove from active
      await deleteDoc(doc(db, 'trainings', item.id));
      // Add to archive
      const { id, ...dataToSave } = archivedItem;
      await setDoc(doc(db, 'archive-formation', id), dataToSave);
      triggerToast("La formation a été transférée vers les archives !");
    } catch (error) {
      console.error("Error archiving:", error);
      triggerToast("Erreur lors de l'archivage.");
    }
  };

  // Begin edit Training
  const startEditTraining = (item: any) => {
    setEditingTrainingId(item.id);
    setETTitle(item.title);
    setETSubtitle(item.subtitle || '');
    setETDesc(item.description || '');
    setETImage(item.bannerUrl || '');
    setETLevelName(item.difficulty || 'Intermédiaire');
    setETDuration(item.duration || '10 Semaines');
    setETModules(item.modules || '8');
    setETBenefits(item.benefits ? item.benefits.join(', ') : '');
    setETRegistrationUrl(item.registrationLink || '');
    setETStatus(item.status || 'active');
    setETMemoriesRaw(item.memories ? item.memories.join(', ') : '');
  };

  // Save edited Training
  const saveEditedTraining = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updatedData = {
        title: eTTitle,
        subtitle: eTSubtitle,
        description: eTDesc,
        bannerUrl: eTImage,
        difficulty: eTLevelName,
        duration: eTDuration,
        modules: eTModules,
        benefits: eTBenefits.split(',').map(b => b.trim()).filter(Boolean),
        registrationLink: eTRegistrationUrl,
        status: eTStatus,
        memories: eTMemoriesRaw.split(',').map(m => m.trim()).filter(Boolean)
      };

      await updateDoc(doc(db, 'trainings', editingTrainingId), updatedData);
      
      // Create notification for update
      await createNotification({
        title: `Mise à jour formation : ${eTTitle}`,
        description: `Le programme "${eTTitle}" a été mis à jour. découvrez les nouveautés.`,
        category: 'formations',
        targetId: editingTrainingId
      });
      
      // If status changed to completed during edit, we should archive it
      if (eTStatus === 'completed') {
        const item = { id: editingTrainingId, ...updatedData };
        await archiveTraining(item);
      }

      setEditingTrainingId(null);
      triggerToast("Formation mise à jour !");
    } catch (error) {
      console.error("Error updating:", error);
    }
  };

  // Add Activity handler
  const handleAddActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aTitle || !aSubtitle || !aDesc) {
      alert("Veuillez remplir tous les champs cruciaux pour l'activité.");
      return;
    }

    try {
        const benefitsArray = aBenefits
           .split(',')
           .map(b => b.trim())
           .filter(Boolean);
    
        const newA = {
          title: aTitle,
          subtitle: aSubtitle,
          description: aDesc,
          image: aImage || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop",
          level: aLevel,
          levelName: aLevelName,
          duration: aDuration,
          modules: aModules,
          benefits: benefitsArray.length ? benefitsArray : ["Atouts de cohésion sociale"],
          color: aColor || "#E31837",
          registrationUrl: aRegistrationUrl,
          status: aStatus,
          createdAt: new Date()
        };
    
        const docRef = await addDoc(collection(db, 'cultural_activities'), newA);

        // Add to calendar if requested
        if (syncActivity && activityCalDate) {
           try {
             await addDoc(collection(db, 'events'), {
               title: aTitle,
               description: aSubtitle,
               date: new Date(activityCalDate),
               category: activityCalCategory,
               location: "Siège LEPAEH",
               timeRange: aDuration || "09:00 - 17:00",
               status: 'upcoming',
               createdAt: new Date()
             });
           } catch (calErr) {
             console.error("Error syncing activity to calendar:", calErr);
           }
        }

        // Create notification
        await createNotification({
          title: `Nouvelle activité : ${aTitle}`,
          description: aSubtitle,
          category: 'activités',
          targetId: docRef.id
        });

        triggerToast("Activité culturelle ajoutée !");
    
        // Reset fields
        setATitle('');
        setASubtitle('');
        setADesc('');
        setABenefits("Ateliers d'écriture, Prise de parole");
        setARegistrationUrl('');
        setAStatus('upcoming');
    } catch(err) {
        console.error("Error adding activity", err);
        triggerToast("Erreur lors de l'ajout.");
    }
  };

  // Delete Activity
  const deleteActivity = async (id: any) => {
    try {
      await deleteDoc(doc(db, 'cultural_activities', id));
      triggerToast("Activité retirée.");
      setConfirmDeleteActivityId(null);
    } catch (err) {
      console.error("Error deleting activity", err);
      triggerToast("Erreur lors de la suppression.");
    }
  };

  // Begin edit Activity
  const startEditActivity = (item: any) => {
    setEditingActivityId(item.id);
    setEATitle(item.title);
    setEASubtitle(item.subtitle || '');
    setEADesc(item.description || '');
    setEAImage(item.image || '');
    setEALevel(item.level || 50);
    setEALevelName(item.levelName || 'Intermédiaire');
    setEADuration(item.duration || 'Mensuel');
    setEAModules(item.modules || 4);
    setEABenefits(item.benefits ? item.benefits.join(', ') : '');
    setEAColor(item.color || '#E31837');
    setEARegistrationUrl(item.registrationUrl || '');
    setEAStatus(item.status || 'upcoming');
  };

  // Save edited Activity
  const saveEditedActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        await updateDoc(doc(db, 'cultural_activities', editingActivityId), {
            title: eATitle,
            subtitle: eASubtitle,
            description: eADesc,
            image: eAImage,
            level: eALevel,
            levelName: eALevelName,
            duration: eADuration,
            modules: eAModules,
            benefits: eABenefits.split(',').map(b => b.trim()).filter(Boolean),
            color: eAColor,
            registrationUrl: eARegistrationUrl,
            status: eAStatus
        });

        // Create notification
        await createNotification({
          title: `Mise à jour activité : ${eATitle}`,
          description: `L'activité "${eATitle}" a été mise à jour.`,
          category: 'activités',
          targetId: editingActivityId
        });

        setEditingActivityId(null);
        triggerToast("Activité culturelle mise à jour !");
    } catch(err) {
        console.error("Error updating activity", err);
        triggerToast("Erreur lors de la mise à jour.");
    }
  };

  // Add Event handler
  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!evtTitle || !eDate || !eDesc) {
      alert("Veuillez remplir le titre, la date et la description.");
      return;
    }

    // Try to auto extract day and month abbreviation if and only if not filled manually
    let targetDay = eDay.trim();
    let targetMonth = eMonth.trim().toUpperCase();

    if (!targetDay || !targetMonth) {
      // Parse from eDate if possible
      const parts = eDate.split(' ');
      if (parts.length >= 2) {
        if (!targetDay) targetDay = parts[0].replace(/\D/g, '');
        if (!targetMonth) targetMonth = parts[1].substring(0, 4).toUpperCase();
      }
    }

    try {
        const newEvt = {
          title: evtTitle,
          date: syncEvent && eventCalDate ? new Date(eventCalDate) : eDate,
          day: syncEvent && eventCalDate ? new Date(eventCalDate).getDate().toString() : (targetDay || "12"),
          month: syncEvent && eventCalDate ? monthNames[new Date(eventCalDate).getMonth()].substring(0, 4).toUpperCase() : (targetMonth || "MAI"),
          location: eLocation,
          time: eTime,
          timeRange: eTime, // Mapping for AgendaView compatibility
          description: eDesc,
          category: syncEvent ? eventCalCategory : (eCategory.toLowerCase().includes('atelier') ? 'activity' : 'event'),
          status: eStatus,
          registrationUrl: eRegistrationUrl,
          createdAt: new Date()
        };
    
        const docRef = await addDoc(collection(db, 'events'), newEvt);

        // Create notification
        await createNotification({
          title: `Nouvel événement : ${evtTitle}`,
          description: eDesc,
          category: 'activités',
          targetId: docRef.id
        });

        triggerToast("Événement programmé avec succès !");
    
        // Reset Form
        setEvtTitle('');
        setEDate('');
        setEDay('');
        setEDesc('');
        setERegistrationUrl('');
    } catch(err) {
        console.error("Error adding event", err);
        triggerToast("Erreur lors de l'ajout.");
    }
  };

  // Delete Event
  const deleteEvent = async (id: any) => {
    try {
      await deleteDoc(doc(db, 'events', id));
      triggerToast("Événement annulé.");
      setConfirmDeleteEventId(null);
    } catch (err) {
      console.error("Error deleting event", err);
      triggerToast("Erreur lors de la suppression.");
    }
  };

  // Begin edit Event
  const startEditEvent = (item: any) => {
    setEditingEventId(item.id);
    setEETitle(item.title);
    setEEDate(item.date || '');
    setEEDay(item.day || '');
    setEEMonth(item.month || 'MAI');
    setEELocation(item.location || '');
    setEETime(item.time || '');
    setEEDesc(item.description || '');
    setEECategory(item.category || 'Atelier');
    setEEStatus(item.status || 'upcoming');
    setEERegistrationUrl(item.registrationUrl || '');
  };

  // Save edited Event
  const saveEditedEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        await updateDoc(doc(db, 'events', editingEventId), {
          title: eETitle,
          date: eEDate,
          day: eEDay,
          month: eEMonth.toUpperCase(),
          location: eELocation,
          time: eETime,
          description: eEDesc,
          category: eECategory,
          status: eEStatus,
          registrationUrl: eERegistrationUrl
        });

        // Create notification
        await createNotification({
          title: `Mise à jour événement : ${eETitle}`,
          description: `L'événement "${eETitle}" a été mis à jour.`,
          category: 'activités',
          targetId: editingEventId
        });

        setEditingEventId(null);
        triggerToast("Événement mis à jour !");
    } catch(err) {
        console.error("Error updating event", err);
        triggerToast("Erreur lors de la mise à jour.");
    }
  };

  return (
    <div className="space-y-10 relative">
      {/* Toast Alert */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#00209F] text-white px-6 py-3.5 rounded-full text-xs font-black uppercase tracking-wider shadow-2xl border border-blue-400/20"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Segment Header */}
      <div className="border-b border-gray-100 dark:border-slate-800/80 pb-6 text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#E31837]" />
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-gray-500">PROGRAMMES ACADÉMIQUES</span>
            </div>
            <h2 className="text-2xl font-black font-serif text-[#00209F] dark:text-white uppercase tracking-tight">Formations & Événements</h2>
          </div>
          
          {/* Sub-tabs Selection */}
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-900 p-1.5 border border-gray-200/50 dark:border-slate-800/80">
            <button
              onClick={() => setActiveSubTab('formations')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all cursor-pointer ${
                activeSubTab === 'formations'
                  ? 'bg-white dark:bg-slate-800 text-[#00209F] dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-350'
              }`}
            >
              <BookOpen size={14} />
              1. Formations
            </button>
            <button
              onClick={() => setActiveSubTab('activites')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all cursor-pointer ${
                activeSubTab === 'activites'
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-350'
              }`}
            >
              <Layers size={14} className="text-blue-500" />
              2. Activités Culturelles & Éducatives
            </button>
            <button
              onClick={() => setActiveSubTab('evenements')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all cursor-pointer ${
                activeSubTab === 'evenements'
                  ? 'bg-white dark:bg-slate-800 text-[#E31837] dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-350'
              }`}
            >
              <Calendar size={14} />
              3. Événements
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeSubTab === 'formations' ? (
          <motion.div
            key="formations-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-12 text-left"
          >
            {/* Form to Add custom training */}
            <div className="bg-white/50 dark:bg-slate-950/20 backdrop-blur-md border border-gray-200/60 dark:border-slate-800/40 rounded-3xl p-8 shadow-xl max-w-6xl mx-auto w-full">
                <div className="flex items-center gap-3 mb-6 border-b border-gray-100 dark:border-slate-800 pb-4">
                  <div className="p-2 rounded-xl bg-[#00209F]/10 text-[#00209F] dark:bg-blue-950/30 dark:text-blue-400">
                    <Plus size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 dark:text-white">Publication de Programme de Formation</h3>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Ajouter un nouveau syllabus certifiant au catalogue</p>
                  </div>
                </div>

                <form onSubmit={handleAddTraining} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Intitulé du programme</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Leadership Civique & Gouvernance"
                      value={tTitle}
                      onChange={(e) => setTTitle(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Sous-titre / Objectif principal</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Maîtrisez les fondamentaux de l'engagement..."
                      value={tSubtitle}
                      onChange={(e) => setTSubtitle(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Description détaillée (Éditeur Riche)</label>
                    <div className="bg-white dark:bg-black/20 rounded-xl overflow-hidden border border-gray-200 dark:border-slate-800">
                      <ReactQuill 
                        theme="snow"
                        value={tDesc}
                        onChange={setTDesc}
                        placeholder="Détaillez le contenu de la formation, les modules, etc..."
                        className="min-h-[250px] mb-12 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Durée estimée</label>
                      <input
                        type="text"
                        placeholder="Ex: 12 Semaines"
                        value={tDuration}
                        onChange={(e) => setTDuration(e.target.value)}
                        className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Nb. Heures / Modules</label>
                      <input
                        type="text"
                        value={tModules}
                        onChange={(e) => setTModules(e.target.value)}
                        placeholder="Ex: 8 Modules"
                        className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Difficulté (Niveau)</label>
                      <select
                        value={tLevelName}
                        onChange={(e) => setTLevelName(e.target.value)}
                        className="w-full text-xs px-3 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                      >
                        <option value="Débutant">Débutant</option>
                        <option value="Intermédiaire">Intermédiaire</option>
                        <option value="Avancé">Avancé</option>
                        <option value="Expert">Expert / Professionnel</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Statut Initial</label>
                      <select
                        value={tStatus}
                        onChange={(e) => setTStatus(e.target.value as 'active' | 'completed')}
                        className="w-full text-xs px-3 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                      >
                        <option value="active">En cours / Actif</option>
                        <option value="completed">Terminé (Archiver)</option>
                      </select>
                    </div>
                  </div>

                  <div className="md:col-span-2 space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Avantages / Atouts (Séparés par virgules)</label>
                    <input
                      type="text"
                      placeholder="Ex: Certification Finale, Accompagnement Pro, Sessions Directes"
                      value={tBenefits}
                      onChange={(e) => setTBenefits(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">URL d'Image Banner</label>
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/..."
                      value={tImage}
                      onChange={(e) => setTImage(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Lien d'inscription / Formulaire</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Lien externe ou cliquez à droite"
                        value={tRegistrationUrl}
                        onChange={(e) => setTRegistrationUrl(e.target.value)}
                        className="flex-1 text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={() => openFormBuilder('training', 'add', tTitle)}
                        className="px-4 py-3 text-xs font-bold text-white bg-gradient-to-r from-[#00209F] to-[#E31837] rounded-xl hover:shadow-md transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5"
                      >
                        <Inbox className="w-4 h-4" />
                        Créer Formulaire
                      </button>
                    </div>
                    {tRegistrationUrl?.startsWith('/inscription/') && (
                      <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold pl-1 mt-1 flex items-center gap-1 animate-pulse">
                        ✓ Formulaire personnalisé actif : <span className="font-mono">{tRegistrationUrl}</span>
                      </p>
                    )}
                  </div>

                  {/* Sync to Calendar Option */}
                  <div className="md:col-span-2 p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#00209F]" />
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#00209F]">Ajouter à l'agenda global ?</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSyncTraining(!syncTraining)}
                        className={`w-10 h-5 rounded-full relative transition-colors ${syncTraining ? 'bg-[#00209F]' : 'bg-slate-300'}`}
                      >
                        <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${syncTraining ? 'left-6' : 'left-1'}`} />
                      </button>
                    </div>

                    {syncTraining && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-blue-100/50 dark:border-blue-800/20"
                      >
                        <div className="space-y-1">
                          <label className="text-[8px] font-black uppercase text-[#00209F] opacity-70">Date de l'événement</label>
                          <input 
                            type="date"
                            value={trainingCalDate}
                            onChange={(e) => setTrainingCalDate(e.target.value)}
                            className="w-full text-[10px] px-3 py-2 bg-white dark:bg-black/40 border border-blue-200 dark:border-blue-800/50 rounded-lg outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[8px] font-black uppercase text-[#00209F] opacity-70">Onglet / Catégorie</label>
                          <select
                            value={trainingCalCategory}
                            onChange={(e) => setTrainingCalCategory(e.target.value as any)}
                            className="w-full text-[10px] px-3 py-2 bg-white dark:bg-black/40 border border-blue-200 dark:border-blue-800/50 rounded-lg outline-none"
                          >
                            <option value="activity">Activités</option>
                            <option value="event">Événements</option>
                            <option value="meeting">Réunions</option>
                          </select>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {tStatus === 'completed' && (
                    <div className="md:col-span-2 space-y-1">
                        <label className="text-[9px] font-black uppercase tracking-wider text-[#E31837] block mb-1 animate-pulse">Souvenirs / Galerie Photos (URLs séparées par virgules)</label>
                        <textarea
                          placeholder="Lien photo 1, Lien photo 2, ..."
                          rows={2}
                          value={tMemoriesRaw}
                          onChange={(e) => setTMemoriesRaw(e.target.value)}
                          className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-rose-200 dark:border-rose-900/30 rounded-xl focus:border-[#E31837] outline-none text-slate-900 dark:text-white"
                        />
                    </div>
                  )}

                  <div className="md:col-span-2 pt-4">
                    <button
                        type="submit"
                        className="w-full py-4 bg-[#00209F] hover:bg-[#00209F]/90 text-white rounded-2xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer shadow-lg shadow-blue-500/10 flex items-center justify-center gap-2"
                    >
                        <Save size={16} />
                        Publier le Programme de Formation
                    </button>
                  </div>
                </form>
            </div>

            {/* List of custom training programs */}
            <div className="max-w-6xl mx-auto w-full space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-2 text-left">
                  <BookOpen size={16} className="text-[#00209F] dark:text-blue-400" />
                  <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 dark:text-white">Registre des Formations Actives ({trainings.length})</h3>
                </div>
                <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Temps Réel: Actif</div>
              </div>

              {isLoadingTrainings ? (
                <div className="py-20 flex flex-col items-center justify-center text-slate-400 gap-3">
                  <Loader2 className="animate-spin" size={24} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Chargement du catalogue...</span>
                </div>
              ) : trainings.length === 0 ? (
                <div className="py-20 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-gray-100 dark:border-slate-800 rounded-3xl gap-4">
                  <BookOpen size={40} className="opacity-20" />
                  <div className="text-center">
                    <p className="text-xs font-black uppercase tracking-widest">Aucune formation active</p>
                    <p className="text-[10px] font-medium opacity-60">Ajoutez un programme pour commencer</p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {trainings.map((item) => (
                    <div
                        key={item.id}
                        className="group relative rounded-3xl bg-white dark:bg-slate-900/40 border border-gray-200/50 dark:border-slate-800 p-5 shadow-sm transition-all hover:shadow-md hover:border-[#00209F]/30"
                    >
                        <div className="flex gap-4">
                            {/* Image thumb */}
                            <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-slate-100 dark:bg-black/35 relative">
                                <img src={item.bannerUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                            </div>

                            {/* Info */}
                            <div className="flex-1 space-y-1.5 min-w-0 text-left">
                                <div className="flex items-center gap-2">
                                    <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-900/30 text-[#00209F] dark:text-blue-400">
                                        {item.status === 'active' ? 'En Cours' : 'Clôturée'}
                                    </span>
                                    <span className="text-[8px] font-black uppercase text-slate-400">{item.difficulty}</span>
                                </div>
                                <h4 className="text-sm font-black text-slate-800 dark:text-white uppercase truncate">{item.title}</h4>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400 italic line-clamp-1">{item.subtitle}</p>
                                
                                <div className="flex items-center gap-3 pt-1 text-[9px] font-bold text-slate-400 uppercase">
                                    <div className="flex items-center gap-1"><Clock size={10} /> {item.duration}</div>
                                    <div className="flex items-center gap-1"><Layers size={10} /> {item.modules}</div>
                                </div>
                            </div>
                        </div>

                        {/* Actions Overlay / Bottom */}
                        <div className="mt-4 pt-4 border-t border-gray-50 dark:border-slate-800 flex items-center justify-between">
                            <div className="flex gap-2">
                                <button
                                    onClick={() => startEditTraining(item)}
                                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-xl transition-all cursor-pointer"
                                    title="Modifier"
                                >
                                    <Edit2 size={14} />
                                </button>
                                {confirmDeleteTrainingId === item.id ? (
                                    <div className="flex items-center gap-1">
                                        <button
                                            onClick={() => deleteTraining(item.id)}
                                            className="bg-red-600 text-white px-2 py-1 rounded text-[10px] font-bold hover:bg-red-700 transition"
                                        >
                                            Oui
                                        </button>
                                        <button
                                            onClick={() => setConfirmDeleteTrainingId(null)}
                                            className="bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white px-2 py-1 rounded text-[10px] font-bold hover:bg-slate-300 transition"
                                        >
                                            Non
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => setConfirmDeleteTrainingId(item.id)}
                                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-red-950/30 rounded-xl transition-all cursor-pointer"
                                        title="Supprimer"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                )}
                            </div>

                            <button
                                onClick={() => {
                                  if (confirmArchiveTrainingId === item.id) {
                                    archiveTraining(item);
                                    setConfirmArchiveTrainingId(null);
                                  } else {
                                    setConfirmArchiveTrainingId(item.id);
                                    // Automatically reset after 4 seconds
                                    setTimeout(() => setConfirmArchiveTrainingId(prev => prev === item.id ? null : prev), 4000);
                                  }
                                }}
                                className={`flex items-center gap-1.5 px-3 py-1.5 text-[9px] font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                                  confirmArchiveTrainingId === item.id
                                    ? 'bg-amber-500 text-white hover:bg-amber-600 font-bold'
                                    : 'text-[#00209F] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/20 hover:bg-[#00209F] hover:text-white'
                                }`}
                            >
                                <Archive size={12} />
                                {confirmArchiveTrainingId === item.id ? 'Confirmer ?' : 'Clôturer & Archiver'}
                            </button>
                        </div>
                    </div>
                    ))}
                </div>
              )}
            </div>
          </motion.div>
        ) : activeSubTab === 'activites' ? (
          <motion.div
            key="activites-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col gap-10 text-left"
          >
            {/* Form to Add custom Activity */}
            <div className="w-full space-y-6">
              <div className="rounded-3xl bg-slate-50/50 dark:bg-black/20 border border-gray-200/50 dark:border-slate-800/80 p-6 sm:p-8 space-y-6 max-w-5xl mx-auto w-full shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400">
                    <Plus size={16} />
                  </div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-800 dark:text-slate-200">Créer une Activité</h3>
                </div>

                <form onSubmit={handleAddActivity} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Intitulé de l'activité</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Clubs de Débat & d'Art Oratoire"
                      value={aTitle}
                      onChange={(e) => setATitle(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Sous-titre / Slogan</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Développez votre éloquence et pensée critique..."
                      value={aSubtitle}
                      onChange={(e) => setASubtitle(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Description détaillée</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Séance littéraire, slam engagé et débat d'idées..."
                      value={aDesc}
                      onChange={(e) => setADesc(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-blue-500 transition-colors resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Durée / Fréquence</label>
                      <input
                        type="text"
                        placeholder="Ex: Mensuel"
                        value={aDuration}
                        onChange={(e) => setADuration(e.target.value)}
                        className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Nombre de modules / sessions</label>
                      <input
                        type="number"
                        min="1"
                        value={aModules}
                        onChange={(e) => setAModules(parseInt(e.target.value) || 1)}
                        className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Niveau d'exigence</label>
                      <select
                        value={aLevelName}
                        onChange={(e) => {
                          setALevelName(e.target.value);
                          if (e.target.value === 'Débutant') setALevel(33);
                          if (e.target.value === 'Tous niveaux') setALevel(50);
                          if (e.target.value === 'Ouvert à tous') setALevel(60);
                          if (e.target.value === 'Intervenu / Spécialiste') setALevel(85);
                        }}
                        className="w-full text-xs px-3 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white"
                      >
                        <option value="Débutant">Débutant</option>
                        <option value="Tous niveaux">Tous niveaux</option>
                        <option value="Ouvert à tous">Ouvert à tous</option>
                        <option value="Intervenu / Spécialiste">Intervenu / Spécialiste</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block font-mono">Couleur (#Hex)</label>
                      <input
                        type="text"
                        value={aColor}
                        onChange={(e) => setAColor(e.target.value)}
                        className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Atouts (séparés par virgules)</label>
                    <input
                      type="text"
                      placeholder="Ex: Éloquence, Confiance absolue, Résolution de conflit"
                      value={aBenefits}
                      onChange={(e) => setABenefits(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Image de l'art d'exhibition (URL)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={aImage}
                        onChange={(e) => setAImage(e.target.value)}
                        className="flex-1 text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200/50 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-blue-500 transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const list = [
                            "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?q=80&w=1000&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1000&auto=format&fit=crop"
                          ];
                          const randomUrl = list[Math.floor(Math.random() * list.length)];
                          setAImage(randomUrl);
                          triggerToast("Image chargée !");
                        }}
                        className="px-3 bg-slate-100 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                        title="Générer une image"
                      >
                        <ImageIcon size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Lien d'inscription (Bouton S'inscrire) / Formulaire</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Ex: /programme/postuler, externe ou cliquez à droite"
                          value={aRegistrationUrl}
                          onChange={(e) => setARegistrationUrl(e.target.value)}
                          className="flex-1 text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-blue-500 transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => openFormBuilder('activity', 'add', aTitle)}
                          className="px-4 py-3 text-xs font-bold text-white bg-gradient-to-r from-[#00209F] to-[#E31837] rounded-xl hover:shadow-md transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5"
                        >
                          <Inbox className="w-4 h-4" />
                          Créer Formulaire
                        </button>
                      </div>
                      {aRegistrationUrl?.startsWith('/inscription/') && (
                        <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold pl-1 mt-1 flex items-center gap-1 animate-pulse">
                          ✓ Formulaire personnalisé actif : <span className="font-mono">{aRegistrationUrl}</span>
                        </p>
                      )}
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Statut</label>
                      <select
                        value={aStatus}
                        onChange={(e) => setAStatus(e.target.value as 'upcoming' | 'past')}
                        className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-blue-500 transition-colors"
                      >
                        <option value="upcoming">À Venir / En cours</option>
                        <option value="past">Passé / Terminé</option>
                      </select>
                    </div>
                  </div>

                  {/* Sync to Calendar Option for Activities */}
                  <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#00209F]" />
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#00209F]">Ajouter à l'agenda global ?</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSyncActivity(!syncActivity)}
                        className={`w-10 h-5 rounded-full relative transition-colors ${syncActivity ? 'bg-[#00209F]' : 'bg-slate-300'}`}
                      >
                        <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${syncActivity ? 'left-6' : 'left-1'}`} />
                      </button>
                    </div>

                    {syncActivity && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-blue-100/50 dark:border-blue-800/20"
                      >
                        <div className="space-y-1">
                          <label className="text-[8px] font-black uppercase text-[#00209F] opacity-70">Date précise</label>
                          <input 
                            type="date"
                            value={activityCalDate}
                            onChange={(e) => setActivityCalDate(e.target.value)}
                            className="w-full text-[10px] px-3 py-2 bg-white dark:bg-black/40 border border-blue-200 dark:border-blue-800/50 rounded-lg outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[8px] font-black uppercase text-[#00209F] opacity-70">Catégorie agenda</label>
                          <select
                            value={activityCalCategory}
                            onChange={(e) => setActivityCalCategory(e.target.value as any)}
                            className="w-full text-[10px] px-3 py-2 bg-white dark:bg-black/40 border border-blue-200 dark:border-blue-800/50 rounded-lg outline-none"
                          >
                            <option value="activity">Activités</option>
                            <option value="event">Événements</option>
                            <option value="meeting">Réunions</option>
                          </select>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer shadow-md mt-6"
                    >
                      Publier l'Activité Culturelle
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* List of custom activities */}
            <div className="w-full space-y-6">
              <div className="flex items-center justify-between max-w-5xl mx-auto w-full px-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">ACTIVITÉS CULTURELLES & ÉDUCATIVES ({culturalActivities.length})</span>
                <button
                  onClick={() => {
                    triggerToast("Fonctionnalité désactivée (Données en temps réel)");
                  }}
                  className="text-[9px] font-black text-rose-600 dark:text-rose-400 hover:underline uppercase tracking-wider cursor-pointer"
                >
                  Valeurs par défaut (Désactivé)
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto w-full">
                {isLoadingActivities ? (
                  <div className="col-span-full text-center p-10">Chargement...</div>
                ) : culturalActivities.map((item) => (
                  <div
                    key={item.id}
                    className="group relative rounded-3xl bg-white dark:bg-white/5 border border-gray-200/50 dark:border-slate-800/80 p-5 sm:p-6 shadow-sm flex flex-col gap-4 transition-all hover:border-blue-500/30"
                  >
                    <div className="flex gap-5">
                      {/* Left Side thumbnail */}
                      <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-slate-100 dark:bg-black/45 border border-black/5 dark:border-white/5 relative">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          className="absolute top-2 left-2 w-3 h-3 rounded-full border border-white"
                          style={{ backgroundColor: item.color }}
                        />
                      </div>

                      {/* Middle details description info */}
                      <div className="flex-1 space-y-1.5 min-w-0 text-left">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 font-mono tracking-wide">
                            Activité
                          </span>
                          <span className="text-gray-300 dark:text-slate-750 font-black">•</span>
                          <span className="text-[10px] font-semibold text-[#E31837] uppercase tracking-wider bg-red-50 dark:bg-red-950/20 px-2 py-0.5 rounded-md">
                            {item.levelName}
                          </span>
                        </div>

                        <h4 className="text-sm font-black text-slate-850 dark:text-white uppercase leading-tight tracking-wide truncate">{item.title}</h4>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 font-light line-clamp-2 italic">"{item.subtitle}"</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t border-slate-50 dark:border-slate-800/80">
                      <div className="flex items-center gap-3 text-[9px] font-bold text-slate-400 uppercase">
                          <div className="flex items-center gap-1"><Clock size={10} /> {item.duration}</div>
                          <div className="flex items-center gap-1"><Layers size={10} /> {item.modules} sess.</div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-1">
                        <button
                          onClick={() => startEditActivity(item)}
                          className="p-1.5 text-slate-400 hover:text-blue-650 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg transition-all cursor-pointer"
                          title="Modifier"
                        >
                          <Edit2 size={12} />
                        </button>
                        {confirmDeleteActivityId === item.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => deleteActivity(item.id)}
                              className="bg-red-600 text-white px-2 py-0.5 rounded text-[8px] font-bold"
                            >
                              Oui
                            </button>
                            <button
                              onClick={() => setConfirmDeleteActivityId(null)}
                              className="bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white px-2 py-0.5 rounded text-[8px] font-bold"
                            >
                              Non
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmDeleteActivityId(item.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-red-950/20 rounded-lg transition-all cursor-pointer"
                            title="Supprimer"
                          >
                            <Trash2 size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="evenements-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
              className="flex flex-col gap-8 text-left"
          >
            {/* Form to Add Event */}
            <div className="w-full max-w-4xl mx-auto space-y-6">
              <div className="rounded-3xl bg-slate-50/50 dark:bg-black/20 border border-gray-200/50 dark:border-slate-800/80 p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-[#E31837]/10 text-[#E31837] dark:bg-red-950/30 dark:text-rose-450 font-bold">
                    <Plus size={16} />
                  </div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-800 dark:text-slate-200">Planifier un Événement</h3>
                </div>

                <form onSubmit={handleAddEvent} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Intitulé de l'événement</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Forum de l'Innovation Haïtienne 2026"
                      value={evtTitle}
                      onChange={(e) => setEvtTitle(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-[#E31837] transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Date complète d'affichage</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: 15-17 Juillet 2026"
                      value={eDate}
                      onChange={(e) => setEDate(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-[#E31837] transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Jour Numérique</label>
                      <input
                        type="text"
                        placeholder="Ex: 15"
                        value={eDay}
                        onChange={(e) => setEDay(e.target.value)}
                        className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-[#E31837] transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Mois (Abrégé)</label>
                      <select
                        value={eMonth}
                        onChange={(e) => setEMonth(e.target.value)}
                        className="w-full text-xs px-3 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white font-mono"
                      >
                        <option value="JAN">JAN</option>
                        <option value="FÉV">FÉV</option>
                        <option value="MARS">MARS</option>
                        <option value="AVR">AVR</option>
                        <option value="MAI">MAI</option>
                        <option value="JUIN">JUIN</option>
                        <option value="JUIL">JUIL</option>
                        <option value="AOÛT">AOÛT</option>
                        <option value="SEPT">SEPT</option>
                        <option value="OCT">OCT</option>
                        <option value="NOV">NOV</option>
                        <option value="DÉC">DÉC</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Lieu / Salle</label>
                      <input
                        type="text"
                        placeholder="Ex: Hôtel Karibe, Port-au-Prince"
                        value={eLocation}
                        onChange={(e) => setELocation(e.target.value)}
                        className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-[#E31837] transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Horaires exacts</label>
                      <input
                        type="text"
                        placeholder="Ex: 09:00 - 18:00"
                        value={eTime}
                        onChange={(e) => setETime(e.target.value)}
                        className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-[#E31837] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Catégorie</label>
                      <select
                        value={eCategory}
                        onChange={(e) => setECategory(e.target.value)}
                        className="w-full text-xs px-3 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white"
                      >
                        <option value="Conférence">Conférence</option>
                        <option value="Social">Social</option>
                        <option value="Atelier">Atelier</option>
                        <option value="Education">Éducation</option>
                        <option value="Séance">Séance de Cas</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Statut chronologique</label>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setEStatus('upcoming')}
                          className={`flex-1 text-[10px] py-2.5 font-bold rounded-lg border uppercase tracking-wider ${eStatus === 'upcoming' ? 'bg-[#E31837] text-white border-transparent' : 'bg-white dark:bg-slate-900 text-slate-400 border-gray-200 dark:border-slate-800'}`}
                        >
                          À venir
                        </button>
                        <button
                          type="button"
                          onClick={() => setEStatus('past')}
                          className={`flex-1 text-[10px] py-2.5 font-bold rounded-lg border uppercase tracking-wider ${eStatus === 'past' ? 'bg-slate-650 text-white border-transparent' : 'bg-white dark:bg-slate-900 text-slate-400 border-gray-200 dark:border-slate-800'}`}
                        >
                          Passé
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Description de l'événement</label>
                    <textarea
                      required
                      rows={4}
                      value={eDesc}
                      onChange={(e) => setEDesc(e.target.value)}
                      placeholder="Ateliers, présentations et networking avec les spécialistes..."
                      className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-[#E31837] transition-colors resize-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Lien du formulaire d'inscription (Bouton S'inscrire) / Formulaire</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ex: /programme/postuler ou cliquez à droite"
                        value={eRegistrationUrl}
                        onChange={(e) => setERegistrationUrl(e.target.value)}
                        className="flex-1 text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white focus:border-[#E31837] transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => openFormBuilder('event', 'add', evtTitle)}
                        className="px-4 py-3 text-xs font-bold text-white bg-gradient-to-r from-[#00209F] to-[#E31837] rounded-xl hover:shadow-md transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5"
                      >
                        <Inbox className="w-4 h-4" />
                        Créer Formulaire
                      </button>
                    </div>
                    {eRegistrationUrl?.startsWith('/inscription/') && (
                      <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold pl-1 mt-1 flex items-center gap-1 animate-pulse">
                        ✓ Formulaire personnalisé actif : <span className="font-mono">{eRegistrationUrl}</span>
                      </p>
                    )}
                  </div>

                  {/* Sync to Calendar Option for Events */}
                  <div className="p-4 rounded-2xl bg-rose-50/50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-800/30 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#E31837]" />
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#E31837]">Synchroniser avec l'agenda visuel ?</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSyncEvent(!syncEvent)}
                        className={`w-10 h-5 rounded-full relative transition-colors ${syncEvent ? 'bg-[#E31837]' : 'bg-slate-300'}`}
                      >
                        <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${syncEvent ? 'left-6' : 'left-1'}`} />
                      </button>
                    </div>

                    {syncEvent && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-rose-100/50 dark:border-rose-800/20"
                      >
                        <div className="space-y-1">
                          <label className="text-[8px] font-black uppercase text-[#E31837] opacity-70">Date de l'événement</label>
                          <input 
                            type="date"
                            value={eventCalDate}
                            onChange={(e) => setEventCalDate(e.target.value)}
                            className="w-full text-[10px] px-3 py-2 bg-white dark:bg-black/40 border border-rose-200 dark:border-rose-900/40 rounded-lg outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[8px] font-black uppercase text-[#E31837] opacity-70">Catégorie agenda</label>
                          <select
                            value={eventCalCategory}
                            onChange={(e) => setEventCalCategory(e.target.value as any)}
                            className="w-full text-[10px] px-3 py-2 bg-white dark:bg-black/40 border border-rose-200 dark:border-rose-900/40 rounded-lg outline-none"
                          >
                            <option value="activity">Activités</option>
                            <option value="event">Événements</option>
                            <option value="meeting">Réunions</option>
                          </select>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#E31837] hover:bg-[#E31837]/90 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer shadow-md mt-6"
                  >
                    Inscrire à l'Agenda Stratégique
                  </button>
                </form>
              </div>
            </div>

            {/* List of custom events */}
            <div className="w-full max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">ÉVÉNEMENTS ENREGISTRÉS ({events.length})</span>
                <button
                  onClick={() => {
                    triggerToast("Fonctionnalité désactivée (Données en temps réel)");
                  }}
                  className="text-[9px] font-black text-rose-600 dark:text-rose-450 hover:underline uppercase tracking-wider cursor-pointer"
                >
                  Valeurs par défaut (Désactivé)
                </button>
              </div>

              <div className="space-y-4">
                {events.map((evt) => (
                  <div
                    key={evt.id}
                    className={`group relative rounded-3xl bg-white dark:bg-white/5 border border-gray-200/50 dark:border-slate-800/80 p-5 sm:p-6 shadow-sm flex gap-5 transition-all hover:border-[#E31837]/30 ${
                      evt.status === 'past' ? 'opacity-50' : ''
                    }`}
                  >
                    {/* Visual Red Tag for Upcoming, Slate for Past */}
                    <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${evt.status === 'past' ? 'bg-slate-400' : 'bg-[#E31837]'}`} />

                    {/* Left Sticky calendar date icon */}
                    <div className="w-20 h-20 bg-slate-50 dark:bg-black/40 border border-gray-100 dark:border-slate-800 rounded-2xl flex flex-col items-center justify-center text-center shrink-0">
                      <span className="text-[8px] font-black text-[#E31837] uppercase tracking-widest">{evt.month || "MAI"}</span>
                      <span className="text-2xl font-black font-serif text-slate-850 dark:text-white leading-tight">{evt.day || "15"}</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-2 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded-md">
                          {evt.category || "Atelier"}
                        </span>
                        <span className="text-gray-350 dark:text-slate-750 font-black">•</span>
                        <span className="text-[9px] font-semibold text-slate-400">
                          {evt.date}
                        </span>
                      </div>

                      <h4 className="text-sm font-black text-slate-850 dark:text-white uppercase leading-tight tracking-wide">{evt.title}</h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-light line-clamp-2 leading-relaxed">{evt.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[10px] text-slate-450 dark:text-slate-400">
                        <div className="flex items-center gap-1">
                          <MapPin size={10} className="text-[#E31837]" />
                          <span>{evt.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={10} className="text-[#E31837]" />
                          <span>{evt.time}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions panel */}
                    <div className="flex flex-col justify-end gap-2 border-l border-slate-100 dark:border-slate-800/80 pl-4 shrink-0">
                      <button
                        onClick={() => startEditEvent(evt)}
                        className="p-2 text-slate-400 hover:text-red-650 dark:hover:text-red-400 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl transition-all cursor-pointer"
                        title="Modifier l'événement"
                      >
                        <Edit2 size={14} />
                      </button>
                      {confirmDeleteEventId === evt.id ? (
                        <div className="flex flex-col items-center gap-1 shrink-0">
                          <button
                            onClick={() => deleteEvent(evt.id)}
                            className="bg-red-600 text-white px-2 py-1 rounded text-[10px] font-bold hover:bg-red-700 transition"
                          >
                            Oui
                          </button>
                          <button
                            onClick={() => setConfirmDeleteEventId(null)}
                            className="bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white px-2 py-1 rounded text-[10px] font-bold hover:bg-slate-300 transition"
                          >
                            Non
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmDeleteEventId(evt.id)}
                          className="p-2 text-slate-400 hover:text-[#E31837] hover:bg-rose-50 dark:hover:bg-red-950/20 rounded-xl transition-all cursor-pointer"
                          title="Désactiver / Supprimer"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL EDITING FORMATION */}
      <AnimatePresence>
        {editingTrainingId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setEditingTrainingId(null)}
            />
            
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-[2rem] bg-white dark:bg-slate-950 p-6 sm:p-8 border border-gray-200/50 dark:border-slate-800/80 shadow-2xl z-20 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <BookOpen className="text-[#00209F]" size={20} />
                  <h3 className="text-sm font-black uppercase text-slate-800 dark:text-white tracking-widest">Modifier la Formation</h3>
                </div>
                <button
                  onClick={() => setEditingTrainingId(null)}
                  className="p-2 text-slate-400 hover:text-[#E31837] rounded-lg cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={saveEditedTraining} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Intitulé</label>
                  <input
                    type="text"
                    required
                    value={eTTitle}
                    onChange={(e) => setETTitle(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Sous-titre / Accroche</label>
                    <input
                      type="text"
                      required
                      value={eTSubtitle}
                      onChange={(e) => setETSubtitle(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Durée</label>
                    <input
                      type="text"
                      required
                      value={eTDuration}
                      onChange={(e) => setETDuration(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Description narrative</label>
                  <textarea
                    required
                    rows={4}
                    value={eTDesc}
                    onChange={(e) => setETDesc(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Nbre Modules</label>
                    <input
                      type="number"
                      required
                      value={eTModules}
                      onChange={(e) => setETModules(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Difficulté (Niveau)</label>
                    <select
                      value={eTLevelName}
                      onChange={(e) => setETLevelName(e.target.value)}
                      className="w-full text-xs px-3 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    >
                      <option value="Débutant">Débutant</option>
                      <option value="Intermédiaire">Intermédiaire</option>
                      <option value="Avancé">Avancé</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Atouts (clist séparés par virgules)</label>
                  <input
                    type="text"
                    required
                    value={eTBenefits}
                    onChange={(e) => setETBenefits(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">URL d'Image</label>
                  <input
                    type="text"
                    required
                    value={eTImage}
                    onChange={(e) => setETImage(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Lien d'inscription (Bouton S'inscrire) / Formulaire</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ex: /programme/postuler, externe ou cliquez à droite"
                        value={eTRegistrationUrl}
                        onChange={(e) => setETRegistrationUrl(e.target.value)}
                        className="flex-1 text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => openFormBuilder('training', 'edit', eTTitle)}
                        className="px-3 py-3 text-[10px] font-bold text-white bg-gradient-to-r from-[#00209F] to-[#E31837] rounded-xl hover:shadow-md transition-all cursor-pointer whitespace-nowrap flex items-center gap-1"
                      >
                        <Inbox className="w-3.5 h-3.5" />
                        Form
                      </button>
                    </div>
                    {eTRegistrationUrl?.startsWith('/inscription/') && (
                      <p className="text-[9px] text-emerald-600 dark:text-emerald-400 font-semibold pl-1 mt-1 animate-pulse">
                        ✓ Formulaire lié : <span className="font-mono">{eTRegistrationUrl}</span>
                      </p>
                    )}
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Statut</label>
                    <select
                      value={eTStatus}
                      onChange={(e) => setETStatus(e.target.value as 'active' | 'completed')}
                      className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    >
                      <option value="active">À Venir / En cours</option>
                      <option value="completed">Passé / Terminé</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingTrainingId(null)}
                    className="flex-1 py-3 text-xs uppercase font-bold tracking-widest bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200 rounded-xl hover:bg-slate-200 transition-all cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 text-xs uppercase font-bold tracking-widest bg-[#00209F] text-white rounded-xl hover:bg-[#00209F]/90 transition-all shadow-md cursor-pointer"
                  >
                    Enregistrer la mise à jour
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL EDITING EVENEMENT */}
      <AnimatePresence>
        {editingEventId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setEditingEventId(null)}
            />
            
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-[2rem] bg-white dark:bg-slate-950 p-6 sm:p-8 border border-gray-200/50 dark:border-slate-800/80 shadow-2xl z-20 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="text-[#E31837]" size={20} />
                  <h3 className="text-sm font-black uppercase text-slate-800 dark:text-white tracking-widest">Modifier l'Événement</h3>
                </div>
                <button
                  onClick={() => setEditingEventId(null)}
                  className="p-2 text-slate-400 hover:text-[#E31837] rounded-lg cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={saveEditedEvent} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Intitulé</label>
                  <input
                    type="text"
                    required
                    value={eETitle}
                    onChange={(e) => setEETitle(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Date d'affichage</label>
                    <input
                      type="text"
                      required
                      value={eEDate}
                      onChange={(e) => setEEDate(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Jour Num</label>
                      <input
                        type="text"
                        required
                        value={eEDay}
                        onChange={(e) => setEEDay(e.target.value)}
                        className="w-full text-xs px-3 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Mois (Abrégé)</label>
                      <input
                        type="text"
                        required
                        value={eEMonth}
                        onChange={(e) => setEEMonth(e.target.value)}
                        className="w-full text-xs px-3 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Lieu</label>
                    <input
                      type="text"
                      required
                      value={eELocation}
                      onChange={(e) => setEELocation(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Horaires</label>
                    <input
                      type="text"
                      required
                      value={eETime}
                      onChange={(e) => setEETime(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Catégorie</label>
                    <input
                      type="text"
                      required
                      value={eECategory}
                      onChange={(e) => setEECategory(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Statut</label>
                    <select
                      value={eEStatus}
                      onChange={(e) => setEEStatus(e.target.value as any)}
                      className="w-full text-xs px-3 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    >
                      <option value="upcoming">À venir (Upcoming)</option>
                      <option value="past">Passé (Past)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Description narrative</label>
                  <textarea
                    required
                    rows={4}
                    value={eEDesc}
                    onChange={(e) => setEEDesc(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none resize-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Lien du formulaire d'inscription (Bouton S'inscrire) / Formulaire</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ex: /programme/postuler, externe ou cliquez à droite"
                      value={eERegistrationUrl}
                      onChange={(e) => setEERegistrationUrl(e.target.value)}
                      className="flex-1 text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => openFormBuilder('event', 'edit', eETitle)}
                      className="px-3 py-3 text-[10px] font-bold text-white bg-gradient-to-r from-[#00209F] to-[#E31837] rounded-xl hover:shadow-md transition-all cursor-pointer whitespace-nowrap flex items-center gap-1"
                    >
                      <Inbox className="w-3.5 h-3.5" />
                      Form
                    </button>
                  </div>
                  {eERegistrationUrl?.startsWith('/inscription/') && (
                    <p className="text-[9px] text-emerald-600 dark:text-emerald-400 font-semibold pl-1 mt-1 animate-pulse">
                      ✓ Formulaire lié : <span className="font-mono">{eERegistrationUrl}</span>
                    </p>
                  )}
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingEventId(null)}
                    className="flex-1 py-3 text-xs uppercase font-bold tracking-widest bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200 rounded-xl hover:bg-slate-200 transition-all cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 text-xs uppercase font-bold tracking-widest bg-[#E31837] text-white rounded-xl hover:bg-[#E31837]/90 transition-all shadow-md cursor-pointer"
                  >
                    Enregistrer l'événement
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL EDITING ACTIVITÉ */}
      <AnimatePresence>
        {editingActivityId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setEditingActivityId(null)}
            />
            
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-[2rem] bg-white dark:bg-slate-950 p-6 sm:p-8 border border-gray-200/50 dark:border-slate-800/80 shadow-2xl z-20 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Layers className="text-blue-600" size={20} />
                  <h3 className="text-sm font-black uppercase text-slate-800 dark:text-white tracking-widest">Modifier l'Activité</h3>
                </div>
                <button
                  onClick={() => setEditingActivityId(null)}
                  className="p-2 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={saveEditedActivity} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Intitulé de l'activité</label>
                  <input
                    type="text"
                    required
                    value={eATitle}
                    onChange={(e) => setEATitle(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Slogan / Sous-titre</label>
                    <input
                      type="text"
                      required
                      value={eASubtitle}
                      onChange={(e) => setEASubtitle(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Durée</label>
                    <input
                      type="text"
                      required
                      value={eADuration}
                      onChange={(e) => setEADuration(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Description narrative</label>
                  <textarea
                    required
                    rows={4}
                    value={eADesc}
                    onChange={(e) => setEADesc(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Nbre de sessions / modules</label>
                    <input
                      type="number"
                      required
                      value={eAModules}
                      onChange={(e) => setEAModules(parseInt(e.target.value) || 1)}
                      className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Niveau d'exigence</label>
                    <select
                      value={eALevelName}
                      onChange={(e) => {
                        setEALevelName(e.target.value);
                        if (e.target.value === 'Débutant') setEALevel(33);
                        if (e.target.value === 'Tous niveaux') setEALevel(50);
                        if (e.target.value === 'Ouvert à tous') setEALevel(60);
                        if (e.target.value === 'Intervenu / Spécialiste') setEALevel(85);
                      }}
                      className="w-full text-xs px-3 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    >
                      <option value="Débutant">Débutant</option>
                      <option value="Tous niveaux">Tous niveaux</option>
                      <option value="Ouvert à tous">Ouvert à tous</option>
                      <option value="Intervenu / Spécialiste">Intervenu / Spécialiste</option>
                    </select>
                  </div>
                  <div className="space-y-1 col-span-2 sm:col-span-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block font-mono">Couleur d'accent</label>
                    <input
                      type="text"
                      required
                      value={eAColor}
                      onChange={(e) => setEAColor(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Atouts (séparés par virgules)</label>
                  <input
                    type="text"
                    required
                    value={eABenefits}
                    onChange={(e) => setEABenefits(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">URL d'Image</label>
                  <input
                    type="text"
                    required
                    value={eAImage}
                    onChange={(e) => setEAImage(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Lien d'inscription (Bouton S'inscrire) / Formulaire</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ex: /programme/postuler, externe ou cliquez à droite"
                        value={eARegistrationUrl}
                        onChange={(e) => setEARegistrationUrl(e.target.value)}
                        className="flex-1 text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => openFormBuilder('activity', 'edit', eATitle)}
                        className="px-3 py-3 text-[10px] font-bold text-white bg-gradient-to-r from-[#00209F] to-[#E31837] rounded-xl hover:shadow-md transition-all cursor-pointer whitespace-nowrap flex items-center gap-1"
                      >
                        <Inbox className="w-3.5 h-3.5" />
                        Form
                      </button>
                    </div>
                    {eARegistrationUrl?.startsWith('/inscription/') && (
                      <p className="text-[9px] text-emerald-600 dark:text-emerald-400 font-semibold pl-1 mt-1 animate-pulse">
                        ✓ Formulaire lié : <span className="font-mono">{eARegistrationUrl}</span>
                      </p>
                    )}
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Statut</label>
                    <select
                      value={eAStatus}
                      onChange={(e) => setEAStatus(e.target.value as 'upcoming' | 'past')}
                      className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-220 dark:border-slate-800 rounded-xl text-slate-950 dark:text-white outline-none"
                    >
                      <option value="upcoming">À Venir / En cours</option>
                      <option value="past">Passé / Terminé</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingActivityId(null)}
                    className="flex-1 py-3 text-xs uppercase font-bold tracking-widest bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200 rounded-xl hover:bg-slate-200 transition-all cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 text-xs uppercase font-bold tracking-widest bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-md cursor-pointer"
                  >
                    Mettre à jour
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL CHAMP DE CRÉATION DE FORMULAIRE PERSONNALISÉ */}
      <AnimatePresence>
        {isBuilderOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsBuilderOpen(false)}
            />
            
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl rounded-[2.5rem] bg-white dark:bg-slate-900 p-8 border border-gray-200/50 dark:border-slate-800/80 shadow-2xl z-20 text-left my-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[#E31837]/10 text-[#E31837]">
                    <Inbox size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black uppercase text-slate-800 dark:text-white tracking-widest animate-pulse">Créateur de Formulaire Dynamique</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Configurez des questions adaptées aux candidats</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsBuilderOpen(false)}
                  className="p-2 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-6">
                {/* Form Title config */}
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block">Titre de la Page de Formulaire</label>
                  <input
                    type="text"
                    value={builderTitle}
                    onChange={(e) => setBuilderTitle(e.target.value)}
                    placeholder="Ex: Formulaire d'admission - Certificat de leadership"
                    className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-950 dark:text-white font-serif font-bold text-sm"
                  />
                </div>

                {/* Fields list */}
                <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                  <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 block pb-1 border-b border-dashed border-gray-200 dark:border-slate-800">
                    Séquence des Questions du Candidat
                  </span>
                  {builderFields.length === 0 ? (
                    <div className="text-center py-6 text-slate-400 text-xs">
                      Aucun champ personnalisé. Ajoutez-en un ci-dessous !
                    </div>
                  ) : (
                    builderFields.map((field, index) => (
                      <div 
                        key={field.id}
                        className="p-4 rounded-2xl bg-slate-50 dark:bg-white/2 border border-gray-100 dark:border-white/5 space-y-3 transition-colors hover:border-[#00209F]/20"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono bg-blue-50/50 text-[#00209F] dark:bg-blue-900/20 dark:text-blue-300 px-2 py-0.5 rounded-md font-bold">
                            #{index + 1}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => moveBuilderField(index, 'up')}
                              disabled={index === 0}
                              className="p-1.5 text-slate-400 hover:text-slate-600 disabled:opacity-30 cursor-pointer"
                              title="Monter"
                            >
                              <ArrowUp size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveBuilderField(index, 'down')}
                              disabled={index === builderFields.length - 1}
                              className="p-1.5 text-slate-400 hover:text-slate-600 disabled:opacity-30 cursor-pointer"
                              title="Descendre"
                            >
                              <ArrowDown size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeBuilderField(field.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                              title="Supprimer ce champ"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[8px] font-bold uppercase text-slate-400 block">Question / Label de Saisie</label>
                            <input
                              type="text"
                              value={field.label}
                              onChange={(e) => updateBuilderField(field.id, { label: e.target.value })}
                              placeholder="Indiquez l'intitulé exact de la question..."
                              className="w-full text-xs px-3 py-2 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-lg outline-none text-slate-900 dark:text-white"
                            />
                          </div>
                          
                          <div className="space-y-1">
                            <label className="text-[8px] font-bold uppercase text-slate-400 block">Type de champ</label>
                            <select
                              value={field.type}
                              onChange={(e) => updateBuilderField(field.id, { type: e.target.value })}
                              className="w-full text-xs px-2.5 py-2 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-lg outline-none text-slate-900 dark:text-white"
                            >
                              <option value="text">Texte classique (Une Ligne)</option>
                              <option value="textarea">Rédiger (Paragraphe / Motivation)</option>
                              <option value="email">Courriel (Validation E-mail)</option>
                              <option value="phone">Téléphone / WhatsApp</option>
                              <option value="select">Choix Multiple (Menu déroulant)</option>
                              <option value="checkbox">Case à Cocher (Oui/Non)</option>
                              <option value="file">Joint (CV, Diplômes, Dossier)</option>
                            </select>
                          </div>
                        </div>

                        {/* select placeholder or options inputs depending on choice */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[8px] font-bold uppercase text-slate-400 block">
                              {field.type === 'select' ? "Option(s) de sélection (Séparées par virgules)" : "Exemple de saisie / Placeholder"}
                            </label>
                            <input
                              type="text"
                              value={field.type === 'select' ? (field.options || '') : (field.placeholder || '')}
                              onChange={(e) => {
                                const valName = field.type === 'select' ? 'options' : 'placeholder';
                                updateBuilderField(field.id, { [valName]: e.target.value });
                              }}
                              placeholder={field.type === 'select' ? "Option 1, Option 2, Option 3" : "Ex: Insérez votre réponse..."}
                              className="w-full text-[11px] px-3 py-2 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-lg outline-none text-slate-900 dark:text-white"
                            />
                          </div>

                          <div className="flex items-center justify-between p-2.5 bg-white dark:bg-black/20 rounded-xl border border-gray-150 dark:border-slate-800/60 mt-1 self-end">
                            <span className="text-[10px] font-bold uppercase text-slate-500">Champ Obligatoire (Requis) ?</span>
                            <button
                              type="button"
                              onClick={() => updateBuilderField(field.id, { required: !field.required })}
                              className={`w-8 h-4 rounded-full relative transition-colors ${field.required ? 'bg-[#00209F]' : 'bg-slate-350'}`}
                            >
                              <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${field.required ? 'left-4.5' : 'left-0.5'}`} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Add dynamic field button row */}
                <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-gray-100 dark:border-slate-800/40">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Besoin d'un champ supplémentaire ?</span>
                  <button
                    type="button"
                    onClick={addBuilderField}
                    className="px-4 py-2 text-xs font-bold text-white bg-[#00209F] hover:bg-[#00209F]/95 rounded-xl flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                  >
                    <PlusCircle size={14} />
                    Ajouter une Question
                  </button>
                </div>
              </div>

              {/* Modal controls */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsBuilderOpen(false)}
                  className="flex-1 py-3 text-xs uppercase font-bold tracking-widest bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700/60 transition-all cursor-pointer"
                >
                  Fermer sans sauvegarder
                </button>
                <button
                  type="button"
                  onClick={saveCustomForm}
                  className="flex-1 py-3 text-xs uppercase font-bold tracking-widest bg-gradient-to-r from-[#00209F] to-[#E31837] text-white rounded-xl hover:shadow-lg transition-all cursor-pointer"
                >
                  Sauvegarder et lier
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
