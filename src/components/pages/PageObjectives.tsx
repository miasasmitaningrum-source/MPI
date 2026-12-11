import { CheckCircle2, Volume2 } from 'lucide-react';
import { GENERATED_IMAGES, LEARNING_OBJECTIVES } from '../../data/hobbiesData';
import { speakEnglish } from '../../utils/audio';
import { ResilientImage } from '../ResilientImage';

export function PageObjectives() {
  const handleListenAll = () => {
    const fullText =
      'Learning Objectives. After learning this lesson, students are able to: ' +
      LEARNING_OBJECTIVES.map((o, idx) => `${idx + 1}. ${o.english}`).join(' ');
    speakEnglish(fullText);
  };

  return (
    <section className="mx-auto max-w-6xl py-4 md:py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200 rounded-3xl p-6 md:p-10 shadow-sm">
        {/* Left Visual Column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5">
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-sky-50 flex-1 min-h-[240px]">
            <ResilientImage
              src={GENERATED_IMAGES.objectives}
              alt="Teacher and fifth-grade students exploring a colorful hobby book together"
              className="w-full h-full object-cover"
              fallbackTitle="Learning Objectives"
            />
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-display font-semibold text-slate-900 text-base">
                Let&apos;s Listen Together!
              </p>
              <p className="text-sm text-slate-600">
                Dengarkan tujuan belajar hari ini dalam bahasa Inggris.
              </p>
            </div>
            <button
              type="button"
              onClick={handleListenAll}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition-colors cursor-pointer shrink-0 min-h-[44px]"
            >
              <Volume2 className="w-4 h-4 shrink-0" />
              <span>Listen</span>
            </button>
          </div>
        </div>

        {/* Right Objectives List Column */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div>
            <p className="text-sm font-semibold text-sky-700 mb-1">
              Page 2 · Tujuan Pembelajaran
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 [text-wrap:balance]">
              Learning Objectives
            </h2>
            <p className="mt-2 text-lg text-slate-700 font-medium">
              After learning, students are able to <span className="text-slate-500 font-normal">(Setelah belajar, siswa mampu):</span>
            </p>
          </div>

          <ol className="space-y-3.5">
            {LEARNING_OBJECTIVES.map((obj) => (
              <li
                key={obj.number}
                onClick={() => speakEnglish(obj.english)}
                className="group flex items-start gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 transition-colors cursor-pointer"
              >
                <span className="font-display font-bold text-lg text-sky-700 tabular-nums shrink-0 mt-0.5">
                  {obj.number}.
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-lg font-semibold text-slate-900 group-hover:text-sky-900">
                    {obj.english}
                  </p>
                  <p className="text-sm sm:text-base text-slate-600 mt-0.5">
                    {obj.indonesian}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0 mt-1 text-slate-400 group-hover:text-sky-600">
                  <Volume2 className="w-5 h-5" />
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
