import React from 'react';
import { Medicine } from '../types';
import { MedicineCard } from './MedicineCard';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { format, startOfWeek, addDays } from 'date-fns';

interface ScheduleViewProps {
  medicines: Medicine[];
  onStatusChange: (id: string, status: Medicine['status']) => void;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({ medicines, onStatusChange }) => {
  const [selectedDate, setSelectedDate] = React.useState(new Date());
  const startDate = startOfWeek(selectedDate);
  
  const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(startDate, i));

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600">
              <CalendarIcon className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Weekly Schedule</h2>
              <p className="text-xs text-slate-400 font-medium">Manage your medication routine for the week</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
            <button className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all text-slate-400 hover:text-indigo-600">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="px-4 text-sm font-bold text-slate-700">
              {format(startDate, 'MMM dd')} - {format(addDays(startDate, 6), 'MMM dd')}
            </span>
            <button className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all text-slate-400 hover:text-indigo-600">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-4 mb-10">
          {weekDays.map((day, i) => {
            const isToday = format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
            const isSelected = format(day, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
            
            return (
              <button
                key={i}
                onClick={() => setSelectedDate(day)}
                className={`flex flex-col items-center p-4 rounded-2xl transition-all border-2 ${
                  isSelected 
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100' 
                    : isToday
                      ? 'bg-indigo-50 border-indigo-100 text-indigo-600'
                      : 'bg-white border-slate-100 text-slate-500 hover:border-indigo-200'
                }`}
              >
                <span className="text-[10px] uppercase font-bold tracking-widest mb-1 opacity-70">
                  {format(day, 'EEE')}
                </span>
                <span className="text-lg font-extrabold">{format(day, 'dd')}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-6">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2 px-2">
            <div className="w-1.5 h-4 bg-indigo-600 rounded-full" />
            Medications for {format(selectedDate, 'EEEE, MMMM dd')}
          </h3>
          
          <div className="space-y-4">
            {medicines.length > 0 ? (
              medicines.map(med => (
                <MedicineCard 
                  key={med.id} 
                  medicine={med} 
                  onStatusChange={onStatusChange} 
                />
              ))
            ) : (
              <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                <p className="text-slate-400 font-medium">No medications scheduled for this day</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
