import React from 'react';
import LabDiaryForm from './components/LabDiaryForm';
import LabDiaryList from './components/LabDiaryList';
import './App.css';

// import './styles/labDiary.css';

function App() {

  return (

    <div className="app-shell">
      <header className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                GMRT Lab Operations
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">
                Lab Diary Console
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
                Capture failures, investigations, and solutions with structured reliability context and media evidence.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3">
                <p className="text-xs font-semibold uppercase text-emerald-700">Status</p>
                <p className="text-sm font-semibold text-emerald-900">Ready for intake</p>
              </div>
              <div className="rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3">
                <p className="text-xs font-semibold uppercase text-blue-700">Scope</p>
                <p className="text-sm font-semibold text-blue-900">Lab and component level</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-slate-200/80 bg-white/85 p-6 shadow-sm backdrop-blur md:p-10">
          <LabDiaryForm />
        </section>

        <section className="mt-12 rounded-3xl border border-slate-200/80 bg-white/85 p-6 shadow-sm backdrop-blur md:p-10">
          <LabDiaryList />
        </section>
      </main>
    </div>

  );

}

export default App;