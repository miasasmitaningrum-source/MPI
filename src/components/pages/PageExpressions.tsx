import { useState } from 'react';
import { MessageCircle, Volume2 } from 'lucide-react';
import {
  GENERATED_IMAGES,
  HOBBIES_LIST,
  HobbyId,
  USEFUL_EXPRESSIONS,
} from '../../data/hobbiesData';
import { speakDialogue, speakEnglish } from '../../utils/audio';
import { ResilientImage } from '../ResilientImage';
import { HobbyIllustration } from '../HobbyIllustration';

export function PageExpressions() {
  const [speakingCard, setSpeakingCard] = useState<{
    id: string;
    speaker: 'A' | 'B' | null;
  }>({ id: '', speaker: null });

  const [customHobbyId, setCustomHobbyId] = useState<HobbyId>('cycling');
  const [likesSwimming, setLikesSwimming] = useState<boolean>(true);

  const selectedCustomHobby =
    HOBBIES_LIST.find((h) => h.id === customHobbyId) || HOBBIES_LIST[0];

  const handlePlayDialogue = (id: string, lineA: string, lineB: string) => {
    speakDialogue(lineA, lineB, (speaker) => {
      setSpeakingCard({ id: speaker ? id : '', speaker });
    });
  };

  return (
    <section className="mx-auto max-w-6xl py-4 md:py-6 space-y-6">
      {/* Header + 3D Dialogue Scene */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-3">
          <p className="text-sm font-semibold text-sky-700">
            Page 4 · Ungkapan Percakapan
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Useful Expressions
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Ayo pelajari cara bertanya dan menjawab tentang hobi dalam bahasa Inggris. Klik tombol speaker untuk mendengarkan percakapannya!
          </p>

          <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3">
              <p className="font-bold text-sky-900">What is your hobby?</p>
              <p className="text-slate-600 mt-0.5">Menanyakan hobi teman</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
              <p className="font-bold text-emerald-900">Do you like ...?</p>
              <p className="text-slate-600 mt-0.5">Menanyakan suka / tidak</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3">
              <p className="font-bold text-amber-900">What do you like doing?</p>
              <p className="text-slate-600 mt-0.5">Menanyakan kegiatan favorit</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 bg-sky-50 min-h-[210px]">
          <ResilientImage
            src={GENERATED_IMAGES.dialogue}
            alt="Two cheerful elementary school friends talking about their hobbies in the schoolyard"
            className="w-full h-full object-cover"
            fallbackTitle="Friends talking about hobbies"
          />
        </div>
      </div>

      {/* 3 Core Dialogue Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {USEFUL_EXPRESSIONS.map((item, idx) => {
          const isActiveA =
            speakingCard.id === item.id && speakingCard.speaker === 'A';
          const isActiveB =
            speakingCard.id === item.id && speakingCard.speaker === 'B';

          return (
            <div
              key={item.id}
              className="flex flex-col justify-between bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      Dialogue {idx + 1} · {item.subtitle}
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                  <MessageCircle className="w-5 h-5 text-sky-500 shrink-0 mt-1" />
                </div>

                {/* Speaker A */}
                <button
                  type="button"
                  onClick={() => speakEnglish(item.lineA)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    isActiveA
                      ? 'bg-sky-100 border-sky-400'
                      : 'bg-sky-50/70 border-sky-200 hover:bg-sky-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-sky-800">
                      A ({item.speakerA})
                    </span>
                    <Volume2 className="w-4 h-4 text-sky-700 shrink-0" />
                  </div>
                  <p className="font-display text-lg font-bold text-slate-900 mt-1">
                    {item.lineA}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {item.translationA}
                  </p>
                </button>

                {/* Speaker B */}
                <button
                  type="button"
                  onClick={() =>
                    speakEnglish(item.lineB.replace(/\s*\/\s*/g, '. Or: '), {
                      preferAltVoice: true,
                    })
                  }
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    isActiveB
                      ? 'bg-emerald-100 border-emerald-400'
                      : 'bg-emerald-50/70 border-emerald-200 hover:bg-emerald-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-emerald-800">
                      B ({item.speakerB})
                    </span>
                    <Volume2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  </div>
                  <p className="font-display text-lg font-bold text-slate-900 mt-1">
                    {item.lineB}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {item.translationB}
                  </p>
                </button>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100">
                <p className="text-xs text-slate-600">{item.tip}</p>
                <button
                  type="button"
                  onClick={() => handlePlayDialogue(item.id, item.lineA, item.lineB)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-colors cursor-pointer min-h-[44px]"
                >
                  <Volume2 className="w-4 h-4 shrink-0" />
                  <span>Play Conversation</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Expression Explorer */}
      <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 md:p-8">
        <div className="flex flex-col lg:flex-row items-center gap-6">
          <div className="shrink-0">
            <HobbyIllustration hobbyId={selectedCustomHobby.id} className="w-36 h-32" />
          </div>

          <div className="flex-1 space-y-4 w-full">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                Try Changing the Hobby!
              </h3>
              <p className="text-sm text-slate-600">
                Pilih hobi di bawah ini untuk melihat dan mendengar variasi kalimatnya:
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {HOBBIES_LIST.slice(0, 6).map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setCustomHobbyId(h.id)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer min-h-[40px] ${
                    customHobbyId === h.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 border border-amber-200 hover:bg-amber-100'
                  }`}
                >
                  {h.english}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-white border border-amber-200 rounded-2xl p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-500">Pattern 1</p>
                  <p className="font-display text-lg font-bold text-slate-900">
                    My hobby is {selectedCustomHobby.english.toLowerCase()}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speakEnglish(`My hobby is ${selectedCustomHobby.english.toLowerCase()}.`)
                  }
                  className="p-2.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-800 cursor-pointer shrink-0"
                  aria-label="Listen to pattern 1"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-white border border-amber-200 rounded-2xl p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500">
                      Do you like {selectedCustomHobby.english.toLowerCase()}?
                    </span>
                    <button
                      type="button"
                      onClick={() => setLikesSwimming((v) => !v)}
                      className="text-xs font-bold text-sky-700 underline cursor-pointer"
                    >
                      Toggle Yes/No
                    </button>
                  </div>
                  <p className="font-display text-lg font-bold text-slate-900">
                    {likesSwimming ? 'Yes, I do.' : "No, I don't."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speakEnglish(
                      `Do you like ${selectedCustomHobby.english.toLowerCase()}? ${
                        likesSwimming ? 'Yes, I do.' : "No, I don't."
                      }`
                    )
                  }
                  className="p-2.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-800 cursor-pointer shrink-0"
                  aria-label="Listen to pattern 2"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
