import { Home, RotateCcw, Volume2 } from 'lucide-react';
import { GENERATED_IMAGES } from '../../data/hobbiesData';
import { speakEnglish } from '../../utils/audio';
import { ResilientImage } from '../ResilientImage';

interface PageClosingProps {
  quizScore: number | null;
  onRestart: () => void;
  onHome: () => void;
}

export function PageClosing({ quizScore, onRestart, onHome }: PageClosingProps) {
  return (
    <section className="mx-auto max-w-5xl py-4 md:py-6">
      <div className="relative overflow-hidden bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
        {/* Subtle celebratory confetti dots */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 overflow-hidden opacity-75" aria-hidden="true">
          <span className="absolute left-[10%] top-2 w-3 h-3 rounded-sm bg-amber-400 animate-confetti-drift" />
          <span className="absolute left-[26%] top-4 w-2.5 h-2.5 rounded-full bg-sky-400 animate-confetti-drift" style={{ animationDelay: '0.5s' }} />
          <span className="absolute left-[50%] top-1 w-3 h-3 rounded-sm bg-rose-400 animate-confetti-drift" style={{ animationDelay: '0.9s' }} />
          <span className="absolute left-[74%] top-3 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-confetti-drift" style={{ animationDelay: '0.3s' }} />
          <span className="absolute left-[88%] top-2 w-3 h-3 rounded-sm bg-violet-400 animate-confetti-drift" style={{ animationDelay: '1.1s' }} />
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5">
            <div className="aspect-square rounded-3xl overflow-hidden border border-amber-200 bg-amber-50">
              <ResilientImage
                src={GENERATED_IMAGES.celebration}
                alt="Golden star trophy with two joyful students celebrating"
                className="w-full h-full object-cover"
                fallbackTitle="Congratulations!"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-5 text-center md:text-left">
            <p className="text-sm font-semibold text-amber-700">
              Page 9 · Penutup Pembelajaran
            </p>

            <h2 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
              CONGRATULATIONS!
            </h2>

            <p className="font-display text-2xl font-bold text-sky-700">
              You have finished learning about HOBBIES!
            </p>

            <p className="text-xl font-semibold text-emerald-700">
              Keep Learning and Have Fun!
            </p>

            <p className="text-base text-slate-600 leading-relaxed">
              Hebat! Kamu telah mengenal 10 kosakata hobi, berlatih percakapan, menyelesaikan latihan, kuis, berbicara bahasa Inggris, dan melakukan refleksi.
            </p>

            {quizScore !== null && (
              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-amber-50 border border-amber-200">
                <span className="text-sm font-semibold text-amber-900">
                  Your Quiz Score:
                </span>
                <span className="font-display text-2xl font-bold text-amber-700 tabular-nums">
                  {quizScore} / 100
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  speakEnglish(
                    'Congratulations! You have finished learning about hobbies! Keep learning and have fun!'
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-display font-bold transition-colors cursor-pointer min-h-[48px]"
              >
                <Volume2 className="w-5 h-5" />
                <span>Play Applause Message</span>
              </button>

              <button
                type="button"
                onClick={onRestart}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold transition-colors cursor-pointer min-h-[48px]"
              >
                <RotateCcw className="w-5 h-5" />
                <span>RESTART</span>
              </button>

              <button
                type="button"
                onClick={onHome}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-display font-bold transition-colors cursor-pointer min-h-[48px]"
              >
                <Home className="w-5 h-5" />
                <span>HOME</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
