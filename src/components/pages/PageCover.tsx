import { Play, Volume2 } from 'lucide-react';
import { GENERATED_IMAGES } from '../../data/hobbiesData';
import { speakEnglish } from '../../utils/audio';
import { ResilientImage } from '../ResilientImage';

interface PageCoverProps {
  onStart: () => void;
}

export function PageCover({ onStart }: PageCoverProps) {
  return (
    <section className="mx-auto max-w-6xl py-4 md:py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200 rounded-3xl p-6 md:p-10 shadow-sm">
        {/* Left Content Column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-600">
              <span>Bahasa Inggris</span>
              <span aria-hidden="true">·</span>
              <span>Kelas V SD</span>
              <span aria-hidden="true">·</span>
              <span>Materi: Hobbies</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]">
              LET&apos;S TALK ABOUT HOBBIES!
            </h1>

            <p className="text-xl font-semibold text-sky-700">
              English Learning for Grade 5
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Ayo belajar kosakata hobi, percakapan seru, latihan interaktif, dan kuis bahasa Inggris bersama teman-teman!
            </p>
          </div>

          {/* Teacher Guide Callout */}
          <div className="flex items-center gap-4 bg-sky-50 border border-sky-200 rounded-2xl p-4">
            <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-sky-200 bg-white">
              <ResilientImage
                src={GENERATED_IMAGES.teacher}
                alt="Friendly English teacher waving hello"
                className="w-full h-full object-cover"
                fallbackTitle="Miss Ani"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900">
                &ldquo;Hello! I am Miss Ani. Ready to explore hobbies today?&rdquo;
              </p>
              <button
                type="button"
                onClick={() =>
                  speakEnglish(
                    "Hello! Welcome to Let's Talk About Hobbies! English learning for grade 5. Click start to begin!"
                  )
                }
                className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900 transition-colors cursor-pointer"
              >
                <Volume2 className="w-4 h-4 shrink-0" />
                <span>Dengarkan Sambutan</span>
              </button>
            </div>
          </div>

          {/* Primary START Button */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-sky-600 hover:bg-sky-700 active:scale-[0.98] text-white font-display text-xl font-bold tracking-wide shadow-sm transition-all cursor-pointer min-h-[52px] whitespace-nowrap"
            >
              <Play className="w-6 h-6 fill-current shrink-0" />
              <span>START</span>
            </button>
            <span className="text-sm text-slate-500 font-medium">
              Usia 10–11 tahun · 9 Halaman Interaktif
            </span>
          </div>
        </div>

        {/* Right Hero Illustration Column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="relative flex-1 rounded-2xl overflow-hidden border border-slate-200 bg-amber-50 min-h-[260px] sm:min-h-[340px]">
            <ResilientImage
              src={GENERATED_IMAGES.cover}
              alt="Children reading, playing football, drawing, singing, and cycling in a sunny park"
              className="w-full h-full object-cover lg:h-full"
              fallbackTitle="Kids enjoying hobbies in the park"
            />
          </div>
          <p className="mt-3 text-sm text-slate-600 text-center font-medium">
            Reading · Playing Football · Drawing · Singing · Cycling
          </p>
        </div>
      </div>
    </section>
  );
}
