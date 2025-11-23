import { useState, useMemo } from 'react';
import { 
  BookOpen, 
  Users, 
  Filter, 
  Wifi,
  WifiOff,
  BarChart3,
  AlertCircle,
  Award
} from 'lucide-react';
import { Navbar } from './components/Navbar.jsx';
import { SearchHero } from './components/SearchHero.jsx';
import { PaperCard } from './components/PaperCard.jsx';
import { ResearcherCard } from './components/ResearcherCard.jsx';
import { FrontierCard } from './components/FrontierCard.jsx';
import { FilterCheckbox } from './components/FilterCheckbox.jsx';
import { Toast } from './components/Toast.jsx';
import { SERP_API_KEY, CORS_PROXY } from './config.js';
import { extractAuthors, extractYear } from './utils/extractors.js';
import { generateAIInsights } from './utils/aiInsights.js';

/**
 * MAIN APP CONTAINER
 */
export default function App() {
  const [hasSearched, setHasSearched] = useState(false);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [frontiersLoading, setFrontiersLoading] = useState(false);
  
  // Data State
  const [rawPapers, setRawPapers] = useState([]);
  const [researchers, setResearchers] = useState([]);
  const [frontiers, setFrontiers] = useState([]);
  const [useFallback, setUseFallback] = useState(false);
  
  // Filter/Sort State
  const [filters, setFilters] = useState({
    year2023: false,
    journals: true,
  });
  const [sortBy, setSortBy] = useState('relevance');
  const [savedPapers, setSavedPapers] = useState(new Set());
  const [toast, setToast] = useState(null);

  const performSearch = async (searchQuery) => {
    setLoading(true);
    setHasSearched(true);
    setRawPapers([]);
    setResearchers([]);
    setFrontiers([]);
    setUseFallback(false);

    try {
      // 1. Construct the target SerpApi URL
      const targetUrl = `https://serpapi.com/search.json?engine=google_scholar&q=${encodeURIComponent(searchQuery)}&api_key=${SERP_API_KEY}&hl=en&num=20`;
      
      // 2. Wrap with a CORS proxy
      const proxyUrl = `${CORS_PROXY}${encodeURIComponent(targetUrl)}`;
      
      const response = await fetch(proxyUrl);
      
      if (!response.ok) throw new Error("API_ERROR");
      
      const data = await response.json();
      
      if (data.error) throw new Error(data.error);
      if (!data.organic_results && !data.error) throw new Error("NO_RESULTS");

      // 3. Process Papers (Strict Factuality)
      const papers = (data.organic_results || []).map((result, index) => ({
        id: result.result_id || `api-${index}`,
        title: result.title,
        authors: extractAuthors(result.publication_info),
        journal: result.publication_info?.summary?.split('-')[2]?.trim() || "Google Scholar Source",
        type: "Publication",
        year: extractYear(result.publication_info),
        citations: result.inline_links?.cited_by?.total || 0,
        abstract: result.snippet || "No abstract available via API.",
        link: result.link || "#",
      }));

      setRawPapers(papers);
      setLoading(false);

      // 4. Generate Analytic Leaderboard (Sync)
      const authorStats = {};
      papers.forEach(p => {
        p.authors.forEach(auth => {
          if (auth.name && auth.name !== "Unknown Author") {
            if (!authorStats[auth.name]) {
              authorStats[auth.name] = { count: 0, link: auth.link };
            }
            authorStats[auth.name].count += 1;
            if (auth.link && !authorStats[auth.name].link) authorStats[auth.name].link = auth.link;
          }
        });
      });

      const topResearchers = Object.entries(authorStats)
        .sort(([,a], [,b]) => b.count - a.count)
        .slice(0, 5)
        .map(([name, stats]) => ({
          name,
          count: stats.count,
          profileUrl: stats.link || `https://scholar.google.com/scholar?q=author:"${encodeURIComponent(name)}"`
        }));
      setResearchers(topResearchers);

      // 5. Generate AI Frontiers (Async)
      setFrontiersLoading(true);
      generateAIInsights(papers, searchQuery)
        .then(insights => {
          setFrontiers(insights);
          setFrontiersLoading(false);
        })
        .catch(e => {
          console.error(e);
          setFrontiersLoading(false);
        });

    } catch (error) {
      console.error("API Fetch Failed:", error);
      
      // Fallback Logic
      setUseFallback(true);
      const MOCK_DATABASE = [
          {
            id: "demo-1",
            title: "Attention Is All You Need (DEMO DATA)",
            authors: [{name: "A. Vaswani", link: null}, {name: "N. Shazeer", link: null}],
            journal: "NeurIPS",
            type: "Conference",
            year: 2017,
            citations: 110500,
            abstract: "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks...",
            link: "https://arxiv.org/abs/1706.03762",
          }
      ];
      setRawPapers(MOCK_DATABASE);
      setResearchers([]);
      setFrontiers(["Analysis unavailable in offline mode"]);
      setLoading(false);
      
      const isNetworkError = error.message === "API_ERROR" || error.name === "TypeError";
      const msg = isNetworkError 
        ? "Network/CORS error. Showing DEMO data." 
        : "No results found. Showing DEMO data.";
        
      setToast({ message: msg, type: "error" });
    }
  };

  const toggleSave = (id) => {
    setSavedPapers(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setToast({ message: "Removed from library", type: "success" });
      } else {
        next.add(id);
        setToast({ message: "Saved to library", type: "success" });
      }
      return next;
    });
    setTimeout(() => setToast(null), 3000);
  };

  // Derived filtered & sorted papers
  const processedPapers = useMemo(() => {
    let result = [...rawPapers];

    if (filters.year2023) {
      result = result.filter(p => p.year !== "N/A" && p.year >= 2023);
    }
    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'citations') return b.citations - a.citations;
      if (sortBy === 'date') {
        if (a.year === "N/A") return 1;
        if (b.year === "N/A") return -1;
        return b.year - a.year;
      }
      return 0; // Relevance
    });

    return result;
  }, [rawPapers, filters, sortBy]);

  const handleReset = () => {
    setHasSearched(false);
    setQuery('');
    setRawPapers([]);
    setUseFallback(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Toast Notification */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Navbar */}
      {hasSearched ? (
        <Navbar onReset={handleReset} savedCount={savedPapers.size} />
      ) : (
        <div className="absolute top-0 w-full p-6 flex justify-between items-center z-10">
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-slate-900" />
            <span className="text-xl font-bold tracking-tight">Scholar<span className="text-blue-400">Sync</span></span>
          </div>
          <button className="text-sm font-medium text-slate-600 hover:text-slate-900">Login</button>
        </div>
      )}

      {/* Main Search Area */}
      <SearchHero 
        onSearch={performSearch} 
        isCompact={hasSearched} 
        query={query}
        setQuery={setQuery}
        isSearching={loading}
      />

      {/* Results Dashboard */}
      {hasSearched && (
        <main className="max-w-7xl mx-auto px-4 py-8">
          
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 space-y-4">
              <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              <p className="text-slate-500 font-medium animate-pulse">Contacting Google Scholar API...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Sidebar: Filters */}
              <div className="hidden lg:block lg:col-span-3 space-y-8 sticky top-32 h-fit">
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-slate-900 flex items-center gap-2">
                      <Filter className="w-4 h-4" /> Filters
                    </h3>
                    <button 
                      onClick={() => setFilters({ year2023: false, journals: true })}
                      className="text-xs text-blue-600 cursor-pointer font-medium hover:underline"
                    >
                      Reset
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Publication Year</h4>
                      <div className="space-y-2">
                        <FilterCheckbox 
                          label="Since 2023" 
                          checked={filters.year2023} 
                          onChange={(e) => setFilters(prev => ({...prev, year2023: e.target.checked}))}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-900 rounded-xl p-6 text-white text-center">
                  <Award className="w-8 h-8 mx-auto mb-3 text-yellow-400" />
                  <h4 className="font-bold mb-2">Premium Access</h4>
                  <p className="text-sm text-blue-200 mb-4">Get access to full-text PDF parsing and deep semantic analysis.</p>
                  <button className="w-full bg-white text-blue-900 py-2 rounded-lg text-sm font-bold hover:bg-blue-50 transition-colors">
                    Upgrade Plan
                  </button>
                </div>
              </div>

              {/* Center: Research Stream */}
              <div className="col-span-1 lg:col-span-6 space-y-6">
                
                {/* Search Header */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      {processedPapers.length} Results
                      {useFallback ? (
                        <span className="text-xs font-normal px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full border border-amber-200 flex items-center gap-1">
                          <WifiOff className="w-3 h-3" /> Offline/Demo Mode
                        </span>
                      ) : (
                         <span className="text-xs font-normal px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full border border-emerald-200 flex items-center gap-1">
                          <Wifi className="w-3 h-3" /> Live API
                        </span>
                      )}
                    </h2>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <span>Sort by:</span>
                      <select 
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-white border border-slate-200 rounded px-2 py-1 font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
                      >
                        <option value="relevance">Relevance</option>
                        <option value="citations">Citations (High to Low)</option>
                        <option value="date">Date (Newest)</option>
                      </select>
                    </div>
                  </div>
                  {useFallback && (
                    <div className="flex items-center gap-2 p-3 bg-amber-50 text-amber-800 text-sm rounded-lg border border-amber-200">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <p>
                        <strong>API Connection Error:</strong> Unable to connect to Google Scholar via proxy. Showing limited demo data.
                      </p>
                    </div>
                  )}
                </div>

                {/* Paper List */}
                <div className="space-y-4 min-h-[400px]">
                  {processedPapers.length === 0 ? (
                     <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
                        <p className="text-slate-500">No papers found matching these filters.</p>
                        <button 
                          onClick={() => setFilters({ year2023: false, journals: true })}
                          className="text-blue-600 font-medium mt-2 hover:underline"
                        >
                          Clear Filters
                        </button>
                     </div>
                  ) : (
                    processedPapers.map((paper, idx) => (
                      <PaperCard 
                        key={paper.id} 
                        paper={paper} 
                        delay={idx * 50} 
                        isSaved={savedPapers.has(paper.id)}
                        onToggleSave={toggleSave}
                      />
                    ))
                  )}
                </div>
              </div>

              {/* Right Sidebar: Intelligence */}
              <div className="col-span-1 lg:col-span-3 space-y-6 sticky top-32 h-fit">
                
                {/* Top Researchers */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-900 flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-600" /> Top Researchers
                    </h3>
                  </div>
                  <div>
                    {researchers.length > 0 ? researchers.map((person, idx) => (
                      <ResearcherCard key={idx} person={person} rank={idx + 1} />
                    )) : (
                      <div className="p-4 text-sm text-slate-400 text-center italic">
                        {useFallback ? "Unavailable in demo mode" : "Analyzing authors..."}
                      </div>
                    )}
                  </div>
                </div>

                {/* Frontier Topics */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-4">
                    <BarChart3 className="w-4 h-4 text-emerald-600" /> AI Research Frontiers
                  </h3>
                  <div className="space-y-3">
                    {frontiersLoading ? (
                       <div className="flex flex-col items-center justify-center py-6 space-y-2">
                         <div className="w-6 h-6 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                         <span className="text-xs text-slate-400 animate-pulse">Analyzing abstracts...</span>
                       </div>
                    ) : frontiers.length > 0 ? (
                      frontiers.map((topic, idx) => (
                        <FrontierCard key={idx} topic={topic} />
                      ))
                    ) : (
                      <div className="text-xs text-slate-400 italic">Analysis requires live data</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      )}
    </div>
  );
}

