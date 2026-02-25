import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Calendar, 
  BarChart3, 
  FileText, 
  Settings, 
  Bell,
  Clock,
  Plus,
  Activity,
  ShieldAlert,
  AlertCircle,
  CheckCircle2,
  Timer,
  X
} from 'lucide-react';
import { ProfilePanel } from './components/ProfilePanel';
import { MedicineCard } from './components/MedicineCard';
import { EmergencyButton } from './components/EmergencyButton';
import { AIAssistant } from './components/AIAssistant';
import { ScheduleView } from './components/ScheduleView';
import { ReportsView } from './components/ReportsView';
import { AnalyticsView } from './components/AnalyticsView';
import { SettingsView } from './components/SettingsView';
import { AddMedicineModal } from './components/AddMedicineModal';
import { Medicine, UserProfile, Alert } from './types';
import { format, differenceInMinutes, parse } from 'date-fns';

const INITIAL_USER: UserProfile = {
  name: "Manoj",
  age: 60,
  location: "Gandimysamma, Hyderabad",
  condition: "Diabetic Foot Condition",
  image: "https://picsum.photos/seed/manoj/400/400",
  caregiverPhone: "+91 98765 43210",
  doctorPhone: "+91 12345 67890"
};

const INITIAL_MEDICINES: Medicine[] = [
  { id: '1', name: 'Metformin', time: '08:00 AM', dose: '500mg', day: 'Daily', status: 'taken' },
  { id: '2', name: 'Lisinopril', time: '09:00 AM', dose: '10mg', day: 'Daily', status: 'pending' },
  { id: '3', name: 'Aspirin', time: '01:00 PM', dose: '75mg', day: 'Daily', status: 'pending' },
  { id: '4', name: 'Gabapentin', time: '08:00 PM', dose: '300mg', day: 'Daily', status: 'pending' },
];

export default function App() {
  const [time, setTime] = useState(new Date());
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [medicines, setMedicines] = useState<Medicine[]>(INITIAL_MEDICINES);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeMedicineAlert, setActiveMedicineAlert] = useState<Medicine | null>(null);
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const addAlert = useCallback((type: Alert['type'], message: string) => {
    const newAlert: Alert = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      message,
      timestamp: new Date()
    };
    setAlerts(prev => [newAlert, ...prev].slice(0, 5));
  }, []);

  const triggerEmergency = useCallback(() => {
    setIsEmergencyActive(true);
    addAlert('emergency', 'CRITICAL: No response to medicine reminders. Activating GSM Module and calling 108.');
  }, [addAlert]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(now);
      const currentTimeStr = format(now, 'hh:mm a');

      // Check for medicine reminders
      medicines.forEach(med => {
        if (med.status === 'pending') {
          // Check if it's exactly the scheduled time
          if (med.time === currentTimeStr && !activeMedicineAlert) {
            setActiveMedicineAlert(med);
            addAlert('reminder', `Medicine time: Take ${med.name} (${med.dose}) now.`);
          }
        } else if (med.status === 'missed' && med.lastReminderTime) {
          // Check for 2-minute snooze logic
          const diff = differenceInMinutes(now, med.lastReminderTime);
          const reminderCount = med.reminderCount || 0;

          if (diff >= 2 && reminderCount < 2) {
            // Re-trigger reminder
            setActiveMedicineAlert(med);
            setMedicines(prev => prev.map(m => 
              m.id === med.id 
                ? { ...m, lastReminderTime: now, reminderCount: reminderCount + 1 } 
                : m
            ));
            addAlert('reminder', `RE-REMINDER: Please take ${med.name}. This is reminder #${reminderCount + 1}.`);
          } else if (diff >= 2 && reminderCount >= 2 && !isEmergencyActive) {
            // Final failure - trigger emergency
            triggerEmergency();
          }
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [medicines, activeMedicineAlert, addAlert, triggerEmergency, isEmergencyActive]);

  const handleStatusChange = (id: string, status: Medicine['status']) => {
    setMedicines(prev => prev.map(m => 
      m.id === id 
        ? { ...m, status, lastReminderTime: status === 'missed' ? new Date() : undefined, reminderCount: status === 'missed' ? 0 : undefined } 
        : m
    ));
    
    if (activeMedicineAlert?.id === id) {
      setActiveMedicineAlert(null);
    }

    if (status === 'missed') {
      const med = medicines.find(m => m.id === id);
      addAlert('reminder', `Missed dose: ${med?.name} at ${med?.time}. System will re-remind in 2 minutes.`);
    }
  };

  const handleMedicineAlertResponse = (status: 'taken' | 'missed') => {
    if (activeMedicineAlert) {
      handleStatusChange(activeMedicineAlert.id, status);
    }
  };

  const handleAddMedicine = (newMed: Medicine) => {
    setMedicines(prev => [...prev, newMed]);
    addAlert('reminder', `New medicine added: ${newMed.name} scheduled for ${newMed.time}.`);
  };

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'schedule', icon: Calendar, label: 'Schedule' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'reports', icon: FileText, label: 'Reports' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Medicine Alert Popup */}
      <AnimatePresence>
        {activeMedicineAlert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-lg bg-white p-8 rounded-[2.5rem] border-2 border-indigo-100 text-center shadow-2xl relative"
            >
              <div className="absolute top-6 right-6">
                <button 
                  onClick={() => setActiveMedicineAlert(null)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              <div className="w-24 h-24 bg-indigo-100 rounded-3xl flex items-center justify-center mx-auto mb-6 border-2 border-indigo-200">
                <Timer className="w-12 h-12 text-indigo-600 animate-pulse" />
              </div>
              
              <h2 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">Medicine Reminder</h2>
              <p className="text-slate-500 mb-8 leading-relaxed text-lg">
                It's time for your <span className="text-indigo-600 font-bold">{activeMedicineAlert.name}</span> ({activeMedicineAlert.dose}).
                <br />
                <span className="text-sm font-medium">Scheduled Time: {activeMedicineAlert.time}</span>
              </p>

              <div className="flex gap-4">
                <button
                  onClick={() => handleMedicineAlertResponse('missed')}
                  className="flex-1 py-4 rounded-2xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-all uppercase tracking-widest text-sm"
                >
                  I'll take it later
                </button>
                <button
                  onClick={() => handleMedicineAlertResponse('taken')}
                  className="flex-1 py-4 rounded-2xl bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Mark as Taken
                </button>
              </div>
              
              <p className="mt-6 text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                Warning: If missed, system will remind again in 2 minutes.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Emergency Active Overlay */}
      <AnimatePresence>
        {isEmergencyActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-rose-600/90 backdrop-blur-xl p-4"
          >
            <div className="text-center text-white max-w-md">
              <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-8 animate-ping absolute left-1/2 -translate-x-1/2" />
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-8 relative">
                <ShieldAlert className="w-16 h-16 text-rose-600" />
              </div>
              <h2 className="text-4xl font-black mb-4 tracking-tighter">EMERGENCY ACTIVE</h2>
              <p className="text-xl font-medium mb-10 opacity-90">
                No response to medication reminders. GSM module has dialed 108 and notified your caregiver.
              </p>
              <button 
                onClick={() => setIsEmergencyActive(false)}
                className="px-10 py-4 bg-white text-rose-600 font-bold rounded-2xl shadow-2xl hover:bg-rose-50 transition-all uppercase tracking-widest"
              >
                Deactivate SOS
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Left Rail Navigation */}
      <nav className="w-24 flex flex-col items-center py-8 gap-10 border-r border-slate-200 bg-white z-10 shadow-sm">
        <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200">
          <ShieldAlert className="w-7 h-7 text-white" />
        </div>
        
        <div className="flex-1 flex flex-col gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`p-4 rounded-2xl transition-all duration-300 group relative ${
                activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-600 shadow-sm' 
                  : 'text-slate-400 hover:text-indigo-500 hover:bg-indigo-50/50'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="absolute left-full ml-4 px-3 py-1.5 bg-slate-800 text-white rounded-lg text-[10px] uppercase font-bold tracking-widest opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-xl z-50">
                {item.label}
              </span>
            </button>
          ))}
        </div>

        <button className="p-4 text-slate-400 hover:text-rose-500 transition-colors relative">
          <Bell className="w-6 h-6" />
          <span className="absolute top-3 right-3 w-3 h-3 bg-rose-500 border-2 border-white rounded-full" />
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Top Bar */}
        <header className="h-24 flex items-center justify-between px-10 bg-white border-b border-slate-200">
          <div className="flex items-center gap-6">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Medi<span className="text-indigo-600">Guard</span>
              </h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-0.5">Clinical Monitoring System</p>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-emerald-50 border border-emerald-100">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">System Active</span>
            </div>
          </div>

          <div className="flex items-center gap-10">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <Clock className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Local Time</p>
                <p className="text-xl font-bold text-slate-900 tracking-tight">{format(time, 'hh:mm:ss a')}</p>
              </div>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Current Date</p>
              <p className="text-sm font-bold text-slate-700">{format(time, 'EEEE, MMM dd')}</p>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && (
              <div className="grid grid-cols-12 gap-10">
                {/* Left Column: Stats & Schedule */}
                <div className="col-span-8 space-y-10">
                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-6">
                    {[
                      { label: 'Doses Today', value: '1/4', sub: '25% Completed', color: 'indigo', icon: Activity },
                      { label: 'Health Score', value: '92', sub: 'Optimal Range', color: 'emerald', icon: ShieldAlert },
                      { label: 'Active Alerts', value: alerts.length, sub: 'Requires Attention', color: 'rose', icon: Bell },
                    ].map((stat, i) => (
                      <div key={i} className="p-6 rounded-[2rem] bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                          <div className={`p-2.5 rounded-xl bg-${stat.color}-50 text-${stat.color}-600`}>
                            <stat.icon className="w-5 h-5" />
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-400 uppercase font-bold tracking-wider mb-1">{stat.label}</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-extrabold text-slate-900 tracking-tight">{stat.value}</span>
                          <span className={`text-xs font-bold text-${stat.color}-600`}>{stat.sub}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Medicine Schedule */}
                  <section className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600">
                          <Calendar className="w-6 h-6" />
                        </div>
                        <div>
                          <h2 className="text-xl font-bold text-slate-900">Daily Medication</h2>
                          <p className="text-xs text-slate-400 font-medium">Scheduled for today, {format(time, 'MMMM dd')}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => setIsAddModalOpen(true)}
                        className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
                      >
                        <Plus className="w-4 h-4" />
                        Add New
                      </button>
                    </div>
                    
                    <div className="space-y-5">
                      {medicines.map(med => (
                        <MedicineCard 
                          key={med.id} 
                          medicine={med} 
                          onStatusChange={handleStatusChange} 
                        />
                      ))}
                    </div>
                  </section>

                  {/* AI Assistant */}
                  <AIAssistant />
                </div>

                {/* Right Column: Emergency & Alerts */}
                <div className="col-span-4 space-y-10">
                  {/* Emergency SOS Section */}
                  <div className="bg-white rounded-[2.5rem] p-8 border-2 border-rose-100 shadow-xl shadow-rose-50">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 rounded-2xl bg-rose-50 text-rose-600">
                        <ShieldAlert className="w-6 h-6" />
                      </div>
                      <h2 className="text-xl font-bold text-slate-900">Emergency Hub</h2>
                    </div>
                    <EmergencyButton onTrigger={() => addAlert('emergency', 'EMERGENCY SOS: Contacting 108 and Caregiver')} />
                    <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <p className="text-[11px] text-slate-500 text-center font-medium leading-relaxed">
                        One-tap emergency response system. GSM module will initiate calls and SMS alerts immediately.
                      </p>
                    </div>
                  </div>

                  {/* System Alerts Feed */}
                  <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2">
                        <Bell className="w-4 h-4 text-indigo-600" />
                        Notifications
                      </h2>
                    </div>
                    <div className="space-y-4">
                      <AnimatePresence initial={false}>
                        {alerts.length === 0 ? (
                          <div className="text-center py-12">
                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                              <Bell className="w-6 h-6 text-slate-300" />
                            </div>
                            <p className="text-xs text-slate-400 font-medium">No new notifications</p>
                          </div>
                        ) : (
                          alerts.map(alert => (
                            <motion.div
                              key={alert.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              className={`p-4 rounded-2xl border-2 ${
                                alert.type === 'emergency' ? 'bg-rose-50 border-rose-100 text-rose-700' :
                                alert.type === 'reminder' ? 'bg-indigo-50 border-indigo-100 text-indigo-700' :
                                'bg-slate-50 border-slate-100 text-slate-600'
                              }`}
                            >
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-[10px] font-extrabold uppercase tracking-widest">{alert.type}</span>
                                <span className="text-[10px] font-bold opacity-60">{format(alert.timestamp, 'HH:mm')}</span>
                              </div>
                              <p className="text-xs font-bold leading-relaxed">{alert.message}</p>
                            </motion.div>
                          ))
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'schedule' && (
              <ScheduleView medicines={medicines} onStatusChange={handleStatusChange} />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsView />
            )}

            {activeTab === 'reports' && (
              <ReportsView />
            )}

            {activeTab === 'settings' && (
              <SettingsView />
            )}
          </div>
        </div>
      </main>

      {/* Right Side Profile Panel */}
      <ProfilePanel user={user} onUpdate={setUser} />

      {/* Add Medicine Modal */}
      <AddMedicineModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAdd={handleAddMedicine} 
      />
    </div>
  );
}
