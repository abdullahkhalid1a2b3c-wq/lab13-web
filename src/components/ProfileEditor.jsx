import { useState } from 'react';
import { User, Calendar, Code2 } from 'lucide-react';

export default function ProfileEditor() {
  const [profile, setProfile] = useState({
    name: "Muhammad Abdullah Khalid",
    age: 20,
    roleTitle: "Software Engineering Student (BESE-15B)"
  });

  const handleChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 card-shadow transition-smooth">
      <div className="flex items-start gap-4 mb-5 pb-5 border-b border-slate-100">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-50 to-indigo-100 border border-indigo-200/60 flex items-center justify-center relative shrink-0">
          <User className="w-7 h-7 text-indigo-600" />
          <span
            className="absolute -top-1.5 -right-1.5 bg-indigo-600 text-white text-[11px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white shadow-sm font-mono"
            title={`Age: ${profile.age}`}
          >
            {profile.age}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md mb-1.5">
            Section 1: State with Objects
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug break-words">
            {profile.name || "Guest User"}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 leading-snug mt-0.5 break-words">
            {profile.roleTitle || "No role specified"}
          </p>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Name
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={profile.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 placeholder-slate-400 transition-smooth"
              placeholder="Enter your name"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Age
          </label>
          <div className="relative">
            <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="number"
              value={profile.age}
              onChange={(e) => handleChange('age', parseInt(e.target.value) || 0)}
              min="0"
              max="120"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 placeholder-slate-400 transition-smooth font-mono"
              placeholder="Enter your age"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Role / Title
          </label>
          <div className="relative">
            <Code2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={profile.roleTitle}
              onChange={(e) => handleChange('roleTitle', e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 placeholder-slate-400 transition-smooth"
              placeholder="Enter your role/title"
            />
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Live State Inspector
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </span>
        </div>
        <div className="bg-slate-900 rounded-xl p-4 font-mono text-xs text-indigo-100 overflow-x-auto border border-slate-800 shadow-inner">
          <pre className="leading-relaxed">{JSON.stringify(profile, null, 2)}</pre>
        </div>
        <p className="text-xs text-slate-500 mt-2.5 text-center leading-relaxed">
          Immutable updates via <code className="font-mono text-indigo-600 bg-indigo-50 px-1 py-0.5 rounded">{`{ ...prev, [field]: value }`}</code>
        </p>
      </div>
    </div>
  );
}