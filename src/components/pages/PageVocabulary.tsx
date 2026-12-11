import { useState } from 'react';
import { Check, Volume2 } from 'lucide-react';
import { HOBBIES_LIST, HobbyId, HobbyItem } from '../../data/hobbiesData';
import { speakEnglish } from '../../utils/audio';
import { HobbyIllustration } from '../HobbyIllustration';

export function PageVocabulary() {
  const [activeId, setActiveId] = useState<HobbyId | null>(null);
  const [listenedIds, setListenedIds] = useState<HobbyId[]>([]);
  const [selectedHobby, setSelectedHobby] = useState<HobbyItem>(HOBBIES_LIST[0]);

  const handlePlayWord = (hobby: HobbyItem) => {
    setSelectedHobby(hobby);
    setActiveId(hobby.id);
    if (!listenedIds.includes(hobby.id)) {
      setListenedIds((prev) => [...prev, hobby.id]);
    }
    speakEnglish(hobby.english, {
      onEnd: () => setActiveId(null),
    });
  };

  const handlePlaySentence = (hobby: HobbyItem) => {
    setActiveId(hobby.id);
    speakEnglish(hobby.exampleSentence, {
      onEnd: () => setActiveId(null),
    });
  };

  return (
    <section className="mx-auto max-w-6xl py-4 md:py-6 space-y-6">
      {/* Header & Progress Bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div>
          <p className="text-sm font-semibold text-sky-700 mb-1">
            Page 3 · Kosakata Hobi
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Let&apos;s Learn Vocabulary
          </h2>
          <p className="mt-1 text-base text-slate-600">
            Klik gambar atau tombol speaker untuk mendengar pengucapan bahasa Inggrisnya!
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-sm font-semibold text-slate-700 tabular-nums">
            Listened: {listenedIds.length} / {HOBBIES_LIST.length}
          </span>
          <div className="w-28 h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${(listenedIds.length / HOBBIES_LIST.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Selected Hobby Spotlight Banner */}
      <div className={`border ${selectedHobby.pastelBorder} ${selectedHobby.pastelBg} rounded-3xl p-5 sm:p-6 transition-colors`}>
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="shrink-0">
            <HobbyIllustration hobbyId={selectedHobby.id} className="w-36 h-32 animate-gentle-bounce" />
          </div>
          <div className="flex-1 text-center md:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <h3 className="font-display text-3xl font-bold text-slate-900">
                {selectedHobby.english}
              </h3>
              <span className="text-base font-medium text-slate-500">
                {selectedHobby.pronunciation}
              </span>
              <span className="text-lg font-semibold text-slate-700">
                — {selectedHobby.indonesian}
              </span>
            </div>
            <p className="text-lg font-medium text-slate-800">
              &ldquo;{selectedHobby.exampleSentence}&rdquo;
            </p>
            <p className="text-sm text-slate-600">
              Artinya: {selectedHobby.exampleIndonesian}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handlePlayWord(selectedHobby)}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-colors cursor-pointer min-h-[44px]"
            >
              <Volume2 className="w-4 h-4 shrink-0" />
              <span>Say Word</span>
            </button>
            <button
              type="button"
              onClick={() => handlePlaySentence(selectedHobby)}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-sm transition-colors cursor-pointer min-h-[44px]"
            >
              <Volume2 className="w-4 h-4 shrink-0 text-sky-600" />
              <span>Say Sentence</span>
            </button>
          </div>
        </div>
      </div>

      {/* 10 Vocabulary Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {HOBBIES_LIST.map((hobby) => {
          const isSpeaking = activeId === hobby.id;
          const isSelected = selectedHobby.id === hobby.id;
          const isListened = listenedIds.includes(hobby.id);

          return (
            <button
              key={hobby.id}
              type="button"
              onClick={() => handlePlayWord(hobby)}
              className={`group relative flex flex-col items-center text-center p-4 rounded-3xl border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
                isSelected
                  ? `${hobby.pastelBg} ${hobby.pastelBorder} ring-2 ring-sky-400 shadow-sm`
                  : 'bg-white border-slate-200 hover:border-sky-300 hover:bg-slate-50'
              }`}
            >
              {isListened && (
                <span
                  className="absolute top-3 right-3 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center"
                  title="Sudah didengarkan"
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              )}

              <HobbyIllustration
                hobbyId={hobby.id}
                className={`w-28 h-24 sm:w-32 sm:h-28 ${isSpeaking ? 'scale-105' : ''}`}
              />

              <div className="mt-3 space-y-0.5 w-full">
                <p className="font-display text-lg font-bold text-slate-900 leading-tight">
                  {hobby.english}
                </p>
                <p className="text-sm font-medium text-slate-600">
                  {hobby.indonesian}
                </p>
              </div>

              <div
                className={`mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  isSpeaking
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-700 group-hover:bg-sky-100 group-hover:text-sky-800'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5 shrink-0" />
                <span>{isSpeaking ? 'Speaking...' : 'Listen'}</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
