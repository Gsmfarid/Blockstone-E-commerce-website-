
import React, { useState, useEffect } from 'react';
import { X, Shield } from 'lucide-react';

const CookieConsent: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie_consent', 'true');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-24 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-[110] bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-2xl border border-zinc-100 dark:border-zinc-800 animate-in slide-in-from-bottom-8 duration-500">
      <div className="flex items-start gap-4 mb-4">
        <div className="p-2 bg-zinc-50 dark:bg-zinc-800 rounded-xl">
          <Shield size={20} className="text-zinc-900 dark:text-zinc-100" />
        </div>
        <div className="flex-1">
          <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Privacy Boutique</h4>
          <p className="text-[10px] text-zinc-500 leading-relaxed">
            We use refined cookies to curate your personal style experience. By browsing Black Stone, you consent to our digital craftsmanship.
          </p>
        </div>
        <button onClick={() => setVisible(false)} className="text-zinc-300 hover:text-zinc-900"><X size={16} /></button>
      </div>
      <div className="flex gap-3">
        <button onClick={handleAccept} className="flex-1 bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:opacity-90 transition-opacity">Accept All</button>
        <button onClick={() => setVisible(false)} className="flex-1 border border-zinc-100 dark:border-zinc-800 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">Curate</button>
      </div>
    </div>
  );
};

export default CookieConsent;
