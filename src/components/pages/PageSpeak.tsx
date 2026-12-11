import { useState } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';
import {
  GENERATED_IMAGES,
  HOBBIES_LIST,
  HobbyId,
  SPEAKING_REASONS,
} from '../../data/hobbiesData';
import { speakEnglish } from '../../utils/audio';
import { ResilientImage } from '../ResilientImage';

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

export function PageSpeak() {
  const [studentName, setStudentName] = useState('Alya');
  const [selectedHobbyId, setSelectedHobbyId] = useState<HobbyId>('drawing');
  const [likeActivity, setLikeActivity] = useState('drawing colorful animals');
  const [reason, setReason] = useState(SPEAKING_REASONS[0]);

  const [isListeningMic, setIsListeningMic] = useState(false);
  const [heardTranscript, setHeardTranscript] = useState<string | null>(null);
  const [micNote, setMicNote] = useState<string | null>(null);

  const selectedHobby =
    HOBBIES_LIST.find((h) => h.id === selectedHobbyId) || HOBBIES_LIST[5];

  const speechLines = [
    `Hello, my name is ${studentName.trim() || '...'}.`,
    `My hobby is ${selectedHobby.english.toLowerCase()}.`,
    `I like ${likeActivity.trim() || selectedHobby.english.toLowerCase()}.`,
    `I enjoy my hobby because ${reason.trim() || 'it is fun'}.`,
  ];

  const fullSpeech = speechLines.join(' ');

  const handleHobbySelect = (id: HobbyId) => {
    setSelectedHobbyId(id);
    const hobby = HOBBIES_LIST.find((h) => h.id === id);
    if (hobby) {
      setLikeActivity(hobby.english.toLowerCase());
    }
  };

  const handleMicPractice = () => {
    const SpeechRecognitionCtor =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionInstance })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionInstance })
        .webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setMicNote(
        'Browser ini belum mendukung rekaman suara otomatis. Coba baca kalimat di samping dengan suara lantang bersama teman atau guru!'
      );
      return;
    }

    try {
      const recognition = new SpeechRecognitionCtor();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      setIsListeningMic(true);
      setMicNote('Silakan ucapkan perkenalan hobimu dalam bahasa Inggris...');
      setHeardTranscript(null);

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        setHeardTranscript(transcript);
        setMicNote('Great Job! Suaramu berhasil direkam.');
      };

      recognition.onerror = () => {
        setIsListeningMic(false);
        setMicNote('Tidak terdengar suara. Pastikan mikrofon aktif atau baca dengan lantang!');
      };

      recognition.onend = () => {
        setIsListeningMic(false);
      };

      recognition.start();
    } catch {
      setIsListeningMic(false);
      setMicNote('Coba baca kalimat di kartu dengan suara jelas!');
    }
  };

  return (
    <section className="mx-auto max-w-6xl py-4 md:py-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
        {/* Left Illustration & Example Guide */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-sky-700 mb-1">
              Page 7 · Latihan Berbicara
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
              Let&apos;s Speak!
            </h2>
            <p className="mt-1 text-base text-slate-600">
              Ayo perkenalkan hobimu dalam bahasa Inggris menggunakan pola kalimat di sebelah kanan!
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-sky-50 flex-1 min-h-[240px]">
            <ResilientImage
              src={GENERATED_IMAGES.speaking}
              alt="Cheerful student introducing their hobby in front of the classroom"
              className="w-full h-full object-cover"
              fallbackTitle="Student presenting their hobby"
            />
          </div>
        </div>

        {/* Right Interactive Speech Builder */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          {/* Form Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="speak-name" className="block text-sm font-semibold text-slate-700 mb-1.5">
                1. Your Name (Namamu)
              </label>
              <input
                id="speak-name"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Type your name..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-sky-500 focus:outline-none text-base font-medium bg-white"
              />
            </div>

            <div>
              <label htmlFor="speak-hobby" className="block text-sm font-semibold text-slate-700 mb-1.5">
                2. My hobby is ...
              </label>
              <select
                id="speak-hobby"
                value={selectedHobbyId}
                onChange={(e) => handleHobbySelect(e.target.value as HobbyId)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-sky-500 focus:outline-none text-base font-medium bg-white"
              >
                {HOBBIES_LIST.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.english} ({h.indonesian})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="speak-like" className="block text-sm font-semibold text-slate-700 mb-1.5">
                3. I like ...
              </label>
              <input
                id="speak-like"
                type="text"
                value={likeActivity}
                onChange={(e) => setLikeActivity(e.target.value)}
                placeholder="e.g. reading comic books"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-sky-500 focus:outline-none text-base font-medium bg-white"
              />
            </div>

            <div>
              <label htmlFor="speak-reason" className="block text-sm font-semibold text-slate-700 mb-1.5">
                4. Because ... (Alasannya)
              </label>
              <select
                id="speak-reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-sky-500 focus:outline-none text-base font-medium bg-white"
              >
                {SPEAKING_REASONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Live Speech Card */}
          <div className="p-6 rounded-3xl bg-amber-50 border border-amber-200 space-y-3">
            <p className="text-xs font-bold text-amber-800">
              Your Introduction Card (Baca dengan suara lantang!)
            </p>
            <div className="space-y-1.5 font-display text-xl sm:text-2xl font-bold text-slate-900">
              {speechLines.map((line, i) => (
                <p key={i}>&ldquo;{line}&rdquo;</p>
              ))}
            </div>
          </div>

          {/* Audio & Speaking Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => speakEnglish(fullSpeech)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display text-base font-bold transition-colors cursor-pointer min-h-[48px]"
            >
              <Volume2 className="w-5 h-5 shrink-0" />
              <span>Listen to Example</span>
            </button>

            <button
              type="button"
              onClick={handleMicPractice}
              className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl border font-display text-base font-bold transition-colors cursor-pointer min-h-[48px] ${
                isListeningMic
                  ? 'bg-rose-600 border-rose-700 text-white'
                  : 'bg-white hover:bg-slate-50 border-slate-300 text-slate-800'
              }`}
            >
              {isListeningMic ? (
                <MicOff className="w-5 h-5 shrink-0" />
              ) : (
                <Mic className="w-5 h-5 shrink-0 text-emerald-600" />
              )}
              <span>{isListeningMic ? 'Listening...' : 'Practice Speaking'}</span>
            </button>
          </div>

          {(micNote || heardTranscript) && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm space-y-1">
              {micNote && <p className="font-semibold text-slate-800">{micNote}</p>}
              {heardTranscript && (
                <p className="text-emerald-700 font-medium">
                  You said: &ldquo;{heardTranscript}&rdquo;
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
