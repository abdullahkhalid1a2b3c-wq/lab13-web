import { RoleProvider } from './context/RoleContext';
import ProfileEditor from './components/ProfileEditor';
import RoleSwitcher from './components/RoleSwitcher';
import BookList from './components/BookList';
import WrapUpSection from './components/WrapUpSection';
import { BookOpen, GraduationCap } from 'lucide-react';

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_3px_0_rgba(15,23,42,0.03)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 py-3.5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-700 shadow-sm shadow-indigo-500/20 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">BiblioAdmin</h1>
              <p className="text-xs font-medium text-slate-500">CS-344 Lab 13 — Book Dashboard App</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-100/80 rounded-lg border border-slate-200/80">
              <GraduationCap className="w-4 h-4 text-indigo-600 shrink-0" />
              <span className="text-xs text-slate-700 font-mono font-medium">
                Muhammad Abdullah Khalid | 509741 | BESE-15B
              </span>
            </div>
            <RoleSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
}

function Dashboard() {
  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <ProfileEditor />
        </aside>

        <section className="lg:col-span-8 space-y-6">
          <BookList />
          <WrapUpSection />
        </section>
      </div>
    </main>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/60 backdrop-blur-sm mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-500">
          <p className="font-medium text-slate-600">CS-344: Web Engineering — Lab 13: Book Dashboard App</p>
          <div className="flex items-center gap-4">
            <span>Instructor: Ms. Ayesha Asif</span>
            <span className="text-slate-300">•</span>
            <span className="font-mono text-xs">10.12.26</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <RoleProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 flex flex-col">
        <Header />
        <Dashboard />
        <Footer />
      </div>
    </RoleProvider>
  );
}

export default App;