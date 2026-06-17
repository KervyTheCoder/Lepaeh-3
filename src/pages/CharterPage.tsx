import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  UserCheck, 
  Scale, 
  ArrowRight, 
  Gavel,
  Eye,
  FileCheck,
  Heart,
  Share2
} from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';
import HaloGradient from '../components/HaloGradient';

const Users = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const ethicalPillars = [
  {
    title: 'La Solidarité',
    description: 'Nous privilégions l\'entraide et le soutien mutuel entre les membres et envers nos bénéficiaires.',
    icon: Users,
    width: 'w-full',
    accent: 'navy'
  },
  {
    title: 'La Bienveillance',
    description: 'Nous agissons avec empathie, en bannissant tout jugement de valeur ou comportement agressif.',
    icon: Heart,
    width: 'w-[92%]',
    accent: 'red'
  },
  {
    title: 'La Transparence',
    description: 'Nous garantissons un accès clair à l\'information sur la gestion financière et les décisions du Bureau.',
    icon: Eye,
    width: 'w-[84%]',
    accent: 'navy'
  },
  {
    title: 'Le Partage',
    description: 'Nous encourageons la transmission des savoirs, des compétences et du temps de chacun pour le bien collectif.',
    icon: Share2,
    width: 'w-[76%]',
    accent: 'red'
  },
  {
    title: 'L\'Engagement',
    description: 'Chaque membre participe, à la mesure de ses moyens, au rayonnement et à la vie de l\'association.',
    icon: ShieldCheck,
    width: 'w-[68%]',
    accent: 'navy'
  }
];

const articles = [
  {
    id: '01',
    title: 'Objet du règlement interne',
    content: (
      <>
        <p>Le présent règlement interne a pour but d'expliquer concrètement comment fonctionne l'association au quotidien. Il précise :</p>
        <h4 className="font-bold mt-4">1. Les règles de conduite</h4>
        <p className="text-sm">Principe ou norme de comportement que les membres s'engagent à respecter pour assurer le bon fonctionnement du groupe et le respect des valeurs communes.</p>
        <h4 className="font-bold mt-4">2. Les obligations des membres</h4>
        <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
          <li><strong>A) Obligations financières :</strong> Paiement de la cotisation mensuelle pour maintenir la qualité de membre. Remboursement de frais spécifiques liés à certaines activités.</li>
          <li><strong>B) Obligations de comportement (Loyauté) :</strong> Respect des statuts et du règlement intérieur. Non-concurrence et loyauté envers l'association. Discrétion sur les informations internes.</li>
          <li><strong>C) Obligations de participation :</strong> Respect du but associatif. Participation aux Assemblées Générales. Contribution bénévole selon les termes définis.</li>
        </ul>
        <h4 className="font-bold mt-4">3. Procédures internes</h4>
        <p className="text-sm">Les procédures précisent « qui fait quoi, comment et quand » pour éviter les malentendus et sécuriser la gestion.</p>
        <ol className="list-decimal pl-5 mt-2 space-y-1 text-sm">
          <li><strong>Dépôt du dossier :</strong> Fournir informations personnelles / CV et motivation écrite.</li>
          <li><strong>Analyse du dossier :</strong> Étude par le Bureau ou le Conseil d'Administration.</li>
          <li><strong>Validation Decision :</strong> d'admission ou de refus motivée.</li>
          <li><strong>Signature & Cotisation :</strong> Signature du formulaire d'adhésion et paiement de la cotisation.</li>
        </ol>
      </>
    ),
    icon: Scale
  },
  {
    id: '02',
    title: 'Respect des statuts',
    content: (
      <>
        <p>Le respect des statuts est l'obligation suprême de tout membre. Le règlement intérieur vient préciser les comportements attendus pour l'application de ces statuts. En cas de contradiction, les statuts prévalent toujours.</p>
        <ul className="list-disc pl-5 mt-4 space-y-2 text-sm">
          <li><strong>Adhésion aux statuts :</strong> tout membre reconnaît avoir pris connaissance des statuts et s'engage à en respecter l'objet et les principes.</li>
          <li><strong>Respect du Règlement Intérieur :</strong> nul ne peut invoquer l'ignorance de ces textes pour justifier un manquement.</li>
          <li><strong>Sanction des statuts :</strong> le non-respect des règles constitue un « motif grave » pouvant entraîner l'exclusion immédiate.</li>
        </ul>
      </>
    ),
    icon: FileCheck
  },
  {
    id: '03',
    title: 'Valeurs de l\'association',
    content: (
      <>
        <p>Les valeurs de LEPAEH constituent le socle éthique partagé par tous ses membres. Elles définissent l'identité de notre structure et orientent nos actions, nos projets et nos comportements au quotidien.</p>
        <ul className="list-disc pl-5 mt-4 space-y-2 text-sm">
          <li><strong>La Solidarité :</strong> Nous privilégions l'entraide et le soutien mutuel entre les membres et envers nos bénéficiaires.</li>
          <li><strong>La Bienveillance :</strong> Nous agissons avec empathie, en bannissant tout jugement de valeur ou comportement agressif.</li>
          <li><strong>La Transparence :</strong> Nous garantissons un accès clair à l'information sur la gestion financière et les décisions du Bureau.</li>
          <li><strong>Le Partage :</strong> Nous encourageons la transmission des savoirs, des compétences et du temps de chacun pour le bien collectif.</li>
          <li><strong>L'Engagement :</strong> Chaque membre participe, à la mesure de ses moyens, au rayonnement et à la vie de l'association.</li>
        </ul>
      </>
    ),
    icon: Heart
  },
  {
    id: '04',
    title: 'Admission des membres',
    content: (
      <>
        <p>Pour intégrer l'association, une personne doit comprendre et accepter les objectifs de LEPAEH, fournir ses informations personnelles ou son CV, et montrer sa motivation.</p>
        <h4 className="font-bold mt-4">Conditions d'admission :</h4>
        <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
          <li>Comprendre et adhérer aux objectifs de LEPAEH.</li>
          <li>Fournir ses informations personnelles ou son CV.</li>
          <li>Exprimer sa motivation clairement.</li>
          <li>Analyse du dossier et validation par l'administration ou le Conseil.</li>
        </ul>
        <h4 className="font-bold mt-4">Important : L'association peut refuser une candidature si :</h4>
        <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
          <li>Le comportement est jugé incompatible avec les valeurs de l'association.</li>
          <li>La motivation est insuffisante.</li>
        </ul>
      </>
    ),
    icon: UserCheck
  },
  {
    id: '05',
    title: 'Catégories de membres',
    content: (
      <>
        <p>L'association LEPAEH reconnaît plusieurs catégories de membres, chacune ayant des droits et des responsabilités différentes :</p>
        <ul className="list-disc pl-5 mt-4 space-y-2 text-sm">
          <li><strong>Membres fondateurs (Fondateurs) :</strong> Créateurs de l'association.</li>
          <li><strong>Membres actifs (Actifs) :</strong> Participent régulièrement aux activités.</li>
          <li><strong>Membres AG (Votants) :</strong> Ont le droit de vote en Assemblée Générale.</li>
          <li><strong>Membres d'honneur (Honorifiques) :</strong> Personnes reconnues pour leur contribution.</li>
        </ul>
      </>
    ),
    icon: Users
  },
  {
    id: '06',
    title: 'Droits des membres',
    content: (
      <>
        <p>Les droits des membres garantissent leur participation active et démocratique à la vie de l'association.</p>
        <ol className="list-decimal pl-5 mt-4 space-y-2 text-sm">
          <li><strong>Droit à l'information :</strong> Tout membre à jour de sa cotisation a le droit d'être informé des activités, des projets et de la situation financière. Il peut consulter les procès-verbaux des AG et les rapports financiers annuels.</li>
          <li>
            <strong>Droit de participation et de vote :</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Participer aux activités et utiliser les services de l'association.</li>
              <li>Voter lors des Assemblées Générales (une personne = une voix).</li>
              <li>Se porter candidat aux instances dirigeantes selon les conditions d'ancienneté.</li>
            </ul>
          </li>
          <li><strong>Droit d'expression et de proposition :</strong> Tout membre peut soumettre des suggestions ou des projets au Bureau et dispose d'une liberté d'expression lors des débats en AG dans le respect des règles de courtoisie.</li>
          <li><strong>Droit de retrait (Démission) :</strong> Tout membre a le droit de démissionner à tout moment, sans avoir à justifier sa décision, par simple information écrite adressée au Président.</li>
          <li><strong>Droit à la défense :</strong> En cas de procédure disciplinaire, le membre a le droit d'être informé des faits reprochés, de consulter son dossier et d'être entendu avant toute sanction.</li>
        </ol>
      </>
    ),
    icon: ShieldCheck
  },
  {
    id: '07',
    title: 'Devoirs des membres',
    content: (
      <>
        <p>Les devoirs représentent l'engagement moral et contractuel de chaque adhérent envers le collectif.</p>
        <ol className="list-decimal pl-5 mt-4 space-y-2 text-sm">
          <li><strong>Obligation de loyauté et de réserve :</strong> Chaque membre s'engage à ne pas nuire aux intérêts ou à la réputation de l'association, que ce soit par des actes, des écrits ou des propos publics.</li>
          <li><strong>Obligation financière (Cotisation) :</strong> Le paiement de la cotisation est obligatoire. Tout retard supérieur à 3 mois peut entraîner la suspension des droits de vote et mener à la radiation d'office.</li>
          <li><strong>Respect des textes fondateurs :</strong> Le membre a le devoir de connaître et d'appliquer strictement les Statuts et le présent Règlement Intérieur. Nul ne peut s'affranchir des règles collectives pour son intérêt personnel.</li>
          <li>
            <strong>Participation à la vie associative :</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Répondre aux convocations des Assemblées Générales (ou donner un pouvoir en cas d'absence).</li>
              <li>Contribuer selon ses compétences au bon déroulement des projets.</li>
              <li>Respecter les consignes de sécurité et d'organisation données par les dirigeants.</li>
            </ul>
          </li>
          <li><strong>Respect du matériel et des locaux :</strong> Chaque membre est responsable des dégradations causées par négligence. Il s'engage à rendre le matériel emprunté dans les délais et l'état convenus.</li>
        </ol>
      </>
    ),
    icon: Scale
  },
  {
    id: '08',
    title: 'Cotisations',
    content: (
      <>
        <ol className="list-decimal pl-5 space-y-4 text-sm">
          <li><strong>Le Droit d'adhésion (Droit d'entrée) :</strong> Somme demandée une seule fois, au moment où la personne rejoint l'association. Elle couvre les frais administratifs d'inscription. Non remboursable.</li>
          <li>
            <strong>La Cotisation mensuelle :</strong> Contribution financière versée régulièrement par le membre. Son montant est fixé par le Conseil d'Administration. Le non-paiement est un motif de radiation automatique.
            <h5 className="font-bold mt-2">Sanctions en cas de non-paiement :</h5>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Suspension des droits de vote après 3 mois de retard.</li>
              <li>Exclusion définitive après mise en demeure restée sans réponse.</li>
            </ul>
          </li>
        </ol>
      </>
    ),
    icon: FileCheck
  },
  {
    id: '09',
    title: 'Participation aux réunions',
    content: (
      <>
        <ol className="list-decimal pl-5 space-y-3 text-sm">
          <li><strong>Convocation et Ordre du jour :</strong> Les membres sont convoqués au moins 15 jours avant la date fixée. La convocation précise l'ordre du jour, la date, l'heure et le lieu. Seuls les points inscrits à l'ordre du jour peuvent faire l'objet d'un vote.</li>
          <li><strong>Assiduité et Prévenance :</strong> La participation est un devoir moral pour tout membre actif. En cas d'empêchement, le membre doit prévenir le Secrétaire et utiliser le dispositif de procuration.</li>
          <li>
            <strong>Tenue des débats :</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Arriver à l'heure pour ne pas retarder l'ouverture de la séance.</li>
              <li>Respecter le temps de parole imparti et les instructions du Président de séance.</li>
              <li>S'exprimer de manière constructive, sans couper la parole.</li>
            </ul>
          </li>
          <li><strong>Procès-verbal :</strong> À chaque réunion, une feuille de présence doit être signée. Les décisions sont consignées dans un procès-verbal (PV) rédigé par le Secrétaire et signé par le Président.</li>
          <li><strong>Conséquences de l'absentéisme :</strong> Une absence répétée et non justifiée 3 fois consécutives aux réunions du Conseil d'Administration ou du Bureau peut entraîner la déchéance du mandat de l'administrateur concerné, après rappel à l'ordre.</li>
        </ol>
      </>
    ),
    icon: Users
  },
  {
    id: '10',
    title: 'Absences',
    content: (
      <>
        <ol className="list-decimal pl-5 space-y-4 text-sm">
          <li>
            <strong>Absence aux Assemblées Générales (AG) :</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Le quorum : si trop de membres sont absents, l'AG ne peut pas délibérer et doit être reportée.</li>
              <li>La perte d'influence : un membre absent ne vote pas. Utiliser la procuration pour éviter cela.</li>
              <li>Sanction : après 3 absences non justifiées, le membre sera considéré comme démissionnaire et exclu définitivement. Si justifiées, exclusion temporaire avec perte du droit de vote pour l'année suivante.</li>
            </ul>
          </li>
          <li>
             <strong>Absence aux activités :</strong>
             <ul className="list-disc pl-5 mt-1 space-y-1">
               <li>Pas de remboursement de cotisation pour une absence de votre fait.</li>
               <li>Radiation possible pour absence prolongée et sans nouvelles (désintérêt manifeste).</li>
             </ul>
          </li>
          <li>
             <strong>Absence des Dirigeants :</strong>
             <p className="mt-1">Les responsabilités sont plus lourdes. Le CA peut nommer un remplaçant temporaire ou provoquer de nouvelles élections en cas d'absence prolongée d'un dirigeant.</p>
             <h5 className="font-bold mt-2">Absences acceptables :</h5>
             <ul className="list-disc pl-5 mt-1 space-y-1">
               <li>Maladie, urgence ou obligations importantes.</li>
               <li>Délai de prévenance : au moins 48h à l'avance en cas d'empêchement.</li>
             </ul>
          </li>
        </ol>
      </>
    ),
    icon: UserCheck
  },
  {
    id: '11',
    title: 'Discipline',
    content: (
      <>
        <p>La discipline permet de maintenir l'ordre au sein de l'association.</p>
        <h4 className="font-bold mt-4">Comportements interdits :</h4>
        <ul className="list-disc pl-5 mt-2 space-y-2 text-sm">
          <li>Manque de respect envers un membre ou un dirigeant.</li>
          <li>Désobéissance aux règles et décisions de l'association.</li>
          <li>Sabotage des activités ou projets de l'association.</li>
          <li>Création de conflits dans les groupes de communication officiels.</li>
        </ul>
      </>
    ),
    icon: Gavel
  },
  {
    id: '12',
    title: 'Sanctions disciplinaires',
    content: (
      <>
        <p>Les sanctions sont proportionnelles à la gravité des faits reprochés. Voici l'échelle des sanctions applicables :</p>
        <ul className="list-disc pl-5 mt-4 space-y-2 text-sm">
          <li><strong>Avertissement :</strong> Rappel formel aux règles, sans suspension de droits.</li>
          <li><strong>Blâme :</strong> Sanction morale notifiée par écrit et conservée au dossier.</li>
          <li><strong>Suspension temporaire :</strong> Interdiction de participer aux activités et aux votes pour 1 à 6 mois.</li>
          <li><strong>Exclusion définitive :</strong> Perte immédiate de la qualité de membre (Radiation).</li>
        </ul>
      </>
    ),
    icon: Scale
  },
  {
    id: '13',
    title: 'Comité disciplinaire',
    content: (
      <>
        <ol className="list-decimal pl-5 space-y-3 text-sm">
          <li><strong>Composition du Comité :</strong> Le Comité Disciplinaire est composé de trois membres actifs, élus chaque année par l'Assemblée Générale. Aucun membre du Bureau (Président, Secrétaire, Trésorier) ne peut y siéger afin de garantir l'impartialité des décisions.</li>
          <li>
            <strong>Motifs de saisine :</strong> Le comité peut être saisi par le Bureau ou par une plainte écrite signée d'au moins 3 membres. Les motifs valables sont :
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Non-respect répété des statuts ou du règlement intérieur.</li>
              <li>Non-paiement de la cotisation après deux rappels restés sans effet.</li>
              <li>Comportement injurieux, violent ou discriminatoire.</li>
              <li>Agissements portant un préjudice grave à l'image ou aux intérêts de l'association.</li>
            </ul>
          </li>
          <li>
             <strong>Procédure (Droits de la défense) :</strong>
             <ul className="list-decimal pl-5 mt-1 space-y-1">
               <li>Convocation : lettre recommandée au moins 15 jours avant l'entretien, précisant les faits reprochés.</li>
               <li>Accès au dossier : le membre peut demander à consulter les pièces du dossier avant l'audition.</li>
               <li>Audition : le membre est entendu et a le droit d'être assisté par un autre membre de son choix.</li>
             </ul>
          </li>
          <li><strong>Notification et Recours :</strong> La décision est notifiée par écrit dans les 7 jours suivant l'audition et doit être motivée. Le membre dispose de 15 jours pour faire appel devant le Conseil d'Administration. Le comité de discipline se réunit sur convocation du Président. Il statue après avoir entendu le membre mis en cause, lequel peut consulter son dossier 8 jours avant la séance. Les délibérations du comité sont secrètes.</li>
        </ol>
      </>
    ),
    icon: Gavel
  },
  {
    id: '14',
    title: 'Gestion des conflits',
    content: (
      <>
        <p>La gestion de conflit est un processus de dialogue volontaire visant à résoudre les désaccords entre membres de manière constructive.</p>
        <h4 className="font-bold mt-4">Procédure de Médiation</h4>
        <ol className="list-decimal pl-5 mt-2 space-y-2 text-sm">
          <li><strong>Saisine du Médiateur :</strong> le Bureau nomme un membre neutre n'ayant aucun lien avec le litige.</li>
          <li><strong>Entretien de conciliation :</strong> réunion des parties dans un délai de 7 jours. Échange strictement confidentiel.</li>
          <li><strong>Recherche de compromis :</strong> le médiateur propose une solution ou un protocole d'accord.</li>
          <li><strong>Constat de désaccord :</strong> si la médiation échoue après 2 réunions, rédaction d'un constat d'échec pour le Bureau.</li>
        </ol>
        <p className="mt-4 font-bold text-[#E31837]">IMPORTANT — Cas de harcèlement et violence :</p>
        <p className="mt-2 text-sm">Tout fait relevant du harcèlement (moral ou sexuel) ou de la violence physique ne peut faire l'objet d'une médiation. Il doit être signalé immédiatement au Bureau qui lancera la procédure disciplinaire d'urgence (suspension conservatoire).</p>
      </>
    ),
    icon: Heart
  },
  {
    id: '15',
    title: 'Respect, équité et non-discrimination',
    content: (
      <>
        <h4 className="font-bold">Engagement de Non-Discrimination</h4>
        <p className="mt-2">L'association garantit un environnement inclusif. Est strictement interdite toute distinction, exclusion ou préférence fondée sur :</p>
        <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
          <li>L'origine réelle ou supposée, l'ethnie ou la nationalité.</li>
          <li>Le sexe, l'identité de genre ou l'orientation sexuelle.</li>
          <li>L'état de santé ou le handicap.</li>
          <li>Les opinions politiques, syndicales ou les convictions religieuses.</li>
          <li>L'âge ou l'apparence physique.</li>
        </ul>
        <h4 className="font-bold mt-4">Tolérance Zéro pour le Harcèlement</h4>
        <p className="mt-2 text-sm">Tout comportement répété ayant pour objet ou pour effet une dégradation des conditions de vie associative, portant atteinte à la dignité d'autrui ou créant un environnement intimidant, est considéré comme une faute grave.</p>
        <h4 className="font-bold mt-4">Laïcité et Neutralité</h4>
        <p className="mt-2 text-sm">L'association est un espace de neutralité. Les membres s'interdisent toute propagande ou prosélytisme dans le cadre des activités. L'association ne peut être inféodée à aucun parti, syndicat ou culte.</p>
      </>
    ),
    icon: Scale
  },
  {
    id: '16',
    title: 'Prévention des inconduites sexuelles',
    content: (
      <>
        <ol className="list-decimal pl-5 space-y-3 text-sm">
          <li><strong>Engagement de Tolérance Zéro :</strong> L'association s'engage à garantir un environnement sûr. Tout acte de violence sexuelle ou d'inconduite entraînera une exclusion immédiate et définitive, sans préjudice des poursuites pénales.</li>
          <li>
            <strong>Règles de conduite spécifiques :</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Respecter l'intimité : ne jamais s'isoler seul avec un mineur dans un lieu fermé sans visibilité.</li>
              <li>Intégrité physique : éviter tout contact physique non nécessaire à l'activité.</li>
              <li>Communication appropriée : s'interdire tout échange de messages privés à caractère ambigu ou sexuel.</li>
            </ul>
          </li>
          <li><strong>Dispositif d'Alerte et de Protection :</strong> Signalement au Référent Protection (ou au Président). Confidentialité garantie. Suspension conservatoire immédiate de l'auteur présumé possible. Signalement systématique aux autorités judiciaires en cas de crime ou délit.</li>
        </ol>
      </>
    ),
    icon: ShieldCheck
  },
  {
    id: '17',
    title: 'Utilisation du nom de l\'association',
    content: (
      <>
        <ol className="list-decimal pl-5 space-y-3 text-sm">
          <li><strong>Propriété intellectuelle :</strong> Le nom, l'acronyme LEPAEH et le logo de l'association sont sa propriété exclusive. Nul ne peut les utiliser, les reproduire ou les modifier sans l'accord préalable et écrit du Bureau.</li>
          <li><strong>Prise de parole publique :</strong> Seul le Président (ou une personne dûment mandatée) est autorisé à s'exprimer publiquement au nom de l'association auprès des médias, des élus ou des partenaires.</li>
          <li>
            <strong>Utilisations strictement interdites :</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Appuyer une opinion politique, religieuse ou syndicale personnelle.</li>
              <li>Réaliser des opérations commerciales au bénéfice d'un membre ou d'un tiers.</li>
              <li>Ouvrir des comptes sur les réseaux sociaux au nom de l'association sans validation du CA.</li>
              <li>Poster avec le logo LEPAEH sans l'approbation du Conseil Administratif.</li>
            </ul>
          </li>
        </ol>
      </>
    ),
    icon: Eye
  },
  {
    id: '18',
    title: 'Communication interne',
    content: (
      <>
        <ol className="list-decimal pl-5 space-y-3 text-sm">
          <li><strong>Canaux officiels :</strong> L'association utilise le courriel (canal privilégié), l'affichage dans les locaux, et un espace numérique (WhatsApp / site web) pour ses communications obligatoires.</li>
          <li>
            <strong>Groupes de discussion (WhatsApp) :</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Sujets autorisés : uniquement les informations liées à l'objet de l'association.</li>
              <li>Horaires : éviter les envois entre 22h00 PM et 5h00 AM.</li>
              <li>Respect : interdiction de véhiculer des rumeurs, critiques personnelles ou contenu inapproprié.</li>
            </ul>
          </li>
          <li><strong>Protection des données :</strong> Les coordonnées des membres sont strictement réservées à l'usage interne de l'association. Il est interdit de les transmettre à un tiers ou de s'en servir à des fins personnelles sans accord explicite.</li>
        </ol>
      </>
    ),
    icon: Share2
  },
  {
    id: '19',
    title: 'Modification du règlement',
    content: (
      <>
        <ol className="list-decimal pl-5 space-y-3 text-sm">
          <li><strong>Initiative de la modification :</strong> La modification peut être proposée par le Bureau, le CA, ou par un tiers au moins des membres actifs via une demande écrite adressée au Président.</li>
          <li><strong>Organe compétent et Vote :</strong> Les modifications sont adoptées par le Conseil d'Administration à la majorité simple.</li>
          <li>
            <strong>Entrée en vigueur et Opposabilité :</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Envoi par courrier électronique à l'ensemble des membres.</li>
              <li>Affichage dans les locaux de l'association.</li>
              <li>Annexe aux statuts pour toute nouvelle adhésion.</li>
              <li>Tout membre ne s'opposant pas dans un délai de 15 jours est considéré comme ayant accepté les nouvelles dispositions.</li>
            </ul>
          </li>
        </ol>
        <p className="mt-4 font-bold text-[#E31837] text-sm">Aucune modification informelle n'est valable. Toute modification doit suivre la procédure officielle décrite ci-dessus.</p>
        
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10">
           <h4 className="font-bold text-lg text-[#00209F] dark:text-blue-300">Dispositions finales</h4>
           <ol className="list-decimal pl-5 mt-3 space-y-3 text-sm">
             <li><strong>Date d'effet :</strong> Le présent règlement intérieur, adopté par le Conseil d'Administration le 23 mars 2026, entre en vigueur immédiatement. Il se substitue à toute version ou usage antérieur.</li>
             <li>
               <strong>Diffusion et Publicité :</strong>
               <ul className="list-disc pl-5 mt-1 space-y-1">
                 <li>Remise d'un exemplaire (numérique ou papier) à chaque nouvel adhérent.</li>
                 <li>Envoi de la version à jour par courriel à l'ensemble des membres actuels.</li>
                 <li>Disponibilité permanente au siège de l'association ou sur son site internet.</li>
               </ul>
             </li>
             <li><strong>Acceptation tacite :</strong> Tout membre qui s'acquitte de sa cotisation ou participe aux activités après la diffusion du présent règlement est réputé en avoir pris connaissance et en accepter toutes les clauses sans réserve.</li>
           </ol>
        </div>
      </>
    ),
    icon: FileCheck
  }
];

export default function CharterPage() {
  const [activeArticleId, setActiveArticleId] = useState('01');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans relative">
      {/* Paper/Grain Texture Overlay */}
      <div className="fixed inset-0 z-0 opacity-10 dark:opacity-5 pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")' }} />
      
      <SecondaryNav />
      
      {/* 1. Preamble 'Manifesto' (L'Esprit) */}
      <header className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 flex items-center overflow-hidden border-b border-black/5 dark:border-white/5 bg-white dark:bg-[#030712]">
        {/* Background Halos */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20 dark:opacity-40 transition-opacity">
          <HaloGradient color="navy" className="top-0 -left-1/4 w-[1000px] h-[1000px] blur-[120px]" />
          <HaloGradient color="red" className="bottom-0 -right-1/4 w-[800px] h-[800px] blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#E31837]/30 blur-[80px] pointer-events-none transition-opacity" />
            <span className="text-xs font-black tracking-[0.5em] uppercase text-[#E31837] block mb-8">
              MANIFESTE INSTITUTIONNEL
            </span>
            <h1 className="text-4xl lg:text-6xl font-bold font-serif tracking-tight text-[#00209F] dark:text-[#00209F] mb-12">
              L'Esprit de <span className="text-[#E31837]">Gouvernance</span>
            </h1>
            <p className="text-xl lg:text-2xl text-slate-500 dark:text-gray-400 font-light italic leading-relaxed max-w-xl">
              "Agir au-delà de soi. Diriger par l'exemple. Bâtir pour Haïti. 
              La charte de la LEPAEH n'est pas un manuel de règles, 
              c'est le souffle vital de notre engagement citoyen."
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[40vh] lg:h-[60vh] w-full lg:-mr-12 flex items-center justify-center"
          >
            <Scale className="w-64 h-64 lg:w-[30rem] lg:h-[30rem] text-slate-300 dark:text-slate-800" strokeWidth={0.2} />
          </motion.div>
        </div>
      </header>

      {/* 2. Section 'Les 4 Piliers Éthiques' (Left Staircase Layout) */}
      <section className="py-16 lg:py-24 px-6 bg-[#f8fafc] dark:bg-[#030712] transition-colors relative overflow-hidden">
        {/* Balanced Halos */}
        <div className="absolute top-1/2 right-0 w-[800px] h-[800px] -z-0 opacity-10 dark:opacity-30 translate-x-1/4 pointer-events-none transition-opacity">
          <HaloGradient color="red" className="w-full h-full blur-[120px]" />
        </div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] -z-0 opacity-5 dark:opacity-10 -translate-x-1/4 pointer-events-none transition-opacity">
          <HaloGradient color="navy" className="w-full h-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-20">
            <h2 className="text-sm font-black tracking-[0.4em] uppercase text-slate-400 dark:text-gray-500 mb-4">
              FONDATIONS ÉTHIQUES
            </h2>
            <div className="w-20 h-1 bg-[#E31837]" />
          </div>

          <div className="flex flex-col gap-6">
            {ethicalPillars.map((pillar: any, idx: number) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  delay: idx * 0.15, 
                  duration: 0.8, 
                  ease: [0.16, 1, 0.3, 1] 
                }}
                className={`group relative overflow-hidden p-10 lg:p-14 ${pillar.width} transition-all duration-700 bg-white dark:bg-white/3 backdrop-blur-3xl border border-black/5 dark:border-white/5 rounded-[2.5rem] lg:rounded-r-none hover:bg-white/80 dark:hover:bg-white/8 hover:shadow-2xl dark:hover:shadow-none hover:translate-x-4 card-glow`}
              >
                {/* Iridescent Border Hover Effect */}
                <div className={`absolute left-0 top-0 bottom-0 w-[4px] bg-[#E31837] opacity-0 group-hover:opacity-100 transition-opacity`} />
                
                <div className="flex flex-col lg:flex-row lg:items-center gap-10">
                  <div className={`p-6 rounded-2xl inline-flex items-center justify-center transition-all duration-500 ${
                    pillar.accent === 'navy' ? 'bg-[#00209F]/5 text-[#00209F] dark:text-blue-400' : 'bg-[#E31837]/5 text-[#E31837]'
                  } group-hover:scale-110 group-hover:rotate-6`}>
                    <pillar.icon className="w-10 h-10" strokeWidth={1} />
                  </div>
                  
                  <div className="text-left">
                    <h3 className="text-2xl lg:text-4xl font-bold font-serif mb-4 text-[#00209F] dark:text-white tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-lg text-slate-500 dark:text-gray-400 font-light leading-relaxed max-w-2xl">
                      {pillar.description}
                    </p>
                  </div>
                </div>

                {/* Subtle Right Shadow Fade */}
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/10 dark:from-white/2 to-transparent pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Section 'Articles de Conduite' (Style Sidebar & Accordion) */}
      <section className="py-16 lg:py-24 px-6 border-y border-black/5 dark:border-white/5 relative overflow-hidden">
        {/* Subtle Background Halos */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-5 dark:opacity-10 transition-opacity">
          <HaloGradient color="navy" className="top-1/4 right-0 w-[800px] h-[800px]" />
          <HaloGradient color="red" className="bottom-1/4 left-0 w-[600px] h-[600px]" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start relative z-10">
          <div className="lg:col-span-4 sticky top-32">
            <h2 className="text-xs font-black tracking-[0.5em] text-[#E31837] uppercase mb-12">
              CODES DE CONDUITE
            </h2>
            <nav className="flex flex-col gap-2 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700">
              {articles.map((article) => (
                <button
                  key={article.id}
                  onClick={() => setActiveArticleId(article.id)}
                  className={`flex flex-shrink-0 items-center gap-4 px-8 py-6 rounded-2xl text-left transition-all duration-500 group relative overflow-hidden ${
                    activeArticleId === article.id 
                    ? 'bg-slate-900 text-white shadow-xl' 
                    : 'text-slate-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <span className={`text-[10px] sm:text-xs font-black tracking-widest ${activeArticleId === article.id ? 'opacity-50' : 'text-[#E31837]'}`}>
                    ARTICLE {article.id}
                  </span>
                  <span className="font-semibold text-xs sm:text-sm tracking-wide">
                    {article.title}
                  </span>
                  {activeArticleId === article.id && (
                    <motion.div 
                      layoutId="sidebar-active"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-[#E31837]"
                    />
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-8 min-h-[400px] flex items-center">
            <AnimatePresence mode="wait">
              {articles.map((article) => (
                article.id === activeArticleId && (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="p-12 lg:p-20 rounded-[3rem] bg-white/40 dark:bg-white/5 backdrop-blur-3xl border border-black/5 dark:border-white/5 w-full relative card-glow"
                  >
                    <div className="absolute top-0 right-0 p-12 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
                      <article.icon className="w-48 h-48" strokeWidth={1} />
                    </div>
                    
                    <div className="relative z-10">
                      <div className="inline-flex h-14 w-14 rounded-2xl bg-[#E31837]/10 text-[#E31837] items-center justify-center mb-8">
                        <article.icon className="w-6 h-6" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-4xl lg:text-5xl font-bold font-serif mb-10 text-[#00209F] dark:text-white tracking-tight">
                        {article.title}
                      </h3>
                      <div className="text-base lg:text-lg text-slate-600 dark:text-gray-300 font-light leading-relaxed prose dark:prose-invert max-w-none space-y-4">
                        {article.content}
                      </div>
                      
                      <div className="mt-12 pt-12 border-t border-black/5 dark:border-white/5 flex items-center gap-6">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">APPLICATION IMMÉDIATE</span>
                        <div className="h-px flex-1 bg-black/5 dark:border-white/5" />
                        <ShieldCheck className="w-5 h-5 text-green-500" />
                      </div>
                    </div>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. Engagement & Signature (Le Final) */}
      <section className="py-16 lg:py-24 px-6 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="h-20 w-px bg-gradient-to-b from-transparent via-[#E31837] to-transparent mx-auto mb-12" />
            <h2 className="text-4xl lg:text-6xl font-bold font-serif mb-10 tracking-tight text-[#00209F] dark:text-[#00209F]">
              Le Serment de <span className="text-[#E31837]">LEAD</span>
            </h2>
            <p className="text-xl text-slate-500 dark:text-gray-400 font-light leading-relaxed mb-16">
              "En adhérant à cette charte, je m'engage solennellement à servir le projet éducatif haïtien avec intégrité, passion et excellence."
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-4 px-16 py-8 bg-gradient-to-r from-[#00209F] via-[#E31837] to-[#00209F] bg-[length:200%_100%] hover:bg-[100%_0%] transition-all duration-700 rounded-full text-white text-xs font-black tracking-[0.5em] uppercase shadow-2xl hover:shadow-red-600/30"
            >
              Signer l'Engagement
              <ArrowRight className="w-4 h-4 ml-2" />
            </motion.button>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#00209F]/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E31837]/5 blur-[120px] rounded-full pointer-events-none" />
      </section>

      <Footer />
    </div>
  );
}

