import { HobbyId } from '../data/hobbiesData';

interface HobbyIllustrationProps {
  hobbyId: HobbyId;
  className?: string;
  animated?: boolean;
}

export function HobbyIllustration({
  hobbyId,
  className = 'w-32 h-32',
  animated = true,
}: HobbyIllustrationProps) {
  const motionClass = animated ? 'transition-transform duration-300 group-hover:scale-105' : '';

  switch (hobbyId) {
    case 'reading':
      return (
        <svg viewBox="0 0 180 160" className={`${className} ${motionClass}`} aria-label="Reading illustration">
          <defs>
            <radialGradient id="readBg" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </radialGradient>
            <linearGradient id="bookCover" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="164" height="144" rx="28" fill="url(#readBg)" />
          <ellipse cx="90" cy="134" rx="52" ry="10" fill="#7DD3FC" opacity="0.45" />
          {/* Cute Kid Head */}
          <circle cx="90" cy="56" r="24" fill="#FDBA74" />
          <path d="M66 54 C66 34, 114 34, 114 54 C108 42, 72 42, 66 54 Z" fill="#451A03" />
          <circle cx="64" cy="46" r="9" fill="#451A03" />
          <circle cx="116" cy="46" r="9" fill="#451A03" />
          <circle cx="81" cy="57" r="3" fill="#1E293B" />
          <circle cx="99" cy="57" r="3" fill="#1E293B" />
          <circle cx="76" cy="63" r="3.5" fill="#FB7185" opacity="0.5" />
          <circle cx="104" cy="63" r="3.5" fill="#FB7185" opacity="0.5" />
          <path d="M84 65 Q90 71 96 65" stroke="#7C2D12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Shoulders */}
          <path d="M58 104 C58 84, 122 84, 122 104 Z" fill="#F43F5E" />
          {/* Open Book */}
          <path d="M44 90 L88 98 L88 134 L44 126 Z" fill="url(#bookCover)" />
          <path d="M136 90 L92 98 L92 134 L136 126 Z" fill="url(#bookCover)" />
          <path d="M48 93 L88 100 L88 130 L48 123 Z" fill="#FFFFFF" />
          <path d="M132 93 L92 100 L92 130 L132 123 Z" fill="#FFFBEB" />
          <line x1="56" y1="104" x2="80" y2="108" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="56" y1="112" x2="80" y2="116" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="112" cy="110" r="7" fill="#FDE047" />
          {/* Hands */}
          <circle cx="52" cy="112" r="7" fill="#FDBA74" />
          <circle cx="128" cy="112" r="7" fill="#FDBA74" />
        </svg>
      );

    case 'singing':
      return (
        <svg viewBox="0 0 180 160" className={`${className} ${motionClass}`} aria-label="Singing illustration">
          <defs>
            <radialGradient id="singBg" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#FFE4E6" />
              <stop offset="100%" stopColor="#FECDD3" />
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="164" height="144" rx="28" fill="url(#singBg)" />
          <ellipse cx="90" cy="136" rx="46" ry="9" fill="#FDA4AF" opacity="0.45" />
          {/* Music notes */}
          <g className={animated ? 'animate-float-slow' : ''}>
            <circle cx="42" cy="48" r="6" fill="#E11D48" />
            <path d="M47 48 L47 28 L59 25 L59 42" stroke="#E11D48" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="138" cy="42" r="6" fill="#F59E0B" />
            <path d="M143 42 L143 22 L154 20" stroke="#F59E0B" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
          {/* Body */}
          <path d="M62 132 L68 92 L112 92 L118 132 Z" fill="#FB7185" />
          {/* Head */}
          <circle cx="90" cy="62" r="24" fill="#FDBA74" />
          <path d="M66 56 C68 32, 114 30, 114 56 C106 44, 76 44, 66 56 Z" fill="#292524" />
          <circle cx="81" cy="60" r="3" fill="#1E293B" />
          <circle cx="99" cy="60" r="3" fill="#1E293B" />
          <ellipse cx="90" cy="72" rx="6" ry="7" fill="#9F1239" />
          {/* Microphone */}
          <line x1="112" y1="98" x2="100" y2="78" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
          <circle cx="97" cy="74" r="9" fill="#64748B" />
          <circle cx="95" cy="72" r="4" fill="#CBD5E1" opacity="0.6" />
          <circle cx="114" cy="100" r="7" fill="#FDBA74" />
          <circle cx="62" cy="106" r="7" fill="#FDBA74" />
        </svg>
      );

    case 'dancing':
      return (
        <svg viewBox="0 0 180 160" className={`${className} ${motionClass}`} aria-label="Dancing illustration">
          <defs>
            <radialGradient id="danceBg" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="100%" stopColor="#FDE68A" />
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="164" height="144" rx="28" fill="url(#danceBg)" />
          <ellipse cx="90" cy="138" rx="46" ry="8" fill="#F59E0B" opacity="0.3" />
          {/* Sparkles & Notes */}
          <circle cx="38" cy="40" r="4" fill="#EC4899" />
          <circle cx="144" cy="44" r="5" fill="#8B5CF6" />
          {/* Arms */}
          <path d="M72 86 Q48 64 42 48" stroke="#FDBA74" strokeWidth="9" fill="none" strokeLinecap="round" />
          <path d="M108 86 Q132 70 140 54" stroke="#FDBA74" strokeWidth="9" fill="none" strokeLinecap="round" />
          {/* Legs */}
          <path d="M80 112 L70 135" stroke="#FDBA74" strokeWidth="9" strokeLinecap="round" />
          <path d="M100 112 L116 132" stroke="#FDBA74" strokeWidth="9" strokeLinecap="round" />
          <ellipse cx="67" cy="137" rx="8" ry="4" fill="#EC4899" />
          <ellipse cx="119" cy="134" rx="8" ry="4" fill="#EC4899" />
          {/* Dress */}
          <path d="M74 82 L106 82 L122 116 L58 116 Z" fill="#EC4899" />
          <path d="M74 82 L106 82 L102 96 L78 96 Z" fill="#F472B6" />
          {/* Head */}
          <circle cx="90" cy="54" r="22" fill="#FDBA74" />
          <path d="M68 50 C68 30, 112 30, 112 50 C102 40, 78 40, 68 50 Z" fill="#451A03" />
          <circle cx="82" cy="54" r="2.8" fill="#1E293B" />
          <circle cx="98" cy="54" r="2.8" fill="#1E293B" />
          <path d="M84 62 Q90 68 96 62" stroke="#9F1239" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'swimming':
      return (
        <svg viewBox="0 0 180 160" className={`${className} ${motionClass}`} aria-label="Swimming illustration">
          <defs>
            <linearGradient id="swimBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="55%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="164" height="144" rx="28" fill="url(#swimBg)" />
          {/* Water waves back */}
          <path d="M8 94 Q32 84 56 94 T104 94 T152 94 L172 94 L172 152 L8 152 Z" fill="#0EA5E9" opacity="0.45" />
          {/* Swimmer */}
          <circle cx="72" cy="78" r="21" fill="#FDBA74" />
          {/* Swim cap */}
          <path d="M51 75 C51 54, 93 54, 93 75 Z" fill="#F97316" />
          {/* Goggles */}
          <rect x="57" y="72" width="13" height="9" rx="4" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
          <rect x="74" y="72" width="13" height="9" rx="4" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
          <path d="M67 87 Q73 92 79 87" stroke="#7C2D12" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Raised Swimming Arm */}
          <path d="M96 92 Q116 64 134 72" stroke="#FDBA74" strokeWidth="11" fill="none" strokeLinecap="round" />
          {/* Front waves */}
          <path d="M8 106 Q36 96 64 106 T120 106 T172 106 L172 126 Q172 152 144 152 L36 152 Q8 152 8 126 Z" fill="#0284C7" opacity="0.7" />
          <circle cx="142" cy="84" r="4" fill="#FFFFFF" opacity="0.8" />
          <circle cx="150" cy="74" r="3" fill="#FFFFFF" opacity="0.8" />
        </svg>
      );

    case 'cycling':
      return (
        <svg viewBox="0 0 180 160" className={`${className} ${motionClass}`} aria-label="Cycling illustration">
          <defs>
            <radialGradient id="cycleBg" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#D1FAE5" />
              <stop offset="100%" stopColor="#A7F3D0" />
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="164" height="144" rx="28" fill="url(#cycleBg)" />
          <path d="M8 128 L172 128 L172 136 Q172 152 144 152 L36 152 Q8 152 8 136 Z" fill="#6EE7B7" />
          {/* Bicycle Wheels */}
          <circle cx="54" cy="112" r="21" fill="none" stroke="#1E293B" strokeWidth="5" />
          <circle cx="54" cy="112" r="5" fill="#10B981" />
          <circle cx="128" cy="112" r="21" fill="none" stroke="#1E293B" strokeWidth="5" />
          <circle cx="128" cy="112" r="5" fill="#10B981" />
          {/* Frame */}
          <path d="M54 112 L84 82 L116 82 L128 112 M84 82 L90 112 L54 112" stroke="#10B981" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M116 82 L112 68 L124 68" stroke="#334155" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* Rider */}
          <path d="M82 58 L98 78 L88 104" stroke="#3B82F6" strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d="M90 64 L114 70" stroke="#FDBA74" strokeWidth="7" fill="none" strokeLinecap="round" />
          <circle cx="84" cy="42" r="14" fill="#FDBA74" />
          {/* Helmet */}
          <path d="M68 40 C68 23, 100 23, 100 40 Z" fill="#EF4444" />
          <circle cx="89" cy="43" r="2.2" fill="#1E293B" />
          <path d="M85 48 Q90 52 94 48" stroke="#7C2D12" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'drawing':
      return (
        <svg viewBox="0 0 180 160" className={`${className} ${motionClass}`} aria-label="Drawing illustration">
          <defs>
            <radialGradient id="drawBg" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#EDE9FE" />
              <stop offset="100%" stopColor="#DDD6FE" />
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="164" height="144" rx="28" fill="url(#drawBg)" />
          {/* Easel */}
          <line x1="72" y1="30" x2="54" y2="140" stroke="#92400E" strokeWidth="6" strokeLinecap="round" />
          <line x1="112" y1="30" x2="130" y2="140" stroke="#92400E" strokeWidth="6" strokeLinecap="round" />
          <rect x="52" y="34" width="80" height="68" rx="8" fill="#FFFFFF" stroke="#B45309" strokeWidth="4" />
          {/* Painted Picture on Canvas */}
          <circle cx="72" cy="54" r="9" fill="#FACC15" />
          <path d="M58 92 L78 66 L94 84 L108 70 L126 92 Z" fill="#34D399" />
          {/* Color Palette */}
          <ellipse cx="52" cy="112" rx="22" ry="15" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <circle cx="42" cy="108" r="4" fill="#EF4444" />
          <circle cx="54" cy="104" r="4" fill="#3B82F6" />
          <circle cx="63" cy="112" r="4" fill="#10B981" />
          {/* Pencil / Paintbrush */}
          <path d="M114 114 L144 82" stroke="#F97316" strokeWidth="7" strokeLinecap="round" />
          <path d="M108 120 L116 112" stroke="#7C3AED" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'playing-football':
      return (
        <svg viewBox="0 0 180 160" className={`${className} ${motionClass}`} aria-label="Playing football illustration">
          <defs>
            <linearGradient id="fbBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ECFCCB" />
              <stop offset="100%" stopColor="#BEF264" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="164" height="144" rx="28" fill="url(#fbBg)" />
          <path d="M8 118 L172 118 L172 132 Q172 152 144 152 L36 152 Q8 152 8 132 Z" fill="#4ADE80" />
          {/* Goal net hint */}
          <path d="M22 44 L22 118 M22 44 L54 44 L54 118" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* Kid Player */}
          <circle cx="80" cy="48" r="18" fill="#FDBA74" />
          <path d="M62 44 C64 26, 98 26, 98 44 C90 36, 70 36, 62 44 Z" fill="#1C1917" />
          <circle cx="74" cy="48" r="2.5" fill="#1E293B" />
          <circle cx="86" cy="48" r="2.5" fill="#1E293B" />
          <path d="M76 55 Q80 59 84 55" stroke="#7C2D12" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <rect x="66" y="66" width="28" height="32" rx="8" fill="#EF4444" />
          <path d="M74 98 L68 128" stroke="#1E3A8A" strokeWidth="10" strokeLinecap="round" />
          <path d="M88 98 L108 116" stroke="#1E3A8A" strokeWidth="10" strokeLinecap="round" />
          {/* Soccer ball */}
          <circle cx="128" cy="118" r="18" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
          <polygon points="128,108 135,114 132,123 124,123 121,114" fill="#1E293B" />
        </svg>
      );

    case 'playing-badminton':
      return (
        <svg viewBox="0 0 180 160" className={`${className} ${motionClass}`} aria-label="Playing badminton illustration">
          <defs>
            <radialGradient id="badBg" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#CCFBF1" />
              <stop offset="100%" stopColor="#99F6E4" />
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="164" height="144" rx="28" fill="url(#badBg)" />
          <ellipse cx="90" cy="136" rx="54" ry="8" fill="#14B8A6" opacity="0.3" />
          {/* Racket */}
          <ellipse cx="64" cy="68" rx="26" ry="32" transform="rotate(-24 64 68)" fill="#FFFFFF" fillOpacity="0.6" stroke="#0F766E" strokeWidth="5" />
          <line x1="50" y1="54" x2="78" y2="82" stroke="#0D9488" strokeWidth="1.5" opacity="0.5" />
          <line x1="42" y1="68" x2="86" y2="68" stroke="#0D9488" strokeWidth="1.5" opacity="0.5" />
          <line x1="64" y1="42" x2="64" y2="94" stroke="#0D9488" strokeWidth="1.5" opacity="0.5" />
          <line x1="78" y1="98" x2="94" y2="132" stroke="#0F766E" strokeWidth="7" strokeLinecap="round" />
          <line x1="88" y1="120" x2="96" y2="136" stroke="#F59E0B" strokeWidth="9" strokeLinecap="round" />
          {/* Shuttlecock */}
          <g className={animated ? 'animate-float-slow' : ''}>
            <polygon points="124,52 146,38 140,66" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <circle cx="122" cy="56" r="8" fill="#EF4444" />
            <circle cx="122" cy="56" r="6" fill="#FFFFFF" />
            <circle cx="122" cy="56" r="3" fill="#EF4444" />
          </g>
        </svg>
      );

    case 'cooking':
      return (
        <svg viewBox="0 0 180 160" className={`${className} ${motionClass}`} aria-label="Cooking illustration">
          <defs>
            <radialGradient id="cookBg" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#FFEDD5" />
              <stop offset="100%" stopColor="#FED7AA" />
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="164" height="144" rx="28" fill="url(#cookBg)" />
          {/* Chef Hat */}
          <path d="M68 42 C60 28, 78 20, 90 24 C102 20, 120 28, 112 42 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="70" y="40" width="40" height="10" rx="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          {/* Kid Chef */}
          <circle cx="90" cy="64" r="19" fill="#FDBA74" />
          <circle cx="83" cy="63" r="2.6" fill="#1E293B" />
          <circle cx="97" cy="63" r="2.6" fill="#1E293B" />
          <path d="M84 71 Q90 76 96 71" stroke="#9A3412" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          {/* Apron */}
          <path d="M64 134 L70 86 L110 86 L116 134 Z" fill="#F97316" />
          <rect x="76" y="92" width="28" height="34" rx="6" fill="#FFFFFF" />
          {/* Cooking Pot & Steam */}
          <rect x="64" y="106" width="52" height="28" rx="8" fill="#64748B" />
          <rect x="56" y="110" width="10" height="6" rx="3" fill="#334155" />
          <rect x="114" y="110" width="10" height="6" rx="3" fill="#334155" />
          <path d="M126 94 L112 108" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
          <path d="M80 98 Q84 90 80 84" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
          <path d="M98 98 Q102 90 98 84" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
        </svg>
      );

    case 'gardening':
      return (
        <svg viewBox="0 0 180 160" className={`${className} ${motionClass}`} aria-label="Gardening illustration">
          <defs>
            <linearGradient id="gardenBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCFCE7" />
              <stop offset="100%" stopColor="#BBF7D0" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="164" height="144" rx="28" fill="url(#gardenBg)" />
          {/* Soil patch */}
          <path d="M22 132 Q90 116 158 132 L158 144 Q90 152 22 144 Z" fill="#92400E" />
          {/* Flowers */}
          <line x1="60" y1="128" x2="60" y2="76" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="50" cy="104" rx="10" ry="5" transform="rotate(-25 50 104)" fill="#22C55E" />
          <circle cx="60" cy="64" r="10" fill="#FB7185" />
          <circle cx="50" cy="72" r="8" fill="#FB7185" />
          <circle cx="70" cy="72" r="8" fill="#FB7185" />
          <circle cx="60" cy="74" r="7" fill="#FACC15" />

          <line x1="94" y1="128" x2="94" y2="86" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          <circle cx="94" cy="78" r="12" fill="#A855F7" />
          <circle cx="94" cy="78" r="6" fill="#FDE047" />
          {/* Watering Can */}
          <rect x="114" y="64" width="34" height="28" rx="8" fill="#0EA5E9" />
          <path d="M148 70 Q158 70 158 80 Q158 88 148 88" stroke="#0284C7" strokeWidth="5" fill="none" />
          <path d="M114 78 L96 64" stroke="#0284C7" strokeWidth="7" strokeLinecap="round" />
          {/* Water droplets */}
          <circle cx="90" cy="74" r="2.5" fill="#38BDF8" />
          <circle cx="84" cy="82" r="2.5" fill="#38BDF8" />
          <circle cx="78" cy="90" r="2.5" fill="#38BDF8" />
        </svg>
      );
  }
}
