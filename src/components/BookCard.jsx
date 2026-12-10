import { useState } from 'react';
import { Pencil, Trash2, BookOpen, User, Calendar, Tag, Lock } from 'lucide-react';
import { useRole } from '../context/RoleContext';
import EditForm from './EditForm';

const bookThemes = [
  {
    pill: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
    spine: 'from-indigo-500 to-violet-600 shadow-indigo-500/25',
  },
  {
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
    spine: 'from-emerald-500 to-teal-600 shadow-emerald-500/25',
  },
  {
    pill: 'bg-amber-50 text-amber-700 border-amber-200/70',
    spine: 'from-amber-500 to-orange-600 shadow-amber-500/25',
  },
  {
    pill: 'bg-rose-50 text-rose-700 border-rose-200/70',
    spine: 'from-rose-500 to-pink-600 shadow-rose-500/25',
  },
  {
    pill: 'bg-sky-50 text-sky-700 border-sky-200/70',
    spine: 'from-sky-500 to-blue-600 shadow-sky-500/25',
  },
  {
    pill: 'bg-purple-50 text-purple-700 border-purple-200/70',
    spine: 'from-purple-500 to-fuchsia-600 shadow-purple-500/25',
  },
];

function getInitials(title = '') {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'BK';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export default function BookCard({ book, onEdit, onDelete }) {
  const { role, isAdmin } = useRole();
  const [isEditing, setIsEditing] = useState(false);

  const themeIndex = (book.genre || book.id || book.title)
    .split('')
    .reduce((acc, char) => acc + char.charCodeAt(0), 0) % bookThemes.length;
  const theme = bookThemes[themeIndex];

  const handleSave = (updatedData) => {
    onEdit(book.id, updatedData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  if (isEditing && role === 'admin') {
    return (
      <EditForm
        book={book}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    );
  }

  return (
    <article className="bg-white rounded-2xl border border-slate-200/90 p-5 card-shadow hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300/90 transition-all duration-200 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start gap-4 mb-4">
          <div
            className={`w-12 h-16 rounded-xl bg-gradient-to-br ${theme.spine} shadow-md flex flex-col items-center justify-center shrink-0 text-white relative overflow-hidden`}
            aria-hidden="true"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-black/15" />
            <BookOpen className="w-4 h-4 opacity-90 mb-0.5" />
            <span className="text-[10px] font-bold tracking-wider font-mono opacity-95">
              {getInitials(book.title)}
            </span>
          </div>

          <div className="flex-1 min-w-0">
            <h3
              className="text-base font-bold text-slate-900 leading-snug line-clamp-2"
              title={book.title}
            >
              {book.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 flex items-center gap-1.5 mt-1.5">
              <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate" title={book.author}>{book.author}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          {book.genre && (
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${theme.pill}`}>
              <Tag className="w-3 h-3" />
              {book.genre}
            </span>
          )}
          {book.year && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200/70 text-xs font-medium font-mono">
              <Calendar className="w-3 h-3 text-slate-400" />
              {book.year}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-3.5 border-t border-slate-100">
        <span className="text-[11px] text-slate-400 font-mono">
          #{String(book.id).slice(0, 6)}
        </span>

        {role === 'admin' && isAdmin ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/80 hover:bg-indigo-100 hover:border-indigo-300 transition-smooth cursor-pointer"
              aria-label={`Edit ${book.title}`}
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Edit</span>
            </button>
            <button
              type="button"
              onClick={() => onDelete(book.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200/80 hover:bg-rose-100 hover:border-rose-300 transition-smooth cursor-pointer"
              aria-label={`Delete ${book.title}`}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          </div>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-500 border border-slate-200/70">
            <Lock className="w-3 h-3 text-slate-400" />
            <span>Read-Only</span>
          </span>
        )}
      </div>
    </article>
  );
}