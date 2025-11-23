export const FilterCheckbox = ({ label, checked, onChange }) => (
  <label className="flex items-center justify-between text-sm text-slate-700 cursor-pointer group">
    <div className="flex items-center gap-2">
      <input 
        type="checkbox" 
        className="rounded text-blue-600 focus:ring-blue-500 border-slate-300" 
        checked={checked}
        onChange={onChange}
      />
      <span className="group-hover:text-blue-700 transition-colors">{label}</span>
    </div>
  </label>
);

