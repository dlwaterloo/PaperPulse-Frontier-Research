import { Search } from 'lucide-react';

export const SearchHero = ({ onSearch, isCompact, query, setQuery, isSearching }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  if (isCompact) {
    return (
      <div className="bg-slate-50 border-b border-slate-200 sticky top-[73px] z-30 px-6 py-4">
        <form onSubmit={handleSubmit} className="max-w-7xl mx-auto flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none shadow-sm text-slate-900"
              placeholder="Enter a research topic..."
            />
          </div>
          <button 
            disabled={isSearching}
            className="bg-blue-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-800 transition-colors shadow-sm whitespace-nowrap disabled:opacity-70 flex items-center gap-2"
          >
            {isSearching && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>}
            {isSearching ? 'Analyzing...' : 'Analyze Topic'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 bg-slate-50">
      <div className="w-full max-w-3xl text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-slate-900 tracking-tight">
            Discover the future of <span className="text-blue-700">knowledge</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Real-time access to global research papers. Identify factual citation metrics, verify top researchers, and generate novel research frontiers using AI.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto w-full">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-200"></div>
            <div className="relative flex items-center bg-white rounded-xl shadow-xl">
              <Search className="ml-4 w-6 h-6 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full p-5 rounded-xl outline-none text-lg text-slate-800 placeholder:text-slate-400"
                placeholder="Search topics (e.g. 'CRISPR', 'Quantum Computing')..."
                autoFocus
              />
              <button 
                type="submit"
                disabled={isSearching}
                className="mr-2 bg-slate-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition-all disabled:opacity-70 min-w-[100px]"
              >
                {isSearching ? 'Scanning...' : 'Explore'}
              </button>
            </div>
          </div>
        </form>

        <div className="flex flex-wrap justify-center gap-3 text-sm text-slate-500">
          <span>Trending:</span>
          {['Deep Learning', 'Climate Policy', 'CRISPR'].map((tag) => (
            <button 
              key={tag}
              onClick={() => {
                setQuery(tag);
                onSearch(tag);
              }}
              className="px-3 py-1 bg-white border border-slate-200 rounded-full hover:border-blue-400 hover:text-blue-700 transition-colors shadow-sm"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

