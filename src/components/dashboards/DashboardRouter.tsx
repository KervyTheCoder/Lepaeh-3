import React from 'react';
import { useAuth } from '../../hooks/AuthContext';
import { LEPAEHDepartment } from './types';

// Direct imports of department dashboards
import ConseilDashboard from './ConseilDashboard';
import AdminFinancierDashboard from './AdminFinancierDashboard';
import JuridiqueDashboard from './JuridiqueDashboard';
import CommunicationDashboard from './CommunicationDashboard';
import MarketingDashboard from './MarketingDashboard';
import SanteDashboard from './SanteDashboard';
import LogistiqueDashboard_Component from './LogistiqueDashboard';
import DisciplinaireDashboard from './DisciplinaireDashboard';
import EducatifDashboard from './EducatifDashboard';
import TechnologiqueDashboard from './TechnologiqueDashboard';

import { ShieldAlert, RefreshCw, HelpCircle } from 'lucide-react';

export default function DashboardRouter() {
  const { department, username } = useAuth();

  // Explicit mapping of department string to component using strict TypeScript type
  const renderDepartmentDashboard = () => {
    // Cast department string to LEPAEHDepartment for typed safety check
    const deptKey = department as LEPAEHDepartment;

    switch (deptKey) {
      case "Conseil d'Administration":
        return <ConseilDashboard />;
      case "Direction Administrative et Financière":
        return <AdminFinancierDashboard />;
      case "Département Juridique":
        return <JuridiqueDashboard />;
      case "Direction de la Communication":
        return <CommunicationDashboard />;
      case "Direction Marketing":
        return <MarketingDashboard />;
      case "Direction de la Santé et du Bien-être":
        return <SanteDashboard />;
      case "Direction Logistique":
        return <LogistiqueDashboard_Component />;
      case "Comité Disciplinaire":
        return <DisciplinaireDashboard />;
      case "Département Éducatif et Culturel":
        return <EducatifDashboard />;
      case "Département Technologique":
        return <TechnologiqueDashboard />;
      default:
        return (
          <div className="p-8 rounded-[2.5rem] bg-amber-500/5 dark:bg-amber-950/10 border border-amber-500/20 text-center space-y-6 max-w-lg mx-auto py-16">
            <div className="p-4 rounded-full bg-amber-500/10 text-amber-600 inline-flex">
              <ShieldAlert className="w-10 h-10" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white font-serif">Département Non Enregistré</h3>
              <p className="text-sm font-light text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Bonjour <span className="font-semibold text-[#00209F] dark:text-indigo-400">{username}</span>, vous êtes actuellement enregistré(e) sous le pôle : 
                <span className="block font-bold mt-1 text-[#E31837] font-mono text-xs">"{department || 'Aucun'}"</span>
              </p>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Si ce département est obsolète ou erroné, veuillez contacter le secrétariat général ou modifier vos préférences de profil pour l'affectation automatique.
            </p>

            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#00209F] to-[#E31837] text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2 mx-auto shadow-md hover:opacity-90 transition-opacity"
            >
              <RefreshCw className="w-4 h-4 animate-spin" /> Actualiser mon espace
            </button>
          </div>
        );
    }
  };

  return (
    <div className="w-full">
      {renderDepartmentDashboard()}
    </div>
  );
}
