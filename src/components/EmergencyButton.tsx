import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, PhoneCall, X, ShieldAlert } from 'lucide-react';

interface EmergencyButtonProps {
  onTrigger: () => void;
}

export const EmergencyButton: React.FC<EmergencyButtonProps> = ({ onTrigger }) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const [isTriggered, setIsTriggered] = useState(false);

  const handleTrigger = () => {
    setIsTriggered(true);
    onTrigger();
    setTimeout(() => {
      setIsTriggered(false);
      setIsConfirming(false);
    }, 5000);
  };

  return (
    <>
      <div className="relative">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsConfirming(true)}
          className="w-full py-6 rounded-3xl bg-rose-600 text-white font-bold text-xl tracking-wider uppercase shadow-xl shadow-rose-200 emergency-pulse flex items-center justify-center gap-4 border-4 border-rose-500"
        >
          <ShieldAlert className="w-8 h-8" />
          EMERGENCY SOS
        </motion.button>
      </div>

      <AnimatePresence>
        {isConfirming && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-md bg-white p-8 rounded-[2.5rem] border border-slate-200 text-center shadow-2xl"
            >
              {!isTriggered ? (
                <>
                  <div className="w-24 h-24 bg-rose-100 rounded-3xl flex items-center justify-center mx-auto mb-6 border-2 border-rose-200">
                    <AlertCircle className="w-12 h-12 text-rose-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-2">Emergency Alert</h2>
                  <p className="text-slate-500 mb-8 leading-relaxed">
                    This action will immediately contact <span className="text-slate-900 font-bold">108 Emergency Services</span> and notify your <span className="text-slate-900 font-bold">Caregiver</span>.
                  </p>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setIsConfirming(false)}
                      className="flex-1 py-4 rounded-2xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-all uppercase tracking-widest text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleTrigger}
                      className="flex-1 py-4 rounded-2xl bg-rose-600 text-white font-bold shadow-lg shadow-rose-200 hover:bg-rose-700 transition-all uppercase tracking-widest text-sm"
                    >
                      Confirm SOS
                    </button>
                  </div>
                </>
              ) : (
                <div className="py-8">
                  <div className="w-24 h-24 bg-rose-600 rounded-full flex items-center justify-center mx-auto mb-8 relative">
                    <div className="absolute inset-0 bg-rose-600 rounded-full animate-ping opacity-25" />
                    <PhoneCall className="w-12 h-12 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">CALLING 108...</h2>
                  <p className="text-rose-600 font-bold tracking-widest animate-pulse text-sm uppercase">GSM Module Active</p>
                  <div className="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500 font-medium">Notifying Caregiver via SMS Alert...</p>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
