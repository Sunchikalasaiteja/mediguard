import React from 'react';
import { Clock, CheckCircle2, Circle, AlertCircle, Timer } from 'lucide-react';
import { Medicine } from '../types';
import { cn } from '../lib/utils';

interface MedicineCardProps {
  medicine: Medicine;
  onStatusChange: (id: string, status: Medicine['status']) => void;
}

export const MedicineCard: React.FC<MedicineCardProps> = ({ medicine, onStatusChange }) => {
  const statusConfig = {
    taken: {
      container: 'bg-emerald-50 border-emerald-200 text-emerald-700',
      iconBg: 'bg-emerald-100 text-emerald-600',
      statusIcon: <CheckCircle2 className="w-6 h-6 text-emerald-600" />,
      label: 'Taken'
    },
    missed: {
      container: 'bg-rose-50 border-rose-200 text-rose-700',
      iconBg: 'bg-rose-100 text-rose-600',
      statusIcon: <AlertCircle className="w-6 h-6 text-rose-600" />,
      label: 'Missed'
    },
    pending: {
      container: 'bg-indigo-50 border-indigo-200 text-indigo-700',
      iconBg: 'bg-indigo-100 text-indigo-600',
      statusIcon: <Timer className="w-6 h-6 text-indigo-600 animate-pulse" />,
      label: 'Pending'
    },
  };

  const config = statusConfig[medicine.status];

  return (
    <div className={cn(
      "p-5 rounded-2xl border-2 transition-all duration-300 flex items-center justify-between shadow-sm hover:shadow-md",
      config.container
    )}>
      <div className="flex items-center gap-5">
        <div className={cn(
          "w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner",
          config.iconBg
        )}>
          <Clock className="w-7 h-7" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-lg text-slate-900">{medicine.name}</h3>
            <span className={cn(
              "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border",
              config.container
            )}>
              {config.label}
            </span>
          </div>
          <div className="flex items-center gap-4 mt-1.5">
            <div className="flex items-center gap-1.5 text-slate-600">
              <Timer className="w-3.5 h-3.5" />
              <span className="text-sm font-semibold">{medicine.time}</span>
            </div>
            <div className="h-3 w-px bg-slate-300" />
            <span className="text-xs font-medium text-slate-500">
              Dosage: <span className="text-slate-900">{medicine.dose}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex gap-2">
          {medicine.status !== 'taken' && (
            <button 
              onClick={() => onStatusChange(medicine.id, 'taken')}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition-colors text-xs font-bold shadow-sm"
            >
              Mark Taken
            </button>
          )}
          {medicine.status !== 'missed' && (
            <button 
              onClick={() => onStatusChange(medicine.id, 'missed')}
              className="px-4 py-2 rounded-xl bg-rose-600 text-white hover:bg-rose-700 transition-colors text-xs font-bold shadow-sm"
            >
              Report Missed
            </button>
          )}
        </div>
        <div className="ml-2">
          {config.statusIcon}
        </div>
      </div>
    </div>
  );
};
