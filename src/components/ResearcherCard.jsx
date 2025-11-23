import { ExternalLink } from 'lucide-react';

export const ResearcherCard = ({ person, rank }) => (
  <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0 group">
    <div className="flex-shrink-0 relative">
      <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-lg overflow-hidden group-hover:ring-2 ring-blue-600 transition-all">
        {person.name.charAt(0)}
      </div>
      <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-xs flex items-center justify-center rounded-full font-bold shadow-sm">
        {rank}
      </div>
    </div>
    <div className="flex-1 min-w-0">
      <h4 className="font-bold text-slate-900 truncate flex items-center gap-1">
          {person.name}
          <a 
            href={person.profileUrl} 
            target="_blank" 
            rel="noreferrer" 
            className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-blue-600"
            title="View Google Scholar Profile"
          >
            <ExternalLink className="w-3 h-3" />
          </a>
      </h4>
      <p className="text-xs text-slate-500 truncate">
        {person.count} recent matching papers
      </p>
    </div>
    <a 
      href={person.profileUrl} 
      target="_blank" 
      rel="noreferrer"
      className="text-xs font-medium text-blue-600 hover:underline"
    >
      Profile
    </a>
  </div>
);

