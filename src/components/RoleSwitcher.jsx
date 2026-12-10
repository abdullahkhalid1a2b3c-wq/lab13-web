import { Shield, Eye } from 'lucide-react';
import { useRole } from '../context/RoleContext';

export default function RoleSwitcher() {
  const { role, toggleRole, isAdmin } = useRole();

  return (
    <div
      className="inline-flex items-center p-1 rounded-full bg-slate-100 border border-slate-200/90 shadow-inner"
      role="group"
      aria-label="Role switcher"
      data-role={role}
    >
      <button
        type="button"
        onClick={() => { if (!isAdmin) toggleRole(); }}
        aria-pressed={isAdmin}
        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
          isAdmin
            ? 'bg-white text-indigo-700 shadow-sm ring-1 ring-slate-200/80'
            : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        <Shield className={`w-3.5 h-3.5 ${isAdmin ? 'text-emerald-600' : 'text-slate-400'}`} />
        <span>Admin Mode</span>
        {isAdmin && (
          <span className="ml-0.5 w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={() => { if (isAdmin) toggleRole(); }}
        aria-pressed={!isAdmin}
        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
          !isAdmin
            ? 'bg-white text-blue-700 shadow-sm ring-1 ring-slate-200/80'
            : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        <Eye className={`w-3.5 h-3.5 ${!isAdmin ? 'text-blue-600' : 'text-slate-400'}`} />
        <span>User View</span>
        {!isAdmin && (
          <span className="ml-0.5 w-1.5 h-1.5 rounded-full bg-blue-500" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}