import { useState, useMemo, useCallback, useEffect } from 'react';
import { Plus, Search, X, BookOpen, Users, Filter, CheckCircle2, Eye } from 'lucide-react';
import { useRole } from '../context/RoleContext';
import BookCard from './BookCard';

const initialBooks = [
  {
    id: '1',
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    genre: 'Software Engineering',
    year: 2008
  },
  {
    id: '2',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    genre: 'Distributed Systems',
    year: 2017
  },
  {
    id: '3',
    title: 'Structure and Interpretation of Computer Programs',
    author: 'Harold Abelson & Gerald Jay Sussman',
    genre: 'Computer Science',
    year: 1996
  },
  {
    id: '4',
    title: 'The Pragmatic Programmer: Your Journey to Mastery',
    author: 'David Thomas & Andrew Hunt',
    genre: 'Software Engineering',
    year: 2019
  },
  {
    id: '5',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest & Clifford Stein',
    genre: 'Algorithms',
    year: 2009
  }
];

export default function BookList() {
  const { isAdmin } = useRole();
  const [books, setBooks] = useState(initialBooks);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    genre: '',
    year: ''
  });
  const [addFormErrors, setAddFormErrors] = useState({});
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 3500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const filteredBooks = useMemo(() => {
    if (!searchQuery.trim()) return books;
    const query = searchQuery.toLowerCase().trim();
    return books.filter(book =>
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query)
    );
  }, [books, searchQuery]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleNewBookChange = (field, value) => {
    setNewBook(prev => ({ ...prev, [field]: value }));
    if (addFormErrors[field]) {
      setAddFormErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateAddForm = () => {
    const errors = {};
    if (!newBook.title.trim()) errors.title = 'Title is required';
    if (!newBook.author.trim()) errors.author = 'Author is required';
    setAddFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddBook = (e) => {
    e.preventDefault();
    if (validateAddForm()) {
      const book = {
        id: crypto.randomUUID(),
        title: newBook.title.trim(),
        author: newBook.author.trim(),
        genre: newBook.genre.trim(),
        year: newBook.year.trim()
      };
      setBooks(prev => [...prev, book]);
      setNewBook({ title: '', author: '', genre: '', year: '' });
      setAddFormErrors({});
      setShowAddForm(false);
      setToastMessage(`Added "${book.title}" to the library.`);
    }
  };

  const handleEditBook = useCallback((id, updatedData) => {
    setBooks(prev => prev.map(book =>
      book.id === id ? { ...book, ...updatedData } : book
    ));
    setToastMessage(`Updated "${updatedData.title}".`);
  }, []);

  const handleDeleteBook = useCallback((id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      setBooks(prev => prev.filter(book => book.id !== id));
      setToastMessage('Book removed from the library.');
    }
  }, []);

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 card-shadow">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Book Dashboard</h2>
            <p className="text-xs text-slate-500 font-medium">Sections 2 & Final Project: Arrays of Objects</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <div className="relative flex-1 md:w-64 lg:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search title or author..."
              className="w-full pl-9 pr-9 py-2 text-sm bg-slate-50/80 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 placeholder-slate-400 transition-smooth"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 transition-smooth cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={() => setShowAddForm(prev => !prev)}
              className="shrink-0 whitespace-nowrap px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 shadow-sm shadow-indigo-500/20 transition-smooth flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Book</span>
            </button>
          )}
        </div>
      </div>

      {toastMessage && (
        <div
          role="status"
          className="mb-5 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-sm font-medium flex items-center justify-between gap-3 animate-slide-down"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage('')}
            className="p-1 text-emerald-600 hover:text-emerald-800 rounded-lg hover:bg-emerald-100/70 transition-smooth cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-200/60">
          <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium mb-1">
            <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
            <span>Total Books</span>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900 font-mono">{books.length}</div>
        </div>
        <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-200/60">
          <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium mb-1">
            <Users className="w-3.5 h-3.5 text-emerald-500" />
            <span>Active Role</span>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900 capitalize">{isAdmin ? 'Admin' : 'User'}</div>
        </div>
        <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-200/60">
          <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium mb-1">
            <Filter className="w-3.5 h-3.5 text-amber-500" />
            <span>Showing</span>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900 font-mono">{filteredBooks.length}</div>
        </div>
      </div>

      {isAdmin && showAddForm && (
        <form
          onSubmit={handleAddBook}
          className="mb-6 p-5 bg-indigo-50/50 rounded-2xl border border-indigo-200/80 ring-2 ring-indigo-500/10 shadow-sm animate-slide-down"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm sm:text-base font-bold text-indigo-950 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                <Plus className="w-4 h-4" />
              </span>
              Add New Book
            </h3>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-white/80 transition-smooth cursor-pointer"
              aria-label="Close add book form"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Title *
              </label>
              <input
                type="text"
                value={newBook.title}
                onChange={(e) => handleNewBookChange('title', e.target.value)}
                className={`w-full px-3.5 py-2 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 transition-smooth ${
                  addFormErrors.title ? 'border-rose-500' : 'border-slate-200'
                }`}
                placeholder="Book title"
                autoFocus
              />
              {addFormErrors.title && <p className="mt-1 text-xs text-rose-600 font-medium">{addFormErrors.title}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Author *
              </label>
              <input
                type="text"
                value={newBook.author}
                onChange={(e) => handleNewBookChange('author', e.target.value)}
                className={`w-full px-3.5 py-2 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 transition-smooth ${
                  addFormErrors.author ? 'border-rose-500' : 'border-slate-200'
                }`}
                placeholder="Author name"
              />
              {addFormErrors.author && <p className="mt-1 text-xs text-rose-600 font-medium">{addFormErrors.author}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Genre
              </label>
              <input
                type="text"
                value={newBook.genre}
                onChange={(e) => handleNewBookChange('genre', e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 transition-smooth"
                placeholder="e.g., Software Engineering"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Year
              </label>
              <input
                type="number"
                value={newBook.year}
                onChange={(e) => handleNewBookChange('year', e.target.value)}
                min="1000"
                max={new Date().getFullYear()}
                className="w-full px-3.5 py-2 text-sm font-mono bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 transition-smooth"
                placeholder="e.g., 2024"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-smooth cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 shadow-sm shadow-indigo-500/20 transition-smooth flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Save Book
            </button>
          </div>
        </form>
      )}

      {!isAdmin && (
        <div className="mb-6 p-4 bg-blue-50/80 rounded-xl border border-blue-200/70 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
            <Eye className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-blue-950">User Read-Only View</h3>
            <p className="text-xs text-blue-700 mt-0.5">
              Editing and deletion controls are hidden. Switch to <span className="font-semibold">Admin Mode</span> in the header to manage books.
            </p>
          </div>
        </div>
      )}

      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {filteredBooks.map(book => (
            <BookCard
              key={book.id}
              book={book}
              onEdit={handleEditBook}
              onDelete={handleDeleteBook}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-slate-50/60 rounded-2xl border border-dashed border-slate-200">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-slate-900 mb-1">No books found</h3>
          <p className="text-sm text-slate-500">
            {searchQuery ? 'Try adjusting your search query.' : 'No books in the library yet.'}
          </p>
        </div>
      )}
    </div>
  );
}