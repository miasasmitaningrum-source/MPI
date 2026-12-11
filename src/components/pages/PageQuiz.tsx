import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, Volume2, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../../data/hobbiesData';
import { playFeedbackTone, speakEnglish } from '../../utils/audio';
import { HobbyIllustration } from '../HobbyIllustration';

interface PageQuizProps {
  savedScore: number | null;
  onScoreUpdate: (score: number) => void;
}

export function PageQuiz({ savedScore, onScoreUpdate }: PageQuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(QUIZ_QUESTIONS.length).fill(null)
  );
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = answers[currentIndex];
  const hasAnsweredCurrent = selectedOption !== null;
  const isCurrentCorrect = selectedOption === currentQuestion.correctIndex;

  const correctCount = answers.reduce<number>((sum, ans, idx) => {
    if (ans === QUIZ_QUESTIONS[idx].correctIndex) return sum + 1;
    return sum;
  }, 0);
  const finalScore = correctCount * 10;

  const handleSelectOption = (optIndex: number) => {
    if (hasAnsweredCurrent) return;
    const nextAnswers = [...answers];
    nextAnswers[currentIndex] = optIndex;
    setAnswers(nextAnswers);

    const correct = optIndex === currentQuestion.correctIndex;
    if (correct) {
      playFeedbackTone('success');
    } else {
      playFeedbackTone('tryAgain');
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      const totalCorrect = answers.reduce<number>((sum, ans, idx) => {
        if (ans === QUIZ_QUESTIONS[idx].correctIndex) return sum + 1;
        return sum;
      }, 0);
      const score = totalCorrect * 10;
      onScoreUpdate(score);
      playFeedbackTone('celebrate');
      setShowResult(true);
    }
  };

  const handleRestartQuiz = () => {
    setAnswers(Array(QUIZ_QUESTIONS.length).fill(null));
    setCurrentIndex(0);
    setShowResult(false);
  };

  if (showResult) {
    const stars = finalScore >= 80 ? 3 : finalScore >= 50 ? 2 : 1;
    return (
      <section className="mx-auto max-w-4xl py-4 md:py-6 space-y-6">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm text-center space-y-6">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-600">
            <Award className="w-11 h-11" />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-sky-700">
              Quiz Completed · Hasil Kuis
            </p>
            <h2 className="font-display text-4xl font-bold text-slate-900">
              {finalScore >= 80
                ? 'Excellent!'
                : finalScore >= 60
                ? 'Great Job!'
                : 'Keep Practicing!'}
            </h2>
            <p className="text-base text-slate-600">
              Kamu menjawab benar{' '}
              <span className="font-bold text-slate-900 tabular-nums">
                {correctCount} dari {QUIZ_QUESTIONS.length}
              </span>{' '}
              soal.
            </p>
          </div>

          {/* Score Display */}
          <div className="inline-flex flex-col items-center px-10 py-6 rounded-3xl bg-sky-50 border border-sky-200">
            <span className="text-sm font-semibold text-sky-800">Your Score</span>
            <span className="font-display text-6xl font-bold text-sky-700 tabular-nums mt-1">
              {finalScore}
            </span>
            <div className="flex items-center gap-1.5 mt-2 text-amber-500 text-2xl" aria-label={`${stars} out of 3 stars`}>
              {[1, 2, 3].map((s) => (
                <span key={s}>{s <= stars ? '★' : '☆'}</span>
              ))}
            </div>
          </div>

          {/* Answer Review Summary */}
          <div className="text-left space-y-3 pt-4 border-t border-slate-100">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Review Answers
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const userAns = answers[idx];
                const isCorrect = userAns === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className={`p-3.5 rounded-2xl border flex items-start gap-3 ${
                      isCorrect
                        ? 'bg-emerald-50/70 border-emerald-200'
                        : 'bg-rose-50/70 border-rose-200'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div className="text-sm">
                      <p className="font-bold text-slate-900">
                        Q{q.id}. {q.options[q.correctIndex]}
                      </p>
                      <p className="text-slate-600 text-xs mt-0.5">{q.feedbackNote}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleRestartQuiz}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display text-lg font-bold transition-colors cursor-pointer min-h-[48px]"
            >
              <RotateCcw className="w-5 h-5" />
              <span>RESTART QUIZ</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl py-4 md:py-6 space-y-6">
      {/* Header & Progress */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-sky-700">
              Page 6 · Kuis Pilihan Ganda
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
              Interactive Quiz
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {savedScore !== null && (
              <span className="text-sm font-medium text-slate-500 tabular-nums">
                Best Score: {savedScore}
              </span>
            )}
            <span className="font-display text-lg font-bold text-sky-700 tabular-nums">
              Question {currentIndex + 1} of {QUIZ_QUESTIONS.length}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
          <div
            className="h-full bg-sky-500 transition-all duration-300"
            style={{
              width: `${((currentIndex + (hasAnsweredCurrent ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Active Question Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Hobby Illustration */}
          <div className="md:col-span-5 flex flex-col items-center justify-center p-4 rounded-3xl bg-slate-50 border border-slate-200">
            <HobbyIllustration hobbyId={currentQuestion.hobbyId} className="w-52 h-48" />
          </div>

          {/* Question & 4 Options */}
          <div className="md:col-span-7 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 whitespace-pre-line leading-snug">
                {currentQuestion.question}
              </p>
              <button
                type="button"
                onClick={() => speakEnglish(currentQuestion.question.replace(/\n/g, ' '))}
                className="p-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 shrink-0 cursor-pointer"
                aria-label="Read question aloud"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQuestion.options.map((opt, idx) => {
                const letter = ['A', 'B', 'C', 'D'][idx];
                const isSelected = selectedOption === idx;
                const isCorrectOpt = idx === currentQuestion.correctIndex;

                let btnStyle =
                  'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-sky-300 text-slate-900';

                if (hasAnsweredCurrent) {
                  if (isCorrectOpt) {
                    btnStyle = 'bg-emerald-100 border-emerald-500 text-emerald-950';
                  } else if (isSelected && !isCorrectOpt) {
                    btnStyle = 'bg-rose-100 border-rose-400 text-rose-950';
                  } else {
                    btnStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-70';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasAnsweredCurrent}
                    onClick={() => handleSelectOption(idx)}
                    className={`flex items-center gap-3 px-4 py-4 rounded-2xl border font-display text-lg font-bold text-left transition-all cursor-pointer min-h-[56px] ${btnStyle}`}
                  >
                    <span className="w-8 h-8 rounded-xl bg-white/80 border border-current/20 flex items-center justify-center text-sm shrink-0">
                      {letter}
                    </span>
                    <span className="flex-1">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback & Next Button */}
            {hasAnsweredCurrent && (
              <div className="space-y-4 pt-2">
                <div
                  className={`p-4 rounded-2xl border flex items-center gap-3 ${
                    isCurrentCorrect
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  {isCurrentCorrect ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  ) : (
                    <XCircle className="w-6 h-6 text-amber-600 shrink-0" />
                  )}
                  <div>
                    <p className="font-display text-lg font-bold">
                      {isCurrentCorrect ? 'Excellent!' : 'Try Again next time!'}
                    </p>
                    <p className="text-sm">{currentQuestion.feedbackNote}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display text-lg font-bold transition-colors cursor-pointer min-h-[48px]"
                >
                  {currentIndex < QUIZ_QUESTIONS.length - 1
                    ? 'Next Question'
                    : 'See My Score'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
