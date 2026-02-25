import React from 'react';
import { Settings as SettingsIcon, Bell, Shield, User, Phone, Globe, Moon } from 'lucide-react';

export const SettingsView = () => {
  const sections = [
    { 
      title: 'Account Settings', 
      icon: User, 
      items: ['Profile Information', 'Medical ID', 'Emergency Contacts'] 
    },
    { 
      title: 'Notifications', 
      icon: Bell, 
      items: ['Medicine Reminders', 'System Alerts', 'Caregiver Notifications'] 
    },
    { 
      title: 'Security & Privacy', 
      icon: Shield, 
      items: ['Data Sharing', 'Device Access', 'Privacy Policy'] 
    },
    { 
      title: 'Device Settings', 
      icon: SettingsIcon, 
      items: ['GSM Module Config', 'Smart Dispenser Sync', 'Network Settings'] 
    },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600">
            <SettingsIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">System Settings</h2>
            <p className="text-xs text-slate-400 font-medium">Configure your MediGuard experience</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((section, i) => (
            <div key={i} className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-white text-indigo-600 shadow-sm">
                  <section.icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">{section.title}</h3>
              </div>
              <div className="space-y-2">
                {section.items.map((item, j) => (
                  <button key={j} className="w-full text-left p-3 rounded-xl hover:bg-white hover:shadow-sm transition-all text-sm font-medium text-slate-600 hover:text-indigo-600 flex justify-between items-center group">
                    {item}
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-indigo-600 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
