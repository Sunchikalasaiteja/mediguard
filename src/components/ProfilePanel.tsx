import React, { useState } from 'react';
import { Phone, User, MapPin, Activity, ShieldCheck, Edit2, Check, X } from 'lucide-react';
import { UserProfile } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ProfilePanelProps {
  user: UserProfile;
  onUpdate: (updatedUser: UserProfile) => void;
}

export const ProfilePanel: React.FC<ProfilePanelProps> = ({ user, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const handleSave = () => {
    onUpdate(editedUser);
    setIsEditing(false);
  };

  return (
    <div className="w-80 h-full bg-white border-l border-slate-200 p-6 flex flex-col gap-6 shadow-xl overflow-y-auto custom-scrollbar">
      <div className="flex flex-col items-center gap-4">
        <div className="relative group">
          <div className="w-32 h-32 rounded-3xl border-4 border-indigo-50 p-1 shadow-md overflow-hidden">
            <img 
              src={user.image} 
              alt={user.name} 
              className="w-full h-full rounded-2xl object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-500 rounded-2xl border-4 border-white flex items-center justify-center shadow-lg">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full border border-slate-200 flex items-center justify-center shadow-sm hover:bg-slate-50 transition-colors"
          >
            {isEditing ? <X className="w-4 h-4 text-slate-400" /> : <Edit2 className="w-4 h-4 text-indigo-600" />}
          </button>
        </div>
        
        <div className="text-center w-full">
          {isEditing ? (
            <input
              type="text"
              value={editedUser.name}
              onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
              className="text-xl font-bold text-slate-900 text-center border-b-2 border-indigo-500 focus:outline-none w-full"
            />
          ) : (
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{user.name}</h2>
          )}
          <p className="text-indigo-600 text-xs font-bold uppercase tracking-widest mt-1">Patient ID: #8829-M</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
              <User className="w-4 h-4" />
            </div>
            <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Personal Details</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold">Age</p>
              {isEditing ? (
                <input
                  type="number"
                  value={editedUser.age}
                  onChange={(e) => setEditedUser({ ...editedUser, age: parseInt(e.target.value) })}
                  className="font-bold text-slate-900 border-b border-indigo-300 focus:outline-none w-full bg-transparent"
                />
              ) : (
                <p className="font-bold text-slate-900">{user.age} Years</p>
              )}
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold">Blood Type</p>
              <p className="font-bold text-rose-600">O+ Positive</p>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-rose-100 text-rose-600">
              <Activity className="w-4 h-4" />
            </div>
            <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Medical Status</span>
          </div>
          {isEditing ? (
            <textarea
              value={editedUser.condition}
              onChange={(e) => setEditedUser({ ...editedUser, condition: e.target.value })}
              className="text-sm font-bold text-slate-900 leading-tight w-full bg-transparent border-b border-indigo-300 focus:outline-none resize-none"
              rows={2}
            />
          ) : (
            <p className="text-sm font-bold text-slate-900 leading-tight">{user.condition}</p>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 text-[10px] uppercase font-bold border border-rose-200">High Risk</span>
            <span className="px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-700 text-[10px] uppercase font-bold border border-indigo-200">Monitoring</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600">
              <MapPin className="w-4 h-4" />
            </div>
            <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Location</span>
          </div>
          {isEditing ? (
            <input
              type="text"
              value={editedUser.location}
              onChange={(e) => setEditedUser({ ...editedUser, location: e.target.value })}
              className="text-sm text-slate-700 font-medium w-full bg-transparent border-b border-indigo-300 focus:outline-none"
            />
          ) : (
            <p className="text-sm text-slate-700 font-medium">{user.location}</p>
          )}
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-amber-100 text-amber-600">
              <Phone className="w-4 h-4" />
            </div>
            <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Emergency Contacts</span>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-2 rounded-xl bg-white border border-slate-100">
              <span className="text-xs text-slate-500 font-medium">Caregiver</span>
              {isEditing ? (
                <input
                  type="text"
                  value={editedUser.caregiverPhone}
                  onChange={(e) => setEditedUser({ ...editedUser, caregiverPhone: e.target.value })}
                  className="text-[10px] font-bold text-indigo-600 border-b border-indigo-300 focus:outline-none bg-transparent text-right"
                />
              ) : (
                <span className="text-xs font-bold text-indigo-600">{user.caregiverPhone}</span>
              )}
            </div>
            <div className="flex justify-between items-center p-2 rounded-xl bg-white border border-slate-100">
              <span className="text-xs text-slate-500 font-medium">Doctor</span>
              {isEditing ? (
                <input
                  type="text"
                  value={editedUser.doctorPhone}
                  onChange={(e) => setEditedUser({ ...editedUser, doctorPhone: e.target.value })}
                  className="text-[10px] font-bold text-indigo-600 border-b border-indigo-300 focus:outline-none bg-transparent text-right"
                />
              ) : (
                <span className="text-xs font-bold text-indigo-600">{user.doctorPhone}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto">
        {isEditing ? (
          <button 
            onClick={handleSave}
            className="w-full py-4 rounded-2xl bg-emerald-600 text-white text-xs uppercase font-bold tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            Save Changes
          </button>
        ) : (
          <button 
            onClick={() => setIsEditing(true)}
            className="w-full py-4 rounded-2xl bg-indigo-600 text-white text-xs uppercase font-bold tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
          >
            <Edit2 className="w-4 h-4" />
            Edit Profile
          </button>
        )}
      </div>
    </div>
  );
};
