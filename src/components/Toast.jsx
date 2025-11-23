import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export const Toast = ({ message, onClose, type = "success" }) => (
  <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 z-50 max-w-sm">
    {type === "success" ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <AlertCircle className="w-5 h-5 text-amber-400" />}
    <span className="text-sm font-medium">{message}</span>
    <button onClick={onClose} className="text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
  </div>
);

