// Nhân vật thú cưng hoạt hình toàn thân (tay, chân, thân, đuôi, đầu, mắt có hồn & miệng cử động)

export function renderAnimatedPetSVG(companionId = 'robot', level = 1, { mood = 'happy', isSpeaking = false } = {}) {
  const palettes = {
    robot: {
      body: '#38bdf8', bodyDark: '#0284c7', belly: '#e0f2fe',
      head: '#7dd3fc', ear: '#f59e0b', limb: '#0369a1', cheek: '#fb7185',
      hasTail: false, earType: 'antenna'
    },
    monkey: {
      body: '#b45309', bodyDark: '#78350f', belly: '#fde68a',
      head: '#d97706', ear: '#fbbf24', limb: '#92400e', cheek: '#fda4af',
      hasTail: true, earType: 'round'
    },
    mouse: {
      body: '#94a3b8', bodyDark: '#64748b', belly: '#f1f5f9',
      head: '#cbd5e1', ear: '#fda4af', limb: '#64748b', cheek: '#fb7185',
      hasTail: true, earType: 'biground'
    },
    horse: {
      body: '#f472b6', bodyDark: '#db2777', belly: '#fce7f3',
      head: '#f9a8d4', ear: '#c084fc', limb: '#be185d', cheek: '#fb7185',
      hasTail: true, earType: 'pointed'
    },
    skeleton: {
      body: '#e2e8f0', bodyDark: '#94a3b8', belly: '#f8fafc',
      head: '#f1f5f9', ear: '#6366f1', limb: '#cbd5e1', cheek: '#a5b4fc',
      hasTail: false, earType: 'horns'
    }
  };

  const p = palettes[companionId] || palettes.robot;
  const lvl = Number(level) || 1;
  const pupilFill = mood === 'thinking' ? '#4338ca' : '#0f172a';

  const earSvg = p.earType === 'antenna' ? `
    <line x1="60" y1="22" x2="60" y2="9" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
    <circle cx="60" cy="7" r="5" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/>
    <rect x="26" y="34" width="7" height="16" rx="3.5" fill="${p.ear}" stroke="#0f172a" stroke-width="1.5"/>
    <rect x="87" y="34" width="7" height="16" rx="3.5" fill="${p.ear}" stroke="#0f172a" stroke-width="1.5"/>
  ` : p.earType === 'biground' ? `
    <circle cx="31" cy="24" r="13" fill="${p.head}" stroke="#334155" stroke-width="2"/>
    <circle cx="31" cy="24" r="8" fill="${p.ear}"/>
    <circle cx="89" cy="24" r="13" fill="${p.head}" stroke="#334155" stroke-width="2"/>
    <circle cx="89" cy="24" r="8" fill="${p.ear}"/>
  ` : p.earType === 'pointed' ? `
    <polygon points="34,26 42,8 50,23" fill="${p.head}" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="70,23 78,8 86,26" fill="${p.head}" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="55,20 60,5 65,20" fill="#fde047" stroke="#d97706" stroke-width="1.5"/>
  ` : p.earType === 'horns' ? `
    <path d="M 35 24 Q 26 10 38 14" fill="${p.ear}" stroke="#312e81" stroke-width="2"/>
    <path d="M 85 24 Q 94 10 82 14" fill="${p.ear}" stroke="#312e81" stroke-width="2"/>
  ` : `
    <circle cx="31" cy="36" r="9" fill="${p.head}" stroke="#334155" stroke-width="2"/>
    <circle cx="31" cy="36" r="5" fill="${p.ear}"/>
    <circle cx="89" cy="36" r="9" fill="${p.head}" stroke="#334155" stroke-width="2"/>
    <circle cx="89" cy="36" r="5" fill="${p.ear}"/>
  `;

  const levelFlair = lvl >= 3 ? `
    <polygon points="48,17 53,6 60,13 67,6 72,17" fill="#fbbf24" stroke="#b45309" stroke-width="1.5" stroke-linejoin="round"/>
  ` : lvl === 2 ? `
    <path d="M 37 64 Q 60 76 83 64 L 88 94 Q 60 88 32 94 Z" fill="#6366f1" opacity="0.25"/>
  ` : '';

  return `
    <svg viewBox="0 0 120 128" class="w-full h-full overflow-visible select-none ${isSpeaking ? 'pet-speaking' : ''}">
      <defs>
        <radialGradient id="petShadowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(15,23,42,0.25)"/>
          <stop offset="100%" stop-color="rgba(15,23,42,0)"/>
        </radialGradient>
      </defs>

      <!-- Ground Shadow -->
      <ellipse cx="60" cy="119" rx="34" ry="7" fill="url(#petShadowGrad)"/>

      <!-- Tail -->
      ${p.hasTail ? `
        <path class="pet-tail" d="M 80 90 Q 108 82 104 60 Q 102 52 95 55" fill="none" stroke="${p.bodyDark}" stroke-width="6" stroke-linecap="round"/>
      ` : ''}

      <!-- Legs & Feet -->
      <g class="pet-leg-left">
        <rect x="42" y="96" width="11" height="17" rx="5.5" fill="${p.limb}" stroke="#1e293b" stroke-width="2"/>
        <ellipse cx="46" cy="114" rx="9" ry="5" fill="${p.bodyDark}" stroke="#1e293b" stroke-width="2"/>
      </g>
      <g class="pet-leg-right">
        <rect x="67" y="96" width="11" height="17" rx="5.5" fill="${p.limb}" stroke="#1e293b" stroke-width="2"/>
        <ellipse cx="74" cy="114" rx="9" ry="5" fill="${p.bodyDark}" stroke="#1e293b" stroke-width="2"/>
      </g>

      <!-- Arms & Hands -->
      <g class="pet-arm-left">
        <path d="M 36 72 Q 18 76 16 62" fill="none" stroke="${p.limb}" stroke-width="10" stroke-linecap="round"/>
        <circle cx="16" cy="60" r="6" fill="${p.belly}" stroke="#1e293b" stroke-width="2"/>
      </g>
      <g class="pet-arm-right">
        <path d="M 84 72 Q 102 68 106 52" fill="none" stroke="${p.limb}" stroke-width="10" stroke-linecap="round"/>
        <circle cx="106" cy="50" r="6" fill="${p.belly}" stroke="#1e293b" stroke-width="2"/>
      </g>

      <!-- Torso / Body -->
      <ellipse cx="60" cy="84" rx="25" ry="21" fill="${p.body}" stroke="#1e293b" stroke-width="2.5"/>
      <ellipse cx="60" cy="86" rx="15" ry="13" fill="${p.belly}"/>
      ${companionId === 'robot' ? `
        <circle cx="60" cy="85" r="5" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/>
      ` : ''}

      <!-- Head + Soulful Face -->
      <g class="pet-head">
        ${earSvg}
        ${levelFlair}
        <rect x="31" y="20" width="58" height="47" rx="23" fill="${p.head}" stroke="#1e293b" stroke-width="2.5"/>
        <ellipse cx="60" cy="48" rx="22" ry="15" fill="${p.belly}" opacity="0.9"/>

        <!-- Rosy Cheeks -->
        <ellipse cx="39" cy="49" rx="4.5" ry="2.8" fill="${p.cheek}" opacity="0.65"/>
        <ellipse cx="81" cy="49" rx="4.5" ry="2.8" fill="${p.cheek}" opacity="0.65"/>

        <!-- Left Eye -->
        <g class="pet-eye-blink">
          <ellipse cx="47" cy="39" rx="7.5" ry="8.5" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <g id="petPupilLeft" style="transition: transform 0.08s ease-out;">
            <circle cx="47" cy="39" r="4.3" fill="${pupilFill}"/>
            <circle cx="48.8" cy="37" r="1.6" fill="#ffffff"/>
            ${isSpeaking ? '<circle cx="45.5" cy="41" r="1" fill="#fde047"/>' : ''}
          </g>
        </g>

        <!-- Right Eye -->
        <g class="pet-eye-blink">
          <ellipse cx="73" cy="39" rx="7.5" ry="8.5" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <g id="petPupilRight" style="transition: transform 0.08s ease-out;">
            <circle cx="73" cy="39" r="4.3" fill="${pupilFill}"/>
            <circle cx="74.8" cy="37" r="1.6" fill="#ffffff"/>
            ${isSpeaking ? '<circle cx="71.5" cy="41" r="1" fill="#fde047"/>' : ''}
          </g>
        </g>

        <!-- Eyebrows -->
        <path d="M 41 29 Q 47 26 53 29" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
        <path d="M 67 29 Q 73 26 79 29" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>

        <!-- Mouth -->
        ${isSpeaking ? `
          <ellipse cx="60" cy="54" rx="6" ry="4.5" fill="#e11d48" stroke="#0f172a" stroke-width="1.8"/>
          <ellipse cx="60" cy="55.5" rx="3" ry="1.8" fill="#fda4af"/>
        ` : mood === 'thinking' ? `
          <circle cx="62" cy="54" r="3" fill="#0f172a"/>
        ` : `
          <path d="M 52 52 Q 60 59 68 52" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
        `}
      </g>
    </svg>
  `;
}
