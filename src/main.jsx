import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const profile = {
  name: 'Bhuvanesh S',
  email: 'bbhuvanesh680@gmail.com',
  phone: '+919585678034',
  location: 'Hosur, Tamil Nadu, India',
  github: 'https://github.com/Bhuvanesh-hub07',
  linkedin: 'https://www.linkedin.com/in/bhuvanesh-s-5b6689296',
};

const projects = [
  {
    n: '01',
    title: 'Multiplier-Less 2-D DCT Architecture',
    shortTitle: 'Multiplier-Less 2-D DCT Architecture Using CSD Encoding',
    category: 'VLSI · RTL DESIGN',
    date: 'Jul 2026 — Present',
    description: 'A multiplier-less 2-D Discrete Cosine Transform architecture using CSD encoding to reduce hardware complexity and computational cost.',
    implementation: 'CSD encoding is used in the 2-D DCT architecture to reduce hardware complexity and computational cost.',
    tech: ['Verilog HDL', 'FPGA / RTL', 'CSD Encoding'],
    visual: 'dct',
    ongoing: true,
  },
  {
    n: '02',
    title: 'AI-Based Employee Wellness Platform',
    shortTitle: 'AI-Based Employee Wellness Management Platform',
    category: 'AI · NLP',
    date: 'Aug 2026',
    description: 'An AI-based platform exploring emotion analysis and personalized wellness recommendations with NLP and transformer models.',
    implementation: 'Explores emotion analysis and personalized wellness recommendations with NLP and transformer models.',
    tech: ['Python', 'BERT / DistilBERT', 'NLP', 'Machine Learning'],
    visual: 'wellness',
  },
  {
    n: '03',
    title: 'AquaVolt — Telemetry & Monitoring',
    shortTitle: 'AquaVolt IoT-Based Telemetry & Monitoring System',
    category: 'EMBEDDED · IoT',
    date: 'Feb 2026',
    description: 'An IoT system for real-time water and energy monitoring using sensor inputs and cloud dashboards for telemetry and usage awareness.',
    implementation: 'Uses sensor inputs and cloud dashboards for real-time water and energy telemetry and usage awareness.',
    tech: ['ESP32', 'ACS712', 'YF-S201', 'SEN18', 'DHT11', 'Blynk', 'ThingSpeak'],
    visual: 'aquavolt',
    featured: true,
  },
  {
    n: '04',
    title: 'AI-Based Disease Detection Using CNN',
    shortTitle: 'Brain Tumor Detection using CNN',
    category: 'AI · COMPUTER VISION',
    date: 'Oct 2025',
    description: 'A CNN-based medical image classification project covering brain tumor and bone fracture detection, with model validation.',
    implementation: 'Applies CNN-based medical image classification to brain tumor and bone fracture detection, with model validation.',
    tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV'],
    visual: 'vision',
  },
  {
    n: '05',
    title: 'Smart Agriculture Monitoring',
    shortTitle: 'Smart Agriculture Monitoring System',
    category: 'EMBEDDED · IoT',
    date: 'Dec 2025',
    description: 'An ESP32-based monitoring system for soil nutrients, rainfall, temperature, and humidity to support data-informed agriculture.',
    implementation: 'Uses an ESP32-based monitoring system for soil nutrients, rainfall, temperature, and humidity.',
    tech: ['ESP32', 'Arduino IDE', 'NPK Sensor', 'Rain Sensor', 'DHT11'],
    visual: 'agriculture',
  },
  {
    n: '06',
    title: 'NICU Vital Signs Monitoring',
    shortTitle: 'NICU Vital Signs Monitoring System',
    category: 'HEALTH TECH · EMBEDDED',
    date: 'Aug 2025',
    description: 'A prototype for monitoring temperature and pulse / SpO₂ using sensors and GSM-based alerts. This is an academic prototype, not a certified medical device.',
    implementation: 'Uses sensors to monitor temperature and pulse / SpO₂, with GSM-based alerts. This is an academic prototype, not a certified medical device.',
    tech: ['Arduino Uno', 'DS18B20', 'MAX30102', 'SIM800L', 'ThingSpeak'],
    visual: 'nicu',
  },
];

const experience = [
  {
    role: 'Engineering Intern',
    company: 'Titan Watches Pvt. Ltd. · Hosur',
    period: 'Jul 2025 — Dec 2025',
    details: 'Gained exposure to electronics assembly, automated testing, quality inspection, precision measurement, and manufacturing quality practices.',
    phase: 'Phase I · Foundation',
  },
  {
    role: 'Embedded Systems Intern',
    company: 'ISM University of Skills · Bengaluru',
    period: 'Apr 2026 — May 2026',
    details: 'Developed Embedded C applications, interfaced sensors, and practiced circuit simulation, debugging, and hardware–software integration.',
    phase: 'Phase II · Engineering',
  },
  {
    role: 'Quality Control Intern',
    company: 'Enercon Asia Pacific Systems Pvt. Ltd. · Hosur',
    period: 'Jun 2026 — Jul 2026',
    details: 'Supported quality inspection and electrical testing of transformers, motors, PCBs, relays, sensors, and control components.',
    phase: 'Phase II · Engineering',
  },
  {
    role: 'AI/ML Intern',
    company: 'Infosys Springboard · Internship 7.0',
    period: 'Aug 2026 — Present',
    details: 'Hands-on work with AI/ML, NLP, transformer models, Python-based model development, testing, evaluation, and documentation.',
    current: true,
    phase: 'Phase III · Intelligence',
  },
];

const achievements = [
  {
    mark: '01',
    rank: '1ST PLACE',
    title: 'Brain Tumor Detection using CNN',
    detail: 'VELONIX 2K25 · Er. Perumal Manimekalai College of Engineering · 2025',
  },
  {
    mark: '02',
    rank: '1ST PLACE',
    title: 'Wireless Electricity',
    detail: 'National Level Symposium · PSV College of Engineering, Krishnagiri · 2025',
  },
  {
    mark: '03',
    rank: '2ND PLACE',
    title: 'AI-Powered Image Processing',
    detail: 'PRAGYA 2K24 · R.P. Sarathy Institute of Technology, Salem · 2024',
  },
  {
    mark: '04',
    rank: '1ST PLACE',
    title: 'AquaVolt: Telemetry & Monitoring',
    detail: 'Reviva’26 · Government College of Engineering, Bargur · 2026',
  },
  {
    mark: '05',
    rank: '2ND PLACE',
    title: 'AquaVolt: Telemetry & Monitoring',
    detail: 'National Level Symposium · Paavai Engineering College, Namakkal · 2026',
  },
  {
    mark: '06',
    rank: 'PARTICIPANT',
    title: 'TN-IMPACT Hackathon',
    detail: 'AquaVolt: Telemetry & Monitoring System · SONA College of Technology, Salem · 2026',
  },
];

const coCurricularActivities = [
  { mark: '01', title: 'Google Student Ambassador', detail: '2026' },
  { mark: '02', title: 'President', detail: 'Maths Club, PMC Tech' },
  { mark: '03', title: 'National Entrepreneurship Challenge', detail: 'IIT Bombay · 2024' },
];

const skills = [
  'Embedded Systems',
  'IoT',
  'ESP32',
  'Arduino',
  'Verilog HDL',
  'Python',
  'AI/ML',
  'CNN',
  'Communication Systems',
];

const skillGroups = [
  { title: 'Embedded Systems', mark: '01', items: ['Embedded C', 'Arduino UNO', '8051'] },
  { title: 'VLSI & Digital Design', mark: '02', items: ['Verilog HDL', 'FPGA / RTL', 'PLC / SCADA'] },
  { title: 'AI / Machine Learning', mark: '03', items: ['TensorFlow', 'CNN', 'NLP', 'BERT / DistilBERT', 'Machine Learning'] },
  { title: 'Programming', mark: '04', items: ['Python', 'C / C++'] },
  { title: 'IoT & Hardware', mark: '05', items: ['ESP32', 'MQTT concepts', 'Blynk', 'ThingSpeak', 'Sensor interfacing', 'Hardware debugging'] },
  { title: 'Tools & Simulation', mark: '06', items: ['Git / GitHub', 'VS Code', 'Proteus', 'Tinkercad'] },
  { title: 'Communication Systems', mark: '07', items: ['Communication Systems', 'Wireless communication', 'Networking'] },
];

function ProjectVisual({ type, title }) {
  return (
    <div className={`project-visual project-visual-${type}`} aria-hidden="true">
      <svg viewBox="0 0 520 300">
        <title>{title} technical illustration</title>
        <path className="visual-rule" d="M24 42H496M24 258H496" />
        <text className="visual-label" x="28" y="30">ENGINEERING NOTE / {type.toUpperCase()}</text>
        <text className="visual-index" x="464" y="280">{type === 'dct' ? '01' : type === 'wellness' ? '02' : type === 'aquavolt' ? '03' : type === 'vision' ? '04' : type === 'agriculture' ? '05' : '06'}</text>
        {type === 'dct' && (
          <>
            <text className="visual-data" x="34" y="76">2D DCT</text>
            <text className="visual-small" x="34" y="96">CSD ENCODING</text>
            {Array.from({ length: 64 }, (_, i) => {
              const x = 186 + (i % 8) * 27;
              const y = 72 + Math.floor(i / 8) * 22;
              return <rect className={i % 9 === 0 || i === 1 ? 'matrix-cell matrix-cell-active' : 'matrix-cell'} key={i} x={x} y={y} width="16" height="13" />;
            })}
            <path className="visual-accent-line" d="M42 136H139M42 144H113M42 152H126" />
            <text className="visual-small" x="34" y="192">LOW-COMPLEXITY</text>
            <text className="visual-data" x="34" y="218">MULTIPLIER-FREE</text>
          </>
        )}
        {type === 'wellness' && (
          <>
            <text className="visual-small" x="36" y="78">LANGUAGE INPUT</text>
            <path className="visual-muted-line" d="M36 99H154M36 111H129M36 123H144" />
            <path className="visual-accent-line" d="M175 110H222M211 100L222 110L211 120" />
            <rect className="visual-panel" x="238" y="66" width="236" height="142" />
            <text className="visual-small" x="256" y="91">EMOTION ANALYSIS</text>
            <path className="visual-wave" d="M256 140C269 140 269 113 282 113S295 161 308 161S321 128 334 128S347 150 360 150S373 120 386 120S399 143 412 143S425 132 438 132" />
            <text className="visual-data" x="256" y="185">NLP → PERSONALIZED SUPPORT</text>
          </>
        )}
        {type === 'aquavolt' && (
          <>
            <rect className="visual-panel" x="35" y="62" width="450" height="166" />
            <text className="visual-small" x="54" y="87">AQUAVOLT / LIVE TELEMETRY</text>
            <text className="visual-small" x="54" y="122">WATER FLOW</text>
            <path className="visual-wave" d="M166 118H211L221 104L235 137L251 111L267 119H452" />
            <text className="visual-small" x="54" y="164">ENERGY USE</text>
            <path className="visual-accent-line" d="M166 160H203L215 151L229 174L244 143L260 161H452" />
            <path className="visual-muted-line" d="M54 190H452" />
            <circle className="visual-node" cx="452" cy="118" r="4" />
            <circle className="visual-node" cx="452" cy="160" r="4" />
            <text className="visual-small" x="54" y="214">ESP32 · CLOUD DASHBOARD</text>
          </>
        )}
        {type === 'vision' && (
          <>
            <text className="visual-small" x="35" y="78">IMAGE CLASSIFICATION</text>
            <rect className="visual-panel" x="36" y="91" width="173" height="123" />
            {Array.from({ length: 36 }, (_, i) => {
              const row = Math.floor(i / 6);
              const col = i % 6;
              const active = (row === 1 && col > 1 && col < 5) || (row === 2 && col > 0 && col < 5) || (row === 3 && col > 1 && col < 4);
              return <rect className={active ? 'scan-cell scan-cell-active' : 'scan-cell'} key={i} x={54 + col * 23} y={107 + row * 16} width="13" height="9" />;
            })}
            <path className="visual-accent-line" d="M232 129H279M268 119L279 129L268 139" />
            <text className="visual-small" x="303" y="112">CNN MODEL</text>
            <text className="visual-data" x="303" y="140">BRAIN TUMOR</text>
            <text className="visual-data" x="303" y="162">BONE FRACTURE</text>
            <path className="visual-muted-line" d="M303 180H464M303 190H425" />
          </>
        )}
        {type === 'agriculture' && (
          <>
            <path className="visual-muted-line" d="M40 204H476" />
            <path className="visual-plant" d="M124 204V145M124 171C108 164 101 153 101 142C113 144 123 151 124 163M124 183C140 176 147 165 147 154C135 156 125 163 124 175" />
            <path className="visual-plant" d="M282 204V131M282 160C263 150 257 138 259 125C273 129 281 137 282 151M282 176C301 166 307 153 305 141C291 145 283 153 282 167" />
            <path className="visual-accent-line" d="M60 221H440" />
            <circle className="visual-node" cx="124" cy="122" r="5" />
            <circle className="visual-node" cx="282" cy="110" r="5" />
            <circle className="visual-node" cx="418" cy="153" r="5" />
            <path className="visual-muted-line" d="M124 122V101H418V153M282 110V101" />
            <text className="visual-small" x="337" y="125">ESP32 SENSOR NETWORK</text>
            <text className="visual-data" x="337" y="184">SOIL · RAIN · CLIMATE</text>
          </>
        )}
        {type === 'nicu' && (
          <>
            <rect className="visual-panel" x="35" y="65" width="450" height="159" />
            <text className="visual-small" x="54" y="92">VITALS / ACADEMIC PROTOTYPE</text>
            <text className="visual-data" x="54" y="128">PULSE</text>
            <text className="visual-data" x="54" y="164">SpO₂</text>
            <path className="visual-wave" d="M136 123H183L193 112L207 140L223 97L240 123H448" />
            <path className="visual-accent-line" d="M136 159H208L220 151L231 168L242 147L255 159H448" />
            <text className="visual-small" x="54" y="198">TEMPERATURE · GSM ALERTS</text>
          </>
        )}
      </svg>
    </div>
  );
}

function Icon({ name }) {
  if (name === 'play') {
    return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5 12 8l-7 4.5z" fill="currentColor" /></svg>;
  }
  if (name === 'close') {
    return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" /></svg>;
  }
  if (name === 'download') {
    return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.75v8.5m0 0 3-3m-3 3-3-3M2.5 10.75v2.75h11v-2.75" /></svg>;
  }
  if (name === 'left' || name === 'right') {
    return <svg viewBox="0 0 16 16" aria-hidden="true"><path d={name === 'left' ? 'm10 3-5 5 5 5' : 'm6 3 5 5-5 5'} /></svg>;
  }
  return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8m-3-3 3 3-3 3" /></svg>;
}

function TemporalTreeBackground({ treeRef }) {
  return (
    <svg
      className="temporal-tree"
      ref={treeRef}
      viewBox="0 0 1440 5200"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="tree-gradient" x1="0" y1="1" x2="0.8" y2="0">
          <stop offset="0" stopColor="#9a80b7" />
          <stop offset=".48" stopColor="#7047a8" />
          <stop offset="1" stopColor="#c0a3e6" />
        </linearGradient>
        <radialGradient id="tree-aura">
          <stop offset="0" stopColor="#563577" stopOpacity=".25" />
          <stop offset="1" stopColor="#100d17" stopOpacity="0" />
        </radialGradient>
        <filter id="tree-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <ellipse cx="720" cy="2540" rx="510" ry="2500" fill="url(#tree-aura)" />
      <g className="tree-branches" fill="none" stroke="url(#tree-gradient)" strokeLinecap="round" filter="url(#tree-glow)">
        <path className="tree-trunk" pathLength="1" d="M720 5200 C698 4600 755 4170 717 3600 C681 3000 770 2570 720 2070 C674 1540 759 1000 713 0" />
        <path className="tree-branch" pathLength="1" d="M720 4650 C570 4530 485 4380 262 4315 C181 4291 116 4250 38 4165" />
        <path className="tree-branch" pathLength="1" d="M720 4410 C874 4310 963 4160 1191 4110 C1270 4092 1340 4025 1410 3942" />
        <path className="tree-branch" pathLength="1" d="M711 3920 C562 3847 451 3690 294 3655 C202 3634 139 3562 72 3464" />
        <path className="tree-branch" pathLength="1" d="M722 3620 C881 3530 1002 3378 1172 3343 C1266 3324 1328 3241 1403 3150" />
        <path className="tree-branch" pathLength="1" d="M714 3092 C550 2990 478 2834 277 2777 C191 2753 109 2688 31 2580" />
        <path className="tree-branch" pathLength="1" d="M728 2760 C898 2667 1007 2521 1192 2480 C1271 2462 1349 2398 1410 2314" />
        <path className="tree-branch" pathLength="1" d="M713 2215 C564 2130 461 1980 277 1939 C185 1919 115 1842 39 1750" />
        <path className="tree-branch" pathLength="1" d="M726 1890 C873 1801 991 1655 1192 1603 C1281 1580 1349 1502 1415 1414" />
        <path className="tree-branch" pathLength="1" d="M713 1350 C551 1243 465 1115 282 1061 C188 1033 120 966 48 868" />
        <path className="tree-branch" pathLength="1" d="M722 1014 C884 932 985 772 1173 738 C1277 719 1344 641 1402 554" />
        <path className="tree-branch" pathLength="1" d="M714 500 C578 423 491 296 333 250 C229 220 157 164 93 86" />
        <path className="tree-branch" pathLength="1" d="M719 0 C865 87 963 180 1111 219 C1228 250 1294 317 1366 401" />
      </g>
      <g className="tree-particles" fill="#d1c2e7">
        <circle r="4"><animateMotion dur="11s" repeatCount="indefinite" path="M720 4650 C570 4530 485 4380 262 4315 C181 4291 116 4250 38 4165" /></circle>
        <circle r="3"><animateMotion dur="13s" begin="-6s" repeatCount="indefinite" path="M722 3620 C881 3530 1002 3378 1172 3343 C1266 3324 1328 3241 1403 3150" /></circle>
        <circle r="3.5"><animateMotion dur="15s" begin="-8s" repeatCount="indefinite" path="M713 2215 C564 2130 461 1980 277 1939 C185 1919 115 1842 39 1750" /></circle>
        <circle r="3"><animateMotion dur="12s" begin="-3s" repeatCount="indefinite" path="M726 1890 C873 1801 991 1655 1192 1603 C1281 1580 1349 1502 1415 1414" /></circle>
        <circle r="3.5"><animateMotion dur="14s" begin="-10s" repeatCount="indefinite" path="M714 500 C578 423 491 296 333 250 C229 220 157 164 93 86" /></circle>
        <circle r="3"><animateMotion dur="16s" begin="-5s" repeatCount="indefinite" path="M719 0 C865 87 963 180 1111 219 C1228 250 1294 317 1366 401" /></circle>
      </g>
    </svg>
  );
}

function LaboratoryBackdrop() {
  return (
    <div className="hero-lab-scene" aria-hidden="true">
      <svg viewBox="0 0 1600 850" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <radialGradient id="lab-atmosphere">
            <stop offset="0" stopColor="#492f6e" stopOpacity=".6" />
            <stop offset="1" stopColor="#08080c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lab-screen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#21172e" stopOpacity=".34" />
            <stop offset="1" stopColor="#100d16" stopOpacity=".12" />
          </linearGradient>
          <filter id="lab-soft-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <rect width="1600" height="850" fill="#08080c" />
        <ellipse cx="1040" cy="374" rx="690" ry="540" fill="url(#lab-atmosphere)" />
        <g fill="none" stroke="#694a88" strokeOpacity=".24">
          <path d="M0 95h220l50 44h235M1600 105h-245l-60 48h-190" />
          <path d="M0 648h282l80-88h154M1600 656h-310l-88-96h-95" />
          <path d="M85 0v124m25-124v84m1290-84v112m25-112v74" />
          <path d="M0 730 295 600m1305 130-295-130M490 850l135-236m350 236L840 614" />
          <path d="M190 0 90 340v230m1310-570 110 340v230" />
        </g>
        <g fill="url(#lab-screen)" stroke="#9c74cd" strokeOpacity=".37">
          <path d="M85 205h323l-24 203H61z" />
          <path d="M1210 185h315l27 208h-327z" />
          <path d="M119 435h225l-13 107H106z" />
          <path d="M1278 425h205l14 117h-205z" />
        </g>
        <g fill="none" stroke="#b899e3" strokeOpacity=".6" strokeWidth="1.5">
          <path d="M100 237h126m-126 14h82m-82 14h104m-104 82h279" />
          <path d="m108 376 30-28 25 10 26-44 31 16 32-34 25 21 41-53" />
          <path d="M1230 219h210m-210 14h145m-145 14h176m-176 114h246" />
          <path d="m1235 354 39-22 26 9 31-47 32 17 26-33 42 13 39-44" />
          <path d="M128 467h176m-176 17h131m-131 17h153M1294 458h165m-165 17h132m-132 17h147" />
        </g>
        <g fill="none" stroke="#b899e3" strokeOpacity=".42">
          <path d="M550 154h184l33 33v143H550zM567 174h150v110H567z" />
          <path d="M585 251h114m-114 14h82m-82 14h103" />
          <path d="M920 150h164v151H920zM941 171h122v81H941z" />
          <path d="m951 236 28-32 24 16 23-25 28 17" />
          <circle cx="646" cy="225" r="48" strokeDasharray="3 7" />
          <circle cx="1002" cy="211" r="59" strokeDasharray="2 8" />
          <path d="M730 420h141m-115 18h90m-68 18h46M770 456v83m61-83v83" />
        </g>
        <g fill="#c5ace9" opacity=".8">
          <circle cx="109" cy="236" r="2" /><circle cx="1490" cy="219" r="2" />
          <circle cx="567" cy="174" r="2" /><circle cx="1063" cy="171" r="2" />
          <circle cx="646" cy="225" r="2.5" /><circle cx="1002" cy="211" r="2.5" />
        </g>
        <path d="M0 718h1600" stroke="#8467ab" strokeOpacity=".2" />
        <path d="M430 850 700 637h200l270 213" fill="none" stroke="#74538f" strokeOpacity=".14" />
        <path d="M800 620v230" stroke="#c8a9ee" strokeOpacity=".36" filter="url(#lab-soft-glow)" />
      </svg>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isEntering, setIsEntering] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [selectedProject, setSelectedProject] = useState(null);
  const carouselRefs = useRef({});
  const treeRef = useRef(null);
  const modalCloseRef = useRef(null);
  const returnFocusRef = useRef(null);
  useEffect(() => {
    let frame = 0;
    const updateScrollState = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const scrolled = window.scrollY > 24;
        setIsScrolled((current) => current === scrolled ? current : scrolled);
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight)) : 0;
        treeRef.current?.querySelectorAll('[pathLength="1"]').forEach((path) => {
          path.style.strokeDashoffset = String(.15 * (1 - progress));
          path.style.opacity = String(.65 + progress * .22);
        });
      });
    };
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!isEntering) return undefined;
    const timer = window.setTimeout(() => setIsEntering(false), 1500);
    return () => window.clearTimeout(timer);
  }, [isEntering]);

  useEffect(() => {
    const targets = document.querySelectorAll('main > section[id], #education');
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const active = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (active) setActiveSection(active.target.id);
    }, { threshold: [0.2, 0.45, 0.7], rootMargin: '-15% 0px -35% 0px' });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  function scrollCarousel(id, direction) {
    const carousel = carouselRefs.current[id];
    if (!carousel) return;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    carousel.scrollBy({ left: direction * Math.max(carousel.clientWidth * 0.78, 280), behavior });
  }

  function openProject(project) {
    returnFocusRef.current = document.activeElement;
    setSelectedProject(project);
  }

  function closeProject() {
    setSelectedProject(null);
    window.requestAnimationFrame(() => returnFocusRef.current?.focus());
  }

  return (
    <div className={`portfolio-app${isEntering ? ' is-entering' : ''}`}>
      <TemporalTreeBackground treeRef={treeRef} />
      {isEntering && <div className="entry-curtain" aria-hidden="true"><span className="entry-portal" /></div>}
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <a className="brand" href="#home" aria-label="Bhuvanesh S home">
          <span className="brand-mark"><img src={`${import.meta.env.BASE_URL}panther-logo.png`} alt="" /></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span />
        </button>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} id="primary-navigation" aria-label="Main navigation">
          <a className={activeSection === 'home' ? 'is-active' : ''} href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a className={activeSection === 'about' ? 'is-active' : ''} href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className={activeSection === 'projects' ? 'is-active' : ''} href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a className={activeSection === 'skills' ? 'is-active' : ''} href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a className={activeSection === 'experience' ? 'is-active' : ''} href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a className={activeSection === 'education' ? 'is-active' : ''} href="#education" onClick={() => setMenuOpen(false)}>Education</a>
          <a className={activeSection === 'achievements' ? 'is-active' : ''} href="#achievements" onClick={() => setMenuOpen(false)}>Achievements</a>
          <a className={activeSection === 'contact' ? 'is-active' : ''} href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero-billboard" id="home">
          <LaboratoryBackdrop />
          <div className="hero-photo" aria-label="Profile portrait">
            <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Bhuvanesh S" />
            <span className="portrait-scan" aria-hidden="true" />
          </div>
          <div className="hero-content">
            <p className="hero-kicker"><span className="status-light" /> ELECTRONICS & COMMUNICATION ENGINEERING</p>
            <h1 className="hero-name">{profile.name}</h1>
            <p className="hero-profession">Electronics & Communication Engineering Student</p>
            <h2>Building intelligent systems.</h2>
            <p className="hero-description">
              Electronics & Communication Engineering student exploring Embedded Systems, IoT, VLSI, and AI/ML—building practical prototypes at the intersection of hardware and intelligence.
            </p>
            <div className="hero-actions">
              <a className="action-button action-primary" href="#projects"><Icon name="play" /> View Projects</a>
              <a className="action-button action-secondary resume-download" href={`${import.meta.env.BASE_URL}resume.pdf`} download="Bhuvanesh-S-Resume.pdf"><Icon name="download" /> Download Resume</a>
              <a className="action-button action-contact" href="#contact">Contact Me <Icon name="arrow" /></a>
            </div>
            <div className="hero-tags">
              <span>Embedded Systems</span><i>·</i><span>IoT</span><i>·</i><span>VLSI</span><i>·</i><span>AI / ML</span>
            </div>
          </div>
          <a className="billboard-scroll" href="#projects" aria-label="Scroll to projects"><span /> Explore portfolio</a>
        </section>

        <section className="content-section about-section" id="about">
          <div className="section-intro reveal">
            <p className="section-eyebrow">ABOUT</p>
            <h2>Curiosity, made practical.</h2>
          </div>
          <div className="about-layout reveal">
            <div className="about-copy">
              <p>I’m pursuing a <strong>B.E. in Electronics & Communication Engineering</strong> at Er. Perumal Manimekalai College of Engineering, Hosur. My interests span microcontrollers and sensor interfaces to digital architectures and machine-learning applications.</p>
              <p>Through academic projects and industrial internships, I’ve explored prototype development, hardware debugging, quality inspection, and model development. I’m keen to keep learning, collaborate with engineering teams, and contribute to solutions that solve real problems.</p>
            </div>
            <div className="about-stats">
              <div><strong>06<span>+</span></strong><span>Projects documented</span></div>
              <div><strong>04</strong><span>Internship experiences</span></div>
              <div><strong>07.85</strong><span>CGPA out of 10</span></div>
            </div>
          </div>
        </section>

        <section className="content-section education-section" id="education">
          <div className="section-intro reveal">
            <p className="section-eyebrow">EDUCATION & PROFESSIONAL TRAINING</p>
            <h2>Education</h2>
          </div>
          <div className="education-records">
            <article className="education-record reveal">
              <strong>B.E. Electronics & Communication Engineering</strong>
              <span>Er. Perumal Manimekalai College of Engineering · Hosur, Tamil Nadu</span>
              <span className="education-date">2023 — 2027 · EXPECTED</span>
            </article>
            <article className="education-record reveal">
              <span className="education-kind">PROFESSIONAL TRAINING</span>
              <strong>Graduate Trainee (GTE)</strong>
              <span>Bajaj Engineering Skill Training · PES University, Bangalore</span>
              <span>Field: E-Mobility</span>
            </article>
          </div>
        </section>

        <section className="content-section project-section" id="projects">
          <CarouselHeader title="Projects" subtitle="Selected engineering projects" id="trending" onScroll={scrollCarousel} />
          <div className="carousel-track dossier-track" ref={(node) => { carouselRefs.current.trending = node; }} aria-label="Projects">
            {projects.map((project, index) => (
              <button
                type="button"
                className={`title-card dossier-card${project.featured ? ' featured-poster' : ''}`}
                key={project.n}
                onClick={() => openProject(project)}
                aria-label={`View project details: ${project.shortTitle}`}
                style={{ '--card-index': index }}
              >
                <span className="poster-topline"><span>PROJECT · {project.n}</span><span>{project.ongoing ? 'ONGOING' : 'COMPLETED'}</span></span>
                <ProjectVisual type={project.visual} title={project.title} />
                <span className="card-open"><Icon name="play" /></span>
                <span className="card-caption">
                  <span className="card-category">{project.category}</span>
                  <strong>{project.shortTitle}</strong>
                  <span className="poster-details">
                    <span className="poster-description">{project.description}</span>
                    <span className="poster-tech">{project.tech.slice(0, 4).join(' · ')}</span>
                    <span className="poster-action">View project details <Icon name="arrow" /></span>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="section-intro reveal">
            <p className="section-eyebrow">TECHNICAL AREAS</p>
            <h2>Skills</h2>
          </div>
          <div className="skill-ribbon reveal">
            {skills.map((skill, index) => <span className="skill-pill" key={skill} style={{ '--skill-index': index }}>{skill}</span>)}
          </div>
          <div className="skill-details">
            {skillGroups.map((group, index) => (
              <article className="skill-detail reveal" key={group.title} style={{ '--reveal-delay': `${index * 70}ms` }}>
                <span className="detail-index">{group.mark}</span>
                <span className="skill-emblem" aria-hidden="true">{group.mark}</span>
                <h3>{group.title}</h3>
                <ul className="skill-tags" aria-label={`${group.title} skills`}>
                  {group.items.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section journey-section" id="experience">
          <div className="carousel-heading reveal">
            <div><p className="section-eyebrow">INTERNSHIPS & PROFESSIONAL EXPERIENCE</p><h2>Experience</h2></div>
          </div>
          <div className="mission-timeline" aria-label="Professional experience timeline">
            {experience.map((item, index) => (
              <article className="mission-record reveal" key={item.company} style={{ '--reveal-delay': `${index * 70}ms` }}>
                <span className="mission-marker" aria-hidden="true" />
                <div className="mission-stamp"><span>EXPERIENCE</span><strong>0{index + 1}</strong></div>
                <div className="mission-copy">
                  {item.period && <div className="mission-meta"><time>{item.period}</time></div>}
                  {item.current && <span className="current-marker">CURRENT</span>}
                  <h3>{item.role}</h3>
                  <p className="journey-company">{item.company}</p>
                  <p className="journey-details">{item.details}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section awards-section" id="achievements">
          <div className="section-intro reveal">
            <p className="section-eyebrow">RECOGNITION & STUDENT LEADERSHIP</p>
            <h2>Achievements</h2>
          </div>
          <div className="awards-list">
            {achievements.map((item, index) => (
              <article className="award-row reveal" key={item.mark} style={{ '--reveal-delay': `${index * 55}ms` }}>
                <span className="milestone-marker">{item.mark}</span>
                <div className="award-copy">
                  <div className="award-title-line">
                    <h3>{item.title}</h3>
                    <span className="achievement-stamp">{item.rank}</span>
                  </div>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="beyond-strip reveal">
            <div className="activities-heading">
              <p className="section-eyebrow">CO-CURRICULAR ACTIVITIES</p>
              <h3>Beyond the classroom</h3>
            </div>
            <div className="activity-list">
              {coCurricularActivities.map((activity) => (
                <article className="award-row activity-row" key={activity.mark}>
                  <span className="milestone-marker" aria-hidden="true">{activity.mark}</span>
                  <div className="award-copy">
                    <div className="award-title-line">
                      <h3>{activity.title}</h3>
                      <span className="achievement-stamp">ACTIVITY</span>
                    </div>
                    <p>{activity.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section content-section" id="contact">
          <div className="contact-main reveal">
            <p className="section-eyebrow">CONTACT</p>
            <h2>Ready to build something extraordinary?</h2>
            <p>Open to internships, entry-level opportunities, project collaborations, and conversations about embedded systems and AI.</p>
            <a className="contact-email" href={`mailto:${profile.email}`} aria-label="Send email">Mail<Icon name="arrow" /></a>
          </div>
          <div className="contact-links reveal">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="arrow" /></a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub <Icon name="arrow" /></a>
            <a href={`tel:${profile.phone}`} aria-label="Call phone">Phone</a>
            <a className="resume-download" href={`${import.meta.env.BASE_URL}resume.pdf`} download="Bhuvanesh-S-Resume.pdf"><Icon name="download" /> Download Resume</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home"><span className="brand-mark"><img src={`${import.meta.env.BASE_URL}panther-logo.png`} alt="" /></span><span className="brand-name">BHUVANESH S</span></a>
        <span>Electronics & Communication Engineering · Hosur, India</span>
        <a href="#home">Back to top ↑</a>
      </footer>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={closeProject}
          closeRef={modalCloseRef}
        />
      )}
    </div>
  );
}

function CarouselHeader({ title, subtitle, id, onScroll }) {
  return (
    <div className="carousel-heading reveal">
      <div><p className="section-eyebrow">{subtitle}</p><h2>{title}</h2></div>
      <div className="carousel-controls">
        <button type="button" aria-label={`Scroll ${title} left`} onClick={() => onScroll(id, -1)}><Icon name="left" /></button>
        <button type="button" aria-label={`Scroll ${title} right`} onClick={() => onScroll(id, 1)}><Icon name="right" /></button>
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose, closeRef }) {
  const modalRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab') {
        const focusable = modalRef.current?.querySelectorAll('button, a[href]');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={modalRef}>
        <button className="modal-close" type="button" onClick={onClose} ref={closeRef} aria-label="Close project details"><Icon name="close" /></button>
        <ProjectVisual type={project.visual} title={project.title} />
        <div className="modal-content">
          <p className="section-eyebrow">PROJECT DETAILS · {project.date}</p>
          <h2 id="modal-title">{project.shortTitle}</h2>
          <div className="modal-section"><span>OVERVIEW</span><p>{project.description}</p></div>
          <div className="modal-section"><span>IMPLEMENTATION</span><p>{project.implementation}</p></div>
          <div className="modal-section modal-tech"><span>TECHNOLOGIES</span><p>{project.tech.join(' · ')}</p></div>
          <div className="modal-section modal-results">
            <span>RESULTS</span>
            <p>No measured results are listed in the supplied project details.</p>
          </div>
          <a className="action-button action-primary modal-github" href={profile.github} target="_blank" rel="noreferrer">View GitHub profile <Icon name="arrow" /></a>
        </div>
      </section>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
