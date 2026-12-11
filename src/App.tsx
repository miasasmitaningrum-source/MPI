import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Home,
  LogOut,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PageClosing } from './components/pages/PageClosing';
import { PageCover } from './components/pages/PageCover';
import { PageExpressions } from './components/pages/PageExpressions';
import { PageObjectives } from './components/pages/PageObjectives';
import { PagePractice } from './components/pages/PagePractice';
import { PageQuiz } from './components/pages/PageQuiz';
import { PageReflection } from './components/pages/PageReflection';
import { PageSpeak } from './components/pages/PageSpeak';
import { PageVocabulary } from './components/pages/PageVocabulary';
import { isSoundEnabled, setSoundEnabled } from './utils/audio';

interface PageMeta {
  pageNumber: number;
  shortTitle: string;
}

const PAGES: PageMeta[] = [
  { pageNumber: 1, shortTitle: 'Cover' },
  { pageNumber: 2, shortTitle: 'Objectives' },
  { pageNumber: 3, shortTitle: 'Vocabulary' },
  { pageNumber: 4, shortTitle: 'Expressions' },
  { pageNumber: 5, shortTitle: 'Practice' },
  { pageNumber: 6, shortTitle: 'Quiz' },
  { pageNumber: 7, shortTitle: 'Speak' },
  { pageNumber: 8, shortTitle: 'Reflection' },
  { pageNumber: 9, shortTitle: 'Closing' },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [showExitConfirm, setShowExitConfirm] = useState<boolean>(false);
  const [hasExited, setHasExited] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, hasExited]);

  const goToPage = (page: number) => {
    if (page < 1 || page > PAGES.length) return;
    setHasExited(false);
    setCurrentPage(page);
  };

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  const handleRestartAll = () => {
    setQuizScore(null);
    setHasExited(false);
    setShowExitConfirm(false);
    setCurrentPage(1);
  };

  if (hasExited) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-sm space-y-5">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
            See You Next Time!
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Terima kasih sudah belajar bahasa Inggris tentang <strong>HOBBIES</strong> hari ini. Sampai jumpa di pelajaran berikutnya!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => goToPage(1)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold transition-colors cursor-pointer min-h-[48px]"
            >
              <Home className="w-5 h-5" />
              <span>HOME</span>
            </button>
            <button
              type="button"
              onClick={handleRestartAll}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-display font-bold transition-colors cursor-pointer min-h-[48px]"
            >
              <RotateCcw className="w-5 h-5" />
              <span>RESTART</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB] text-[#1E293B]">
      {/* Top Bar (Clean 3-zone header) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Title */}
          <button
            type="button"
            onClick={() => goToPage(1)}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            LET&apos;S TALK ABOUT HOBBIES!
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Lesson sections"
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600"
          >
            {[
              { page: 2, label: 'Objectives' },
              { page: 3, label: 'Vocabulary' },
              { page: 4, label: 'Expressions' },
              { page: 5, label: 'Practice' },
              { page: 6, label: 'Quiz' },
            ].map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => goToPage(item.page)}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 ${
                  currentPage === item.page
                    ? 'text-sky-700 border-b-2 border-sky-600'
                    : 'hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setShowExitConfirm(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>EXIT</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 px-4 sm:px-6 pb-28 pt-2">
        {currentPage === 1 && <PageCover onStart={() => goToPage(2)} />}
        {currentPage === 2 && <PageObjectives />}
        {currentPage === 3 && <PageVocabulary />}
        {currentPage === 4 && <PageExpressions />}
        {currentPage === 5 && <PagePractice />}
        {currentPage === 6 && (
          <PageQuiz savedScore={quizScore} onScoreUpdate={setQuizScore} />
        )}
        {currentPage === 7 && <PageSpeak />}
        {currentPage === 8 && <PageReflection />}
        {currentPage === 9 && (
          <PageClosing
            quizScore={quizScore}
            onRestart={handleRestartAll}
            onHome={() => goToPage(1)}
          />
        )}
      </main>

      {/* Bottom Interactive Navigation Dock (Compact & Responsive) */}
      <footer className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-sm border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left Controls: HOME & BACK */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => goToPage(1)}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold transition-colors cursor-pointer min-h-[42px] whitespace-nowrap"
              aria-label="Home"
            >
              <Home className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">HOME</span>
            </button>

            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => goToPage(currentPage - 1)}
              className="inline-flex items-center gap-1 px-3 sm:px-4 py-2 rounded-xl bg-white hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none text-slate-800 border border-slate-300 text-xs sm:text-sm font-bold transition-colors cursor-pointer min-h-[42px] whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span>BACK</span>
            </button>
          </div>

          {/* Center Progress & Quick Page Selector */}
          <div className="flex items-center gap-2 min-w-0">
            <label htmlFor="page-jump" className="sr-only">
              Select page
            </label>
            <select
              id="page-jump"
              value={currentPage}
              onChange={(e) => goToPage(Number(e.target.value))}
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 cursor-pointer focus:outline-none focus:border-sky-500 min-h-[42px] max-w-[160px] sm:max-w-none truncate"
            >
              {PAGES.map((p) => (
                <option key={p.pageNumber} value={p.pageNumber}>
                  {p.pageNumber}. {p.shortTitle}
                </option>
              ))}
            </select>
            <span className="hidden md:inline text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap">
              Page {currentPage} / {PAGES.length}
            </span>
          </div>

          {/* Right Controls: Sound Toggle & NEXT */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleSound}
              className="inline-flex items-center justify-center w-10 h-[42px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer shrink-0"
              aria-label={soundOn ? 'Mute audio' : 'Unmute audio'}
              title={soundOn ? 'Audio On' : 'Audio Muted'}
            >
              {soundOn ? (
                <Volume2 className="w-4 h-4 text-sky-700" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
            </button>

            <button
              type="button"
              disabled={currentPage === PAGES.length}
              onClick={() => goToPage(currentPage + 1)}
              className="inline-flex items-center gap-1 px-4 sm:px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-40 disabled:pointer-events-none text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer min-h-[42px] whitespace-nowrap"
            >
              <span>NEXT</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </footer>

      {/* Polite EXIT Confirmation Modal */}
      {showExitConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-dialog-title"
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl space-y-5 text-center">
            <h2 id="exit-dialog-title" className="font-display text-2xl font-bold text-slate-900">
              Exit Lesson?
            </h2>
            <p className="text-base text-slate-600">
              Apakah kamu yakin ingin keluar dari media pembelajaran <strong>LET&apos;S TALK ABOUT HOBBIES!</strong>?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-display font-bold cursor-pointer min-h-[44px]"
              >
                Keep Learning
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowExitConfirm(false);
                  setHasExited(true);
                }}
                className="px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-display font-bold cursor-pointer min-h-[44px]"
              >
                Yes, Exit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
