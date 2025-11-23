import { BookOpen, Menu } from 'lucide-react';

export const Navbar = ({ onReset, savedCount }) => (
  <nav className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between shadow-md border-b border-slate-800 sticky top-0 z-40">
    <div className="flex items-center gap-2 cursor-pointer" onClick={onReset}>
      <div className="bg-blue-600 p-2 rounded-lg">
        <BookOpen className="w-6 h-6 text-white" />
      </div>
      <span className="text-xl font-bold tracking-tight">Scholar<span className="text-blue-400">Sync</span></span>
    </div>
    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
      <a href="#" className="hover:text-white transition-colors">Journals</a>
      <a href="#" className="hover:text-white transition-colors">Researchers</a>
      <a href="#" className="hover:text-white transition-colors">Institutions</a>
      <button className="flex items-center gap-2 hover:text-white transition-colors relative">
        My Library
        {savedCount > 0 && (
          <span className="bg-blue-600 text-white text-[10px] px-1.5 py-0.5 rounded-full absolute -top-2 -right-3 animate-in zoom-in">
            {savedCount}
          </span>
        )}
      </button>
      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold ring-2 ring-slate-700">
        JS
      </div>
    </div>
    <div className="md:hidden">
      <Menu className="w-6 h-6" />
    </div>
  </nav>
);

