import { TrendingUp, FileText, ChevronRight, Bookmark, Share2 } from 'lucide-react';

export const PaperCard = ({ paper, delay, isSaved, onToggleSave }) => (
  <div 
    className="group bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-all duration-500 animate-in fade-in slide-in-from-bottom-4 fill-mode-backwards"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="flex justify-between items-start mb-2">
      <div className="flex gap-2 mb-2 flex-wrap items-center">
        {paper.year !== "N/A" && (
            <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wider ${paper.year >= 2024 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                {paper.year}
            </span>
        )}
        <span className="text-xs font-semibold px-2 py-1 rounded bg-slate-100 text-slate-600 uppercase tracking-wider">
            {paper.type || 'Publication'}
        </span>
      </div>
      <div className="flex gap-2">
         <button 
          onClick={() => onToggleSave(paper.id)}
          className={`transition-colors p-1 rounded hover:bg-slate-100 ${isSaved ? 'text-blue-600' : 'text-slate-400 hover:text-blue-600'}`}
          title={isSaved ? "Remove from Library" : "Save to Library"}
         >
           <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
         </button>
         <button className="text-slate-400 hover:text-blue-600 p-1 rounded hover:bg-slate-100"><Share2 className="w-5 h-5" /></button>
      </div>
    </div>
    
    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
      <a href={paper.link} target="_blank" rel="noopener noreferrer">
        {paper.title}
      </a>
    </h3>
    
    <div className="text-sm text-slate-600 mb-4 font-medium flex flex-wrap gap-1">
      {paper.authors.map((auth, i) => (
        <span key={i}>
            {auth.name}{i < paper.authors.length - 1 ? ", " : ""}
        </span>
      ))}
      <span className="text-slate-400 mx-1">•</span>
      <span className="italic">{paper.journal || 'Source Unknown'}</span>
    </div>
    
    <p className="text-slate-600 leading-relaxed mb-4 line-clamp-3">
      {paper.abstract}
    </p>
    
    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
      <div className="flex gap-6 text-sm text-slate-500">
        <span className="flex items-center gap-1.5" title="Total Citations from Google Scholar">
          <TrendingUp className="w-4 h-4 text-emerald-500" />
          <span className="font-semibold text-slate-700">{paper.citations.toLocaleString()}</span> Citations
        </span>
        <span className="flex items-center gap-1.5">
          <FileText className="w-4 h-4 text-slate-400" />
          Full Text
        </span>
      </div>
      <a 
        href={paper.link} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center gap-1 text-sm font-bold text-blue-700 hover:gap-2 transition-all"
      >
        Read Paper <ChevronRight className="w-4 h-4" />
      </a>
    </div>
  </div>
);

