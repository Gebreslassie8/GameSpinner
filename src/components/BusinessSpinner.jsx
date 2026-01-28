// BusinessSpinner.jsx
import { useState, useRef, useEffect } from 'react';
import useSound from 'use-sound';
import confetti from 'canvas-confetti';
import { Sparkles, Trophy, Plus, AlertCircle } from 'lucide-react';

const BusinessSpinner = () => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState(null);
  const [options, setOptions] = useState([
    "Hot 🍔", "Pizza 🍕", "Burger 🍔", "Pasta 🍝",
    "Chinese 🥡", "Steak 🥩", "Sushi 🍣", "Kebab 🌯",
    "Sandwich 🥪", "Soup 🥣", "Stew 🍲", "Salad 🥗",
  ]);
  const [newOption, setNewOption] = useState('');
  const [addError, setAddError] = useState(''); // validation error message
  const wheelRef = useRef(null);
  const timeoutRef = useRef(null);

  const totalItems = options.length;
  const angleStep = totalItems > 0 ? 360 / totalItems : 360;

  // Sounds
  const [playSpin] = useSound('/sounds/spin.mp3', { volume: 0.7 });
  const [playClick, { stop: stopClick }] = useSound('/sounds/clik.mp3', {
    loop: true,
    volume: 0.35,
  });
  const [playWin, { stop: stopWin }] = useSound('/sounds/win.mp3', { volume: 0.9 });

  const addOption = () => {
    const trimmed = newOption.trim();

    // Reset previous error
    setAddError('');

    // Validation checks
    if (!trimmed) {
      setAddError('Please enter something!');
      return;
    }

    if (trimmed.length < 2) {
      setAddError('Item must be at least 2 characters long.');
      return;
    }

    // Check for duplicate (case-insensitive)
    const lowerOptions = options.map(item => item.toLowerCase());
    if (lowerOptions.includes(trimmed.toLowerCase())) {
      setAddError('This item already exists!');
      return;
    }

    if (options.length >= 20) {
      setAddError('Maximum 20 items reached.');
      return;
    }

    // All good → add item
    setOptions([...options, trimmed]);
    setNewOption('');
    setAddError('');
  };

  const spinWheel = () => {
    if (isSpinning) return;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    setIsSpinning(true);
    setWinner(null);

    playSpin();
    playClick();

    const randomIndex = Math.floor(Math.random() * totalItems);
    const segmentCenter = randomIndex * angleStep + angleStep / 2;
    const extraSpins = 5 + Math.floor(Math.random() * 6);
    const degreesToRotate = extraSpins * 360 + (360 - segmentCenter);

    setRotation((prev) => prev + degreesToRotate);

    timeoutRef.current = setTimeout(() => {
      setIsSpinning(false);
      setWinner(randomIndex);
      stopClick();
      playWin();

      // Auto-stop win sound after ~4s
      setTimeout(() => stopWin(), 4000);

      confetti({
        particleCount: 200,
        spread: 90,
        origin: { y: 0.55 },
        colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96c93d', '#feca57'],
      });

      // Hide winner after 3s
      setTimeout(() => setWinner(null), 3500);
    }, 5200);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden">

      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-pink-600/20 rounded-full blur-[120px] animate-pulse-slow font-delay-200"></div>
      </div>

      <div className="z-10 w-full max-w-4xl flex flex-col items-center">

        {/* Header */}
        <div className="text-center mb-10 relative">
          <div className="absolute -inset-4 blur-2xl bg-indigo-500/20 rounded-full pointer-events-none"></div>
          <h1 className="relative text-5xl sm:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] tracking-tight">
            What to Eat?
          </h1>
          <p className="text-indigo-200/80 mt-3 font-light tracking-widest uppercase text-sm sm:text-base">
            Professional Decision Maker
          </p>
        </div>

        {/* Winner overlay */}
        {winner !== null && (
          <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/60 backdrop-blur-md animate-fadeIn">
            <div className="relative transform scale-100 animate-[bounce_1s_infinite]">
              {/* Glow behind winner */}
              <div className="absolute -inset-20 bg-gradient-to-r from-yellow-500/30 to-purple-600/30 blur-[60px] rounded-full"></div>

              <div className="glass-panel p-12 rounded-3xl text-center border-white/30 shadow-[0_0_50px_rgba(255,255,255,0.2)]">
                <h2 className="text-6xl sm:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-yellow-300 to-yellow-600 drop-shadow-sm mb-4">
                  WINNER!
                </h2>
                <div className="flex items-center justify-center gap-4 text-5xl sm:text-6xl font-bold text-white drop-shadow-md">
                  <Trophy className="text-yellow-400 w-12 h-12 sm:w-16 sm:h-16 inline-block" />
                  <span>{options[winner]}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 w-full items-center">

          {/* Wheel Section */}
          <div className="relative flex justify-center order-2 lg:order-1">
            {/* Wheel Container + 3D Rim Effect */}
            <div className="relative w-full max-w-[480px] aspect-square group">
              {/* Outer Glow */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-700"></div>

              {/* Metallic Rim */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-700 via-slate-900 to-slate-800 p-3 shadow-2xl border border-white/10 ring-1 ring-black">

                {/* Inner Wheel Body */}
                <div
                  ref={wheelRef}
                  className="w-full h-full rounded-full overflow-hidden relative shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] border-[6px] border-slate-900"
                  style={{
                    transform: `rotate(${rotation}deg)`,
                    transition: isSpinning ? 'transform 5.2s cubic-bezier(0.2, 0.05, 0.15, 1)' : 'none',
                  }}
                >
                  {options.map((option, index) => {
                    const angle = index * angleStep;
                    // Dynamic unique color for EACH segment
                    const hue = index * (360 / totalItems);
                    const color = `hsl(${hue}, 80%, 55%)`;

                    return (
                      <div
                        key={index}
                        className="absolute inset-0 origin-center"
                        style={{ transform: `rotate(${angle}deg)` }}
                      >
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                          <defs>
                            <radialGradient id={`grad-${index}`} cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                              <stop offset="40%" stopColor={color} />
                              <stop offset="100%" stopColor="rgba(0,0,0,0.2)" />
                            </radialGradient>
                          </defs>
                          <path
                            d={`M50 50 L50 0 A50 50 0 0 1 ${50 + 50 * Math.cos(angleStep * Math.PI / 180)} ${50 + 50 * Math.sin(angleStep * Math.PI / 180)} Z`}
                            fill={color}
                            stroke="rgba(255,255,255,0.2)"
                            strokeWidth="0.5"
                            className="transition-all"
                          />
                          <path
                            d={`M50 50 L50 0 A50 50 0 0 1 ${50 + 50 * Math.cos(angleStep * Math.PI / 180)} ${50 + 50 * Math.sin(angleStep * Math.PI / 180)} Z`}
                            fill={`url(#grad-${index})`}
                            style={{ mixBlendMode: 'overlay' }}
                            pointerEvents="none"
                          />
                        </svg>

                        {/* Text: Rotated to center of wedge, vertical orientation (downward radius) */}
                        <div
                          className="absolute inset-0 flex justify-center pt-4"
                          style={{
                            transform: `rotate(${angleStep / 2}deg)`,
                            pointerEvents: 'none'
                          }}
                        >
                          <span
                            style={{
                              writingMode: 'vertical-rl',
                              textOrientation: 'mixed',
                              maxHeight: '42%',
                              textShadow: '0 2px 4px rgba(0,0,0,0.8)',
                              fontWeight: 'bold',
                              fontSize: options.length > 12 ? '0.9rem' : '1.1rem',
                              color: 'white'
                            }}
                          >
                            {option}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Center Pin - High Quality 3D look */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
                <div className="center-pin relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/40 to-transparent pointer-events-none"></div>
                  <div className="absolute inset-[15%] rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 shadow-inner"></div>
                  <span className="relative z-10 drop-shadow-md brightness-110">SPIN</span>
                </div>
              </div>

              {/* Pointer Overlay */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 z-40 filter drop-shadow-xl">
                <div className="w-10 h-14 bg-gradient-to-b from-slate-200 to-slate-400 clipped-pointer flex items-center justify-center border-2 border-white/50">
                  <div className="w-2 h-2 bg-red-500 rounded-full shadow-[0_0_5px_red]"></div>
                </div>
                {/* CSS Triangle via borders fallback if clip-path fails, but doing custom shape here */}
                <svg width="40" height="60" viewBox="0 0 40 60" className="fill-current text-white overflow-visible">
                  <defs>
                    <linearGradient id="pointerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f8fafc" />
                      <stop offset="100%" stopColor="#cbd5e1" />
                    </linearGradient>
                    <filter id="p-shadow">
                      <feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity="0.5" />
                    </filter>
                  </defs>
                  <path d="M4 0 H36 L20 60 Z" fill="url(#pointerGrad)" stroke="#94a3b8" strokeWidth="1" filter="url(#p-shadow)" />
                </svg>
              </div>

            </div>
          </div>

          {/* Controls Section */}
          <div className="flex flex-col gap-8 order-1 lg:order-2 w-full max-w-md mx-auto">

            {/* Spin Button */}
            <div className="text-center">
              <button
                onClick={spinWheel}
                disabled={isSpinning}
                className="btn-premium w-full py-6 text-2xl tracking-[0.2em] group"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {isSpinning ? (
                    <>
                      <Sparkles className="animate-spin" /> Spinning...
                    </>
                  ) : (
                    <>
                      SPIN THE WHEEL
                    </>
                  )}
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none"></div>
              </button>
            </div>

            {/* Add Items Panel */}
            <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Plus size={100} className="text-white" />
              </div>

              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                Add Custom Option
              </h3>

              <div className="flex flex-col gap-4">
                <div className="relative">
                  <input
                    type="text"
                    value={newOption}
                    onChange={(e) => {
                      setNewOption(e.target.value);
                      setAddError('');
                    }}
                    onKeyDown={(e) => e.key === 'Enter' && addOption()}
                    placeholder="e.g. Lobster 🦞"
                    className={`input-glass w-full pl-4 pr-12 ${addError ? 'border-red-400/50 bg-red-900/10' : ''}`}
                  />
                  {newOption && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-indigo-300 bg-white/10 px-2 py-1 rounded">
                      Enter
                    </div>
                  )}
                </div>

                <button
                  onClick={addOption}
                  disabled={!newOption.trim() || options.length >= 20}
                  className="w-full py-3 rounded-xl font-bold text-sm bg-white/10 border border-white/10 hover:bg-white/20 hover:border-white/30 transition-all text-indigo-100 uppercase tracking-wider"
                >
                  + Add to Wheel
                </button>
              </div>

              {/* Validation Msg */}
              {addError && (
                <div className="mt-3 flex items-center gap-2 text-red-300 text-sm bg-red-900/20 p-2 rounded-lg border border-red-500/20 animate-fadeIn">
                  <AlertCircle size={16} />
                  {addError}
                </div>
              )}

              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-indigo-200 uppercase tracking-widest">Current Items</span>
                  <span className="text-xs text-indigo-300">{options.length} / 20</span>
                </div>
                <div className="bg-black/20 rounded-lg p-2 max-h-32 overflow-y-auto custom-scrollbar flex flex-wrap gap-2">
                  {options.map((opt, i) => (
                    <span key={i} className="text-xs bg-indigo-900/40 border border-indigo-500/30 text-indigo-100 px-2 py-1 rounded-md">
                      {opt}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-auto py-6 text-center z-10">
        <p className="text-indigo-200/40 text-sm font-light">
          Built vertically by <span className="text-indigo-100 font-medium">Gebreslassie Dessie</span> • 2026
        </p>
      </footer>
    </div>
  );
};

export default BusinessSpinner;