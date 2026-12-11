import { useEffect, useState } from 'react';
import { CheckCircle2, Heart, HelpCircle, Sparkles } from 'lucide-react';
import { HOBBIES_LIST, HobbyId } from '../../data/hobbiesData';

const STORAGE_KEY = 'hobbies_mpi_reflection_v1';

export function PageReflection() {
  const [learnedText, setLearnedText] = useState('');
  const [favoriteHobby, setFavoriteHobby] = useState('');
  const [selectedFive, setSelectedFive] = useState<HobbyId[]>([]);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.learnedText === 'string') setLearnedText(parsed.learnedText);
        if (typeof parsed.favoriteHobby === 'string') setFavoriteHobby(parsed.favoriteHobby);
        if (Array.isArray(parsed.selectedFive)) setSelectedFive(parsed.selectedFive);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistReflection = (
    nextLearned: string,
    nextFav: string,
    nextFive: HobbyId[]
  ) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          learnedText: nextLearned,
          favoriteHobby: nextFav,
          selectedFive: nextFive,
        })
      );
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 1800);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleHobbyChoice = (id: HobbyId) => {
    const exists = selectedFive.includes(id);
    let next: HobbyId[];
    if (exists) {
      next = selectedFive.filter((item) => item !== id);
    } else if (selectedFive.length < 5) {
      next = [...selectedFive, id];
    } else {
      next = [...selectedFive.slice(1), id];
    }
    setSelectedFive(next);
    persistReflection(learnedText, favoriteHobby, next);
  };

  return (
    <section className="mx-auto max-w-5xl py-4 md:py-6 space-y-6">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-sky-700 mb-1">
            Page 8 · Refleksi Pembelajaran
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Reflection
          </h2>
          <p className="mt-1 text-base text-slate-600">
            Ayo renungkan apa yang sudah kita pelajari hari ini!
          </p>
        </div>

        {savedNotice && (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
            <CheckCircle2 className="w-4 h-4" />
            <span>Saved!</span>
          </span>
        )}
      </div>

      <div className="space-y-5">
        {/* Question 1 */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-sky-600 shrink-0 mt-1" />
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                1. What have you learned today?
              </h3>
              <p className="text-sm text-slate-600">
                Apa saja yang sudah kamu pelajari hari ini?
              </p>
            </div>
          </div>

          <textarea
            rows={2}
            value={learnedText}
            onChange={(e) => {
              setLearnedText(e.target.value);
              persistReflection(e.target.value, favoriteHobby, selectedFive);
            }}
            placeholder="Contoh: Today I learned 10 hobbies in English and how to ask 'What is your hobby?'..."
            className="w-full px-4 py-3 rounded-2xl border border-slate-300 focus:border-sky-500 focus:outline-none text-base bg-slate-50 focus:bg-white"
          />
        </div>

        {/* Question 2 */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex items-start gap-3">
            <Heart className="w-6 h-6 text-rose-500 shrink-0 mt-1" />
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                2. What is your favorite hobby?
              </h3>
              <p className="text-sm text-slate-600">
                Apa hobi kesukaanmu?
              </p>
            </div>
          </div>

          <input
            type="text"
            value={favoriteHobby}
            onChange={(e) => {
              setFavoriteHobby(e.target.value);
              persistReflection(learnedText, e.target.value, selectedFive);
            }}
            placeholder="Contoh: My favorite hobby is cycling!"
            className="w-full px-4 py-3 rounded-2xl border border-slate-300 focus:border-sky-500 focus:outline-none text-base bg-slate-50 focus:bg-white"
          />
        </div>

        {/* Question 3 */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <HelpCircle className="w-6 h-6 text-emerald-600 shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  3. Can you mention five hobbies in English?
                </h3>
                <p className="text-sm text-slate-600">
                  Pilih 5 hobi dalam bahasa Inggris yang sudah kamu hafal hari ini!
                </p>
              </div>
            </div>
            <span className="font-display text-lg font-bold text-emerald-700 tabular-nums shrink-0">
              {selectedFive.length} / 5
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {HOBBIES_LIST.map((hobby) => {
              const isSelected = selectedFive.includes(hobby.id);
              return (
                <button
                  key={hobby.id}
                  type="button"
                  onClick={() => toggleHobbyChoice(hobby.id)}
                  className={`px-4 py-2.5 rounded-xl border font-display text-base font-bold transition-all cursor-pointer min-h-[44px] ${
                    isSelected
                      ? 'bg-emerald-500 border-emerald-600 text-white shadow-sm'
                      : 'bg-slate-50 hover:bg-emerald-50 border-slate-200 text-slate-800'
                  }`}
                >
                  {hobby.english}
                </button>
              );
            })}
          </div>

          {selectedFive.length === 5 && (
            <p className="text-base font-semibold text-emerald-700">
              Great Job! Kamu sudah memilih 5 hobi dalam bahasa Inggris!
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
