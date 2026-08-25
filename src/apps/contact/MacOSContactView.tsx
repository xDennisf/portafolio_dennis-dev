import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { soundEngine } from '../../hooks/useSoundEffects';
import { Send, Copy, Check } from 'lucide-react';

export const MacOSContactView: React.FC = () => {
  const { language } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const isEs = language === 'es';
  const email = 'dennisaroldo1@gmail.com';

  const handleCopy = () => {
    soundEngine.playClick();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playDing();
    const mailto = `mailto:${email}?subject=${encodeURIComponent(subject || 'Propuesta de Trabajo')}&body=${encodeURIComponent(message)}`;
    window.location.href = mailto;
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#1e1e1e] text-slate-800 dark:text-slate-100 rounded-b-xl overflow-hidden font-sans text-xs select-text">
      {/* Top Mail / Messages Header */}
      <div className="p-3.5 border-b border-black/10 dark:border-white/10 bg-[#f5f5f7] dark:bg-[#282828] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold flex items-center justify-center shadow text-xs">
            DF
          </div>
          <div>
            <h3 className="font-bold text-xs text-black dark:text-white">Dennis Fuentes</h3>
            <p className="text-gray-500 dark:text-gray-400 text-[10px]">{email}</p>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 flex items-center gap-1.5 text-[11px] font-semibold cursor-pointer transition-colors"
        >
          {copied ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
          <span>{copied ? (isEs ? 'Copiado' : 'Copied') : (isEs ? 'Copiar Email' : 'Copy Email')}</span>
        </button>
      </div>

      {/* Form Area with smooth scroll */}
      <form onSubmit={handleSend} className="p-4 flex-1 flex flex-col justify-between space-y-3 overflow-y-auto">
        <div className="space-y-3">
          <div>
            <label className="block text-[11px] font-semibold text-gray-500 dark:text-gray-400 mb-1">
              {isEs ? 'Asunto:' : 'Subject:'}
            </label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={isEs ? 'Ej: Oportunidad laboral / Proyecto Web' : 'e.g. Job Opportunity / Web Project'}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-black/20 border border-black/10 dark:border-white/10 text-xs outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-gray-500 dark:text-gray-400 mb-1">
              {isEs ? 'Mensaje:' : 'Message:'}
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={isEs ? 'Escribe aquí tu mensaje o propuesta...' : 'Type your message or proposal here...'}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-black/20 border border-black/10 dark:border-white/10 text-xs outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>
        </div>

        {/* Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-black/5 dark:border-white/5">
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/xDennisf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-black/10 text-slate-700 dark:text-slate-300 font-semibold text-xs transition-colors flex items-center gap-1.5 no-underline"
            >
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/dennis-fuentes-442065166/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-black/10 text-slate-700 dark:text-slate-300 font-semibold text-xs transition-colors flex items-center gap-1.5 no-underline"
            >
              <span>LinkedIn</span>
            </a>
          </div>

          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center gap-2 cursor-pointer shadow-md transition-all active:scale-95"
          >
            <Send size={13} />
            <span>{isEs ? 'Enviar Correo' : 'Send Email'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default MacOSContactView;
