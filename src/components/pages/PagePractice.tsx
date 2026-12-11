import { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, Volume2, XCircle } from 'lucide-react';
import {
  HOBBIES_LIST,
  HobbyId,
  PRACTICE_CHOOSE_QUESTIONS,
  PRACTICE_COMPLETE_QUESTIONS,
  PRACTICE_GUESS_QUESTIONS,
} from '../../data/hobbiesData';
import { playFeedbackTone, speakEnglish } from '../../utils/audio';
import { HobbyIllustration } from '../HobbyIllustration';

type PracticeTab = 'match' | 'choose' | 'complete' | 'guess';

interface FeedbackState {
  type: 'excellent' | 'great' | 'tryAgain';
  message: string;
  detail?: string;
}

const MATCH_PAIRS: { id: HobbyId; label: string }[] = [
  { id: 'reading', label: 'Reading' },
  { id: 'swimming', label: 'Swimming' },
  { id: 'cycling', label: 'Cycling' },
  { id: 'cooking', label: 'Cooking' },
  { id: 'playing-football', label: 'Playing football' },
];

const SHUFFLED_WORD_ORDER: HobbyId[] = [
  'cycling',
  'playing-football',
  'reading',
  'cooking',
  'swimming',
];

export function PagePractice() {
  const [activeTab, setActiveTab] = useState<PracticeTab>('match');
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  // 1. Match state
  const [selectedPicture, setSelectedPicture] = useState<HobbyId | null>(null);
  const [matchedIds, setMatchedIds] = useState<HobbyId[]>([]);

  // 2. Choose state
  const [chooseIdx, setChooseIdx] = useState(0);
  const [chooseSolved, setChooseSolved] = useState(false);

  // 3. Complete state
  const [completeIdx, setCompleteIdx] = useState(0);
  const [chosenWord, setChosenWord] = useState<string | null>(null);
  const [completeSolved, setCompleteSolved] = useState(false);

  // 4. Guess state
  const [guessIdx, setGuessIdx] = useState(0);
  const [guessSolved, setGuessSolved] = useState(false);

  const showPositiveFeedback = (detail?: string) => {
    const label = Math.random() > 0.5 ? 'Excellent!' : 'Great Job!';
    playFeedbackTone('success');
    setFeedback({
      type: label === 'Excellent!' ? 'excellent' : 'great',
      message: label,
      detail,
    });
  };

  const showTryAgainFeedback = (detail?: string) => {
    playFeedbackTone('tryAgain');
    setFeedback({
      type: 'tryAgain',
      message: 'Try Again!',
      detail: detail || 'Ayo coba lagi! Perhatikan gambar dan katanya baik-baik.',
    });
  };

  const handleTabChange = (tab: PracticeTab) => {
    setActiveTab(tab);
    setFeedback(null);
  };

  // Match handler
  const handleMatchWordClick = (wordId: HobbyId) => {
    if (!selectedPicture) {
      setFeedback({
        type: 'tryAgain',
        message: 'Pilih gambarnya dulu ya!',
        detail: 'Tap a picture on the left first, then tap its matching English word.',
      });
      return;
    }

    if (selectedPicture === wordId) {
      const hobby = HOBBIES_LIST.find((h) => h.id === wordId);
      setMatchedIds((prev) => [...prev, wordId]);
      setSelectedPicture(null);
      if (hobby) speakEnglish(hobby.english);
      showPositiveFeedback(`Benar! Itu adalah ${hobby?.english} (${hobby?.indonesian}).`);
    } else {
      setSelectedPicture(null);
      showTryAgainFeedback('Gambar dan kata belum cocok. Coba periksa lagi!');
    }
  };

  const resetMatch = () => {
    setMatchedIds([]);
    setSelectedPicture(null);
    setFeedback(null);
  };

  // Choose handler
  const currentChoose = PRACTICE_CHOOSE_QUESTIONS[chooseIdx];
  const handleChooseOption = (option: string) => {
    if (chooseSolved) return;
    if (option === currentChoose.correctAnswer) {
      setChooseSolved(true);
      speakEnglish(option);
      showPositiveFeedback(currentChoose.explanation);
    } else {
      showTryAgainFeedback('Belum tepat, ayo pilih jawaban lain!');
    }
  };

  const nextChoose = () => {
    setChooseSolved(false);
    setFeedback(null);
    setChooseIdx((prev) => (prev + 1) % PRACTICE_CHOOSE_QUESTIONS.length);
  };

  // Complete handler
  const currentComplete = PRACTICE_COMPLETE_QUESTIONS[completeIdx];
  const handleCompleteWord = (word: string) => {
    if (completeSolved) return;
    setChosenWord(word);
    if (word === currentComplete.correctWord) {
      setCompleteSolved(true);
      speakEnglish(`${currentComplete.beforeBlank} ${word} ${currentComplete.afterBlank}`);
      showPositiveFeedback(`Arti kalimat: "${currentComplete.translation}"`);
    } else {
      showTryAgainFeedback('Kata itu belum pas untuk melengkapi kalimatnya. Coba lagi!');
    }
  };

  const nextComplete = () => {
    setCompleteSolved(false);
    setChosenWord(null);
    setFeedback(null);
    setCompleteIdx((prev) => (prev + 1) % PRACTICE_COMPLETE_QUESTIONS.length);
  };

  // Guess handler
  const currentGuess = PRACTICE_GUESS_QUESTIONS[guessIdx];
  const handleGuessOption = (option: string) => {
    if (guessSolved) return;
    if (option === currentGuess.correctAnswer) {
      setGuessSolved(true);
      speakEnglish(option);
      showPositiveFeedback(`Tebakanmu tepat! Jawabannya adalah ${option}.`);
    } else {
      showTryAgainFeedback('Hmm, coba baca petunjuk dan lihat gambarnya lagi!');
    }
  };

  const nextGuess = () => {
    setGuessSolved(false);
    setFeedback(null);
    setGuessIdx((prev) => (prev + 1) % PRACTICE_GUESS_QUESTIONS.length);
  };

  return (
    <section className="mx-auto max-w-6xl py-4 md:py-6 space-y-6">
      {/* Header & Mode Switcher */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-sky-700 mb-1">
              Page 5 · Latihan Interaktif
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
              Let&apos;s Practice!
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Pilih aktivitas latihan di bawah ini untuk melatih kosakata dan kalimat tentang hobi.
          </p>
        </div>

        {/* Interactive Activity Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-slate-100 rounded-2xl">
          {[
            { id: 'match' as const, label: '1. Match Pictures' },
            { id: 'choose' as const, label: '2. Choose Answer' },
            { id: 'complete' as const, label: '3. Complete Sentence' },
            { id: 'guess' as const, label: '4. Guess the Hobby' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={`px-4 py-3 rounded-xl text-sm sm:text-base font-display font-semibold transition-all cursor-pointer whitespace-nowrap min-h-[44px] ${
                activeTab === tab.id
                  ? 'bg-white text-sky-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-center gap-4 p-4 sm:p-5 rounded-2xl border ${
            feedback.type === 'tryAgain'
              ? 'bg-amber-50 border-amber-300 text-amber-950'
              : 'bg-emerald-50 border-emerald-300 text-emerald-950'
          }`}
        >
          {feedback.type === 'tryAgain' ? (
            <XCircle className="w-8 h-8 text-amber-600 shrink-0" />
          ) : (
            <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
          )}
          <div>
            <p className="font-display text-2xl font-bold">{feedback.message}</p>
            {feedback.detail && (
              <p className="text-sm sm:text-base font-medium opacity-90">
                {feedback.detail}
              </p>
            )}
          </div>
        </div>
      )}

      {/* TAB 1: MATCH PICTURES WITH WORDS */}
      {activeTab === 'match' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                Match the pictures with the correct words
              </h3>
              <p className="text-sm sm:text-base text-slate-600">
                1. Klik salah satu gambar hobi · 2. Lalu klik kata bahasa Inggris yang sesuai!
              </p>
            </div>
            <button
              type="button"
              onClick={resetMatch}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold cursor-pointer min-h-[44px]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Pictures Column */}
            <div className="space-y-3">
              <p className="text-sm font-bold text-slate-500">Pictures (Gambar)</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {MATCH_PAIRS.map((pair) => {
                  const isMatched = matchedIds.includes(pair.id);
                  const isSelected = selectedPicture === pair.id;
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={isMatched}
                      onClick={() => setSelectedPicture(pair.id)}
                      className={`p-3 rounded-2xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                        isMatched
                          ? 'bg-emerald-50 border-emerald-300 opacity-60 cursor-default'
                          : isSelected
                          ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-400 scale-[1.02]'
                          : 'bg-white border-slate-200 hover:border-sky-300'
                      }`}
                    >
                      <HobbyIllustration hobbyId={pair.id} className="w-24 h-20" animated={false} />
                      <span className="mt-1.5 text-xs font-semibold text-slate-600">
                        {isMatched ? pair.label : isSelected ? 'Selected' : 'Tap me'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Words Column */}
            <div className="space-y-3">
              <p className="text-sm font-bold text-slate-500">English Words (Kata Bahasa Inggris)</p>
              <div className="space-y-3">
                {SHUFFLED_WORD_ORDER.map((wordId) => {
                  const item = MATCH_PAIRS.find((p) => p.id === wordId)!;
                  const isMatched = matchedIds.includes(wordId);
                  return (
                    <button
                      key={wordId}
                      type="button"
                      disabled={isMatched}
                      onClick={() => handleMatchWordClick(wordId)}
                      className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl border text-left font-display text-xl font-bold transition-all cursor-pointer min-h-[56px] ${
                        isMatched
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-800 cursor-default'
                          : 'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-sky-300 text-slate-900'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isMatched ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                      ) : (
                        <span className="text-xs font-sans font-semibold text-slate-500">
                          Match here
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {matchedIds.length === MATCH_PAIRS.length && (
            <div className="p-5 rounded-2xl bg-emerald-100 border border-emerald-300 text-center space-y-2">
              <p className="font-display text-2xl font-bold text-emerald-900">
                Awesome! You matched all 5 hobbies!
              </p>
              <button
                type="button"
                onClick={() => handleTabChange('choose')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold cursor-pointer"
              >
                <span>Continue to Activity 2</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: CHOOSE THE CORRECT ANSWER */}
      {activeTab === 'choose' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Choose the correct answer
            </h3>
            <span className="text-sm font-semibold text-slate-600 tabular-nums">
              Item {chooseIdx + 1} / {PRACTICE_CHOOSE_QUESTIONS.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 flex justify-center">
              <HobbyIllustration hobbyId={currentChoose.hobbyId} className="w-52 h-48" />
            </div>

            <div className="md:col-span-7 space-y-5">
              <p className="font-display text-2xl font-bold text-slate-900">
                {currentChoose.question}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentChoose.options.map((opt) => {
                  const isCorrect = chooseSolved && opt === currentChoose.correctAnswer;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleChooseOption(opt)}
                      className={`px-5 py-4 rounded-2xl border font-display text-lg font-bold text-left transition-all cursor-pointer min-h-[54px] ${
                        isCorrect
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                          : 'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-sky-300 text-slate-800'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {chooseSolved && (
                <button
                  type="button"
                  onClick={nextChoose}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold cursor-pointer min-h-[44px]"
                >
                  <span>Next Question</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: COMPLETE THE SENTENCES */}
      {activeTab === 'complete' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Complete the sentences
            </h3>
            <span className="text-sm font-semibold text-slate-600 tabular-nums">
              Sentence {completeIdx + 1} / {PRACTICE_COMPLETE_QUESTIONS.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 flex justify-center">
              <HobbyIllustration hobbyId={currentComplete.hobbyId} className="w-52 h-48" />
            </div>

            <div className="md:col-span-7 space-y-6">
              <div className="p-6 rounded-2xl bg-sky-50 border border-sky-200">
                <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-relaxed">
                  {currentComplete.beforeBlank}{' '}
                  <span
                    className={`inline-block min-w-[110px] px-4 py-1 mx-1 rounded-xl border-2 border-dashed text-center ${
                      completeSolved
                        ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                        : chosenWord
                        ? 'bg-amber-100 border-amber-400 text-amber-900'
                        : 'bg-white border-sky-400 text-sky-600'
                    }`}
                  >
                    {chosenWord || '______'}
                  </span>{' '}
                  {currentComplete.afterBlank}
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-600 mb-3">
                  Tap a word to fill in the blank:
                </p>
                <div className="flex flex-wrap gap-3">
                  {currentComplete.wordBank.map((word) => (
                    <button
                      key={word}
                      type="button"
                      onClick={() => handleCompleteWord(word)}
                      className={`px-5 py-3 rounded-2xl border font-display text-lg font-bold transition-all cursor-pointer min-h-[48px] ${
                        completeSolved && word === currentComplete.correctWord
                          ? 'bg-emerald-500 border-emerald-600 text-white'
                          : 'bg-white hover:bg-sky-50 border-slate-300 text-slate-800'
                      }`}
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>

              {completeSolved && (
                <button
                  type="button"
                  onClick={nextComplete}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold cursor-pointer min-h-[44px]"
                >
                  <span>Next Sentence</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: GUESS THE HOBBY */}
      {activeTab === 'guess' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Guess the hobby from the picture &amp; clue
            </h3>
            <span className="text-sm font-semibold text-slate-600 tabular-nums">
              Riddle {guessIdx + 1} / {PRACTICE_GUESS_QUESTIONS.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 flex flex-col items-center gap-3">
              <div className="relative">
                <HobbyIllustration hobbyId={currentGuess.hobbyId} className="w-52 h-48" />
                {!guessSolved && (
                  <div className="mt-2 flex items-center justify-center gap-1.5 text-xs font-semibold text-violet-700">
                    <Sparkles className="w-4 h-4" />
                    <span>Can you guess what this is?</span>
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-7 space-y-5">
              <div className="p-5 rounded-2xl bg-violet-50 border border-violet-200 space-y-2">
                <p className="text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed">
                  &ldquo;{currentGuess.riddle}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => speakEnglish(currentGuess.riddle)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-900 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Read Clue Aloud</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentGuess.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleGuessOption(opt)}
                    className={`px-5 py-4 rounded-2xl border font-display text-lg font-bold text-left transition-all cursor-pointer min-h-[54px] ${
                      guessSolved && opt === currentGuess.correctAnswer
                        ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                        : 'bg-slate-50 hover:bg-violet-50 border-slate-200 hover:border-violet-300 text-slate-800'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {guessSolved && (
                <button
                  type="button"
                  onClick={nextGuess}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold cursor-pointer min-h-[44px]"
                >
                  <span>Next Riddle</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
