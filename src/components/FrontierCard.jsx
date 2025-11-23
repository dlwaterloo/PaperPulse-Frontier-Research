import { BrainCircuit, Sparkles } from 'lucide-react';

export const FrontierCard = ({ topic }) => (
  <div className="flex items-start gap-3 p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-blue-100 transition-colors hover:border-blue-300">
    <div className="mt-1 p-1.5 bg-blue-100 rounded-lg text-blue-700 flex-shrink-0">
      <BrainCircuit className="w-4 h-4" />
    </div>
    <div>
      <h4 className="font-semibold text-slate-900 text-sm mb-1 leading-snug">{topic}</h4>
      <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
        <Sparkles className="w-3 h-3 text-amber-400" /> AI Proposal
      </p>
    </div>
  </div>
);

