import { useState, useEffect } from 'react';
import { X, Check, BookOpen, User, Calendar, Tag } from 'lucide-react';

export default function EditForm({ book, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    year: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || '',
        author: book.author || '',
        genre: book.genre || '',
        year: book.year || ''
      });
    }
  }, [book]);

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.author.trim()) newErrors.author = 'Author is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSave(formData);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3.5 p-5 bg-white rounded-2xl border border-indigo-400 ring-2 ring-indigo-500/20 shadow-md animate-slide-down"
    >
      <div className="flex items-center justify-between pb-2.5 border-b border-indigo-100">
        <h4 className="text-sm font-bold text-indigo-950 flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-indigo-100 flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-indigo-600" />
          </span>
          Edit Book Details
        </h4>
        <button
          type="button"
          onClick={onCancel}
          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-smooth cursor-pointer"
          aria-label="Cancel editing"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
          Title *
        </label>
        <div className="relative">
          <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            className={`w-full pl-9 pr-3 py-2 text-sm bg-slate-50/70 border rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 transition-smooth ${
              errors.title ? 'border-rose-500' : 'border-slate-200'
            }`}
            placeholder="Book title"
            autoFocus
          />
        </div>
        {errors.title && (
          <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
            <X className="w-3 h-3" />{errors.title}
          </p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
          Author *
        </label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={formData.author}
            onChange={(e) => handleChange('author', e.target.value)}
            className={`w-full pl-9 pr-3 py-2 text-sm bg-slate-50/70 border rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 transition-smooth ${
              errors.author ? 'border-rose-500' : 'border-slate-200'
            }`}
            placeholder="Author name"
          />
        </div>
        {errors.author && (
          <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
            <X className="w-3 h-3" />{errors.author}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            Genre
          </label>
          <div className="relative">
            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={formData.genre}
              onChange={(e) => handleChange('genre', e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 transition-smooth"
              placeholder="Genre"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            Year
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="number"
              value={formData.year}
              onChange={(e) => handleChange('year', e.target.value)}
              min="1000"
              max={new Date().getFullYear()}
              className="w-full pl-9 pr-3 py-2 text-sm font-mono bg-slate-50/70 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 transition-smooth"
              placeholder="Year"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-2.5 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-2 px-3 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 transition-smooth cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 text-white text-xs sm:text-sm font-semibold hover:bg-indigo-700 shadow-sm shadow-indigo-500/20 transition-smooth flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Check className="w-4 h-4" />
          Save Changes
        </button>
      </div>
    </form>
  );
}