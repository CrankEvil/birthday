import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Karuna1 from "./assets/Karuna1.jpg";
import Karuna2 from "./assets/Karuna2.jpg";
import music from "./assets/music.mp3";

/*
  KARUNA BIRTHDAY UNIVERSE
  - React
  - Tailwind CSS
  - Framer Motion
  Notes:
  1. Replace PHOTO_1 and PHOTO_2 with real image paths.
  2. Replace AUDIO_TRACKS with real mp3 URLs.
  3. Three.js / GSAP hooks are marked for enhancement.
  4. Built as a premium single-page storytelling experience.
*/

const PHOTO_1 = Karuna1;
const PHOTO_2 = Karuna2;

const AUDIO_TRACKS = [
  {
    name: "Happy Birthday Karuna ❤️",
    url: music,
  },
];

const blessings18 = [
  "Year 1 - May your life always begin with love.",
  "Year 2 - May your laughter keep lighting every room.",
  "Year 3 - May wonder always live in your heart.",
  "Year 4 - May kindness follow you everywhere.",
  "Year 5 - May joy find you in the smallest moments.",
  "Year 6 - May courage grow beautifully within you.",
  "Year 7 - May every challenge make you stronger.",
  "Year 8 - May your smile keep healing hearts.",
  "Year 9 - May friendship surround you always.",
  "Year 10 - May your dreams stay fearless.",
  "Year 11 - May hope always outshine doubt.",
  "Year 12 - May your spirit remain magical.",
  "Year 13 - May your heart always choose goodness.",
  "Year 14 - May confidence bloom in everything you do.",
  "Year 15 - May your journey be full of discovery.",
  "Year 16 - May happiness follow your footsteps.",
  "Year 17 - May every prayer written for you come true.",
  "Year 18 - May this new chapter become your brightest one yet.",
];

const reasons18 = [
  "Your Smile",
  "Your Kindness",
  "Your Strength",
  "Your Intelligence",
  "Your Positivity",
  "Your Caring Nature",
  "Your Confidence",
  "Your Courage",
  "Your Dreams",
  "Your Beautiful Heart",
  "Your Grace",
  "Your Warmth",
  "Your Loyalty",
  "Your Spark",
  "Your Honesty",
  "Your Creativity",
  "Your Compassion",
  "Your One-of-a-Kind Soul",
];

const notes = [
  "You make the world softer and brighter.",
  "You deserve a life full of beauty.",
  "May this year bring you unforgettable joy.",
  "You are deeply loved, today and always.",
  "The world is luckier because of you.",
  "Your heart is one of your greatest gifts.",
];

const wishes18 = [
  "May happiness always choose you.",
  "May success find your every effort.",
  "May your heart stay peaceful.",
  "May your dreams become real.",
  "May love surround you endlessly.",
  "May confidence guide your steps.",
  "May your future be golden.",
  "May friendship stay true.",
  "May your smile never fade.",
  "May your soul stay radiant.",
  "May courage lead you forward.",
  "May adventure find you often.",
  "May your hard work bloom beautifully.",
  "May hope stay close.",
  "May your days be full of light.",
  "May your nights be full of stars.",
  "May your wishes find their way to you.",
  "May this chapter become legendary.",
];

const starTraits = [
  "Beauty",
  "Kindness",
  "Courage",
  "Dreams",
  "Happiness",
  "Strength",
  "Hope",
  "Success",
];

const awards = [
  "Best Smile Award",
  "Kindest Heart Award",
  "Future Star Award",
  "Most Beautiful Soul Award",
  "Golden Happiness Award",
  "Dream Chaser Award",
];

const heartMessages = [
  "You are cherished.",
  "You are unforgettable.",
  "You are magic.",
  "You are a blessing.",
  "You are deeply admired.",
  "You are light.",
  "You are rare.",
  "You are lovely.",
  "You are a star.",
  "You are precious.",
];

const roseMessages = Array.from({ length: 18 }, (_, i) => ({
  title: `Rose ${i + 1}`,
  message: `A blooming wish #${i + 1} for Karuna - may love, joy, and beauty follow you always.`,
}));

const gifts = [
  "A hidden wish just for you.",
  "A surprise filled with love.",
  "A tiny box of happiness.",
  "A sparkle of future dreams.",
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function useCountdown(targetDate) {
  const getTimeLeft = () => {
    const diff = new Date(targetDate).getTime() - new Date().getTime();
    if (diff <= 0) {
      return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return {
      done: false,
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
}

function FloatingParticles({ count = 40 }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-white/70 shadow-[0_0_20px_rgba(255,255,255,0.8)]"
          style={{
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, Math.random() * 15 - 7, 0],
            opacity: [0.2, 1, 0.3],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow && (
        <p className="mb-3 text-xs uppercase tracking-[0.45em] text-rose-200/80">
          {eyebrow}
        </p>
      )}
      <h2 className="bg-gradient-to-r from-white via-rose-100 to-yellow-200 bg-clip-text text-4xl font-black tracking-tight text-transparent md:text-6xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function GlassCard({ children, className = "" }) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-xl shadow-[0_20px_80px_rgba(0,0,0,0.35)]",
        className
      )}
    >
      {children}
    </div>
  );
}

function LoadingScreen({ progress, onFinish }) {
  useEffect(() => {
    if (progress >= 100) {
      const t = setTimeout(onFinish, 1200);
      return () => clearTimeout(t);
    }
  }, [progress, onFinish]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[999] flex flex-col items-center justify-center overflow-hidden bg-[#050816]"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.03, filter: "blur(10px)" }}
        transition={{ duration: 1.2 }}
      >
        <FloatingParticles count={80} />
        <motion.div
          initial={{ scale: 0.9, opacity: 0.4 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative text-center"
        >
          <div className="mx-auto mb-8 h-28 w-28 rounded-full border border-white/20 bg-white/5 shadow-[0_0_120px_rgba(255,215,180,0.18)]" />
          <h1 className="bg-gradient-to-r from-rose-200 via-white to-violet-200 bg-clip-text text-3xl font-bold text-transparent md:text-5xl">
            Preparing Karuna&apos;s Universe...
          </h1>
          <p className="mt-4 text-sm tracking-[0.3em] text-white/50">
            STARS FORMING • MAGIC GATHERING • LOVE LOADING
          </p>

          <div className="mx-auto mt-10 h-3 w-[280px] overflow-hidden rounded-full bg-white/10 md:w-[420px]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-rose-300 via-yellow-200 to-violet-300"
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>

          <motion.p
            key={progress}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 text-xl font-semibold text-white"
          >
            {progress}%
          </motion.p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function MusicPlayer() {
  const audioRef = useRef(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.6);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const update = () => {
      if (!audio.duration) return;
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const ended = () => {
      const next = (trackIndex + 1) % AUDIO_TRACKS.length;
      setTrackIndex(next);
    };

    audio.addEventListener("timeupdate", update);
    audio.addEventListener("ended", ended);

    return () => {
      audio.removeEventListener("timeupdate", update);
      audio.removeEventListener("ended", ended);
    };
  }, [trackIndex]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.load();
    if (playing) {
      audioRef.current.play().catch(() => {});
    }
  }, [trackIndex, playing]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch (e) {
        console.log("Playback blocked until user interaction.");
      }
    }
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const nextProgress = Number(e.target.value);
    audio.currentTime = (nextProgress / 100) * audio.duration;
    setProgress(nextProgress);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[320px] max-w-[calc(100vw-2rem)]">
      <GlassCard className="p-4">
        <audio ref={audioRef}>
          <source src={AUDIO_TRACKS[trackIndex].url} type="audio/mpeg" />
        </audio>

        <div className="mb-2 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">
              Birthday Soundtrack
            </p>
            <p className="truncate text-sm font-semibold text-white">
              {AUDIO_TRACKS[trackIndex].name}
            </p>
          </div>
          <button
            onClick={() =>
              setTrackIndex((prev) => (prev + 1) % AUDIO_TRACKS.length)
            }
            className="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs text-white transition hover:bg-white/20"
          >
            Next
          </button>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleSeek}
          className="w-full accent-rose-300"
        />

        <div className="mt-3 flex items-center gap-3">
          <button
            onClick={togglePlay}
            className="rounded-full bg-gradient-to-r from-rose-300 to-yellow-200 px-4 py-2 text-sm font-bold text-slate-900"
          >
            {playing ? "Pause" : "Play"}
          </button>

          <div className="flex flex-1 items-center gap-2">
            <span className="text-xs text-white/60">Vol</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full accent-violet-300"
            />
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

function HeroSection({ onEnter }) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <FloatingParticles count={70} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,215,180,0.18),transparent_30%),radial-gradient(circle_at_bottom,rgba(122,92,255,0.18),transparent_28%)]" />

      <div className="relative z-10 grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="mb-4 text-xs uppercase tracking-[0.5em] text-rose-200/80">
            A DIGITAL UNIVERSE FOR KARUNA
          </p>

          <h1 className="bg-gradient-to-r from-white via-rose-100 to-yellow-200 bg-clip-text text-5xl font-black leading-[0.95] text-transparent md:text-7xl">
            HAPPY 18TH BIRTHDAY KARUNA ❤️
          </h1>

          <motion.p
            className="mt-6 max-w-xl text-lg leading-8 text-white/75 md:text-xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            18 years ago the world received something beautiful.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={onEnter}
            className="mt-10 rounded-full border border-white/20 bg-white/10 px-8 py-4 text-base font-semibold text-white shadow-[0_20px_60px_rgba(255,192,203,0.25)] backdrop-blur-xl transition hover:bg-white/20"
          >
            Enter Your Birthday Universe
          </motion.button>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-md"
          initial={{ opacity: 0, x: 40, rotate: -3 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 1.2 }}
        >
          <div className="absolute -inset-8 rounded-[2rem] bg-gradient-to-r from-rose-300/20 via-white/10 to-violet-300/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-3 shadow-[0_40px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10">
              <img
                src={PHOTO_1}
                alt="Karuna portrait"
                className="h-[560px] w-full object-cover"
              />
            </div>
          </div>

          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: `${4 + Math.random() * 8}px`,
                height: `${4 + Math.random() * 8}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                boxShadow: "0 0 30px rgba(255,255,255,0.9)",
              }}
              animate={{
                y: [0, -18, 0],
                opacity: [0.2, 1, 0.4],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CountdownSection() {
  const targetDate = useMemo(() => {
    const now = new Date();
    const thisYearBirthday = new Date(now.getFullYear(), 11, 31, 0, 0, 0);
    return thisYearBirthday;
  }, []);

  const timeLeft = useCountdown(targetDate);

  const items = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="THE MOMENT APPROACHES"
          title={timeLeft.done ? "Today is Your Day" : "Counting Down to Magic"}
          subtitle="Every second moves closer to a celebration made for one extraordinary soul."
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {items.map((item) => (
            <GlassCard key={item.label} className="text-center">
              <div className="text-4xl font-black text-white md:text-6xl">
                {String(item.value).padStart(2, "0")}
              </div>
              <div className="mt-2 text-sm uppercase tracking-[0.3em] text-white/50">
                {item.label}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryIntro() {
  const lines = [
    "There are billions of stars.",
    "There are billions of people.",
    "There are billions of stories.",
    "But only one Karuna.",
  ];

  return (
    <section className="relative overflow-hidden px-6 py-28">
      <FloatingParticles count={60} />
      <div className="mx-auto max-w-4xl text-center">
        <div className="space-y-8">
          {lines.map((line, idx) => (
            <motion.h3
              key={line}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, delay: idx * 0.3 }}
              className={cn(
                "font-semibold tracking-tight text-white/90",
                idx === lines.length - 1
                  ? "text-4xl md:text-7xl bg-gradient-to-r from-rose-200 via-white to-yellow-200 bg-clip-text text-transparent"
                  : "text-2xl md:text-5xl"
              )}
            >
              {line}
            </motion.h3>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.8 }}
          className="mt-20"
        >
          <p className="text-xs uppercase tracking-[0.7em] text-white/40">
            STAR REVEAL
          </p>
          <h2 className="mt-4 bg-gradient-to-r from-white via-rose-200 to-violet-200 bg-clip-text text-6xl font-black text-transparent md:text-8xl">
            KARUNA
          </h2>
        </motion.div>
      </div>
    </section>
  );
}

function PhotoShowcase({ src, title, reverse = false, subtitle }) {
  return (
    <section className="px-6 py-24">
      <div
        className={cn(
          "mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2",
          reverse && "lg:[&>div:first-child]:order-2"
        )}
      >
        <motion.div
          initial={{ opacity: 0, x: reverse ? 40 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          <SectionTitle eyebrow="PHOTO MASTERPIECE" title={title} subtitle={subtitle} />
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.9, rotate: reverse ? -3 : 3 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1 }}
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-r from-yellow-200/20 via-rose-300/10 to-violet-300/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-3 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <img
              src={src}
              alt={title}
              className="h-[500px] w-full rounded-[1.5rem] object-cover"
            />
          </div>
          <FloatingParticles count={20} />
        </motion.div>
      </div>
    </section>
  );
}

function YearCards() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="18 YEARS OF MAGIC"
          title="A Blessing for Every Year"
          subtitle="A small universe of love, one year at a time."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {blessings18.map((text, index) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 6) * 0.08 }}
            >
              <GlassCard className="h-full">
                <p className="text-xs uppercase tracking-[0.35em] text-rose-200/70">
                  Year {index + 1}
                </p>
                <p className="mt-4 text-lg font-semibold leading-8 text-white">
                  {text}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FlippableReasons() {
  const [flipped, setFlipped] = useState(Array(18).fill(false));

  const toggle = (index) => {
    setFlipped((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="18 REASONS YOU ARE AMAZING"
          title="Every Reason Is A Celebration"
          subtitle="Tap each card to reveal a message written with admiration."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {reasons18.map((reason, index) => (
            <div
              key={reason}
              className="group h-56 cursor-pointer [perspective:1200px]"
              onClick={() => toggle(index)}
            >
              <motion.div
                animate={{ rotateY: flipped[index] ? 180 : 0 }}
                transition={{ duration: 0.7 }}
                className="relative h-full w-full rounded-3xl [transform-style:preserve-3d]"
              >
                <div className="absolute inset-0 rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-xl [backface-visibility:hidden]">
                  <p className="text-xs uppercase tracking-[0.3em] text-yellow-200/70">
                    Reason {index + 1}
                  </p>
                  <div className="mt-8 text-3xl font-black text-white">{reason}</div>
                </div>

                <div className="absolute inset-0 rounded-3xl border border-white/15 bg-gradient-to-br from-rose-300/20 to-violet-300/20 p-6 backdrop-blur-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <p className="text-sm leading-7 text-white/90">
                    Because {reason.toLowerCase()} makes life more beautiful, and
                    the world feels warmer with you in it.
                  </p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MagicEnvelope() {
  const [open, setOpen] = useState(false);

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          eyebrow="THE MAGIC ENVELOPE"
          title="A Letter From The Heart"
          subtitle="Open the envelope to reveal words meant only for Karuna."
        />

        <div className="mx-auto max-w-3xl">
          <motion.div
            whileTap={{ scale: 0.98 }}
            onClick={() => setOpen(!open)}
            className="relative cursor-pointer"
          >
            <GlassCard className="relative overflow-hidden p-0">
              <div className="relative min-h-[420px] bg-gradient-to-br from-rose-200/10 via-white/10 to-violet-200/10">
                <motion.div
                  animate={{ rotateX: open ? 180 : 0 }}
                  transition={{ duration: 0.9 }}
                  className="absolute left-0 right-0 top-0 mx-auto h-40 origin-top rounded-b-[2rem] bg-gradient-to-b from-rose-200/60 to-rose-300/20"
                  style={{ clipPath: "polygon(0 0,100% 0,50% 100%)" }}
                />

                <motion.div
                  initial={false}
                  animate={{
                    y: open ? 30 : 140,
                    opacity: open ? 1 : 0.4,
                  }}
                  transition={{ duration: 1 }}
                  className="absolute left-1/2 top-14 w-[90%] -translate-x-1/2 rounded-[1.5rem] bg-[#fffaf7] p-8 text-slate-800 shadow-2xl"
                >
                  <h3 className="text-3xl font-black text-rose-500">
                    To Karuna ❤️
                  </h3>
                  <p className="mt-6 text-lg leading-8">
                    Happy 18th Birthday. You are loved more deeply than words can
                    fully describe. Your smile, your heart, your presence, and your
                    spirit make life brighter for the people lucky enough to know
                    you.
                  </p>
                  <p className="mt-4 text-lg leading-8">
                    May this year bring you joy that feels endless, dreams that
                    become real, and memories so beautiful they stay with you
                    forever.
                  </p>
                  <p className="mt-4 text-lg leading-8">
                    Never forget how special you are. There has only ever been one
                    you, and that alone makes this world more magical.
                  </p>
                </motion.div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MemoryWall() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="MEMORY WALL"
          title="Little Notes Floating With Love"
          subtitle="Soft thoughts, happy wishes, and beautiful compliments waiting to be discovered."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {notes.map((note, index) => (
            <motion.div
              key={note}
              initial={{ opacity: 0, rotate: index % 2 === 0 ? -5 : 5, y: 30 }}
              whileInView={{ opacity: 1, rotate: index % 2 === 0 ? -2 : 2, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.08 }}
            >
              <div className="rounded-[2rem] border border-yellow-100/20 bg-gradient-to-br from-[#fff6f7]/90 to-[#f8eefe]/85 p-7 text-slate-800 shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
                <p className="text-lg leading-8">{note}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WishesTree() {
  const [activeLeaf, setActiveLeaf] = useState(null);

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="18 WISHES TREE"
          title="A Glowing Tree Of Birthday Wishes"
          subtitle="Each leaf holds a wish, softly glowing for Karuna."
        />

        <GlassCard className="relative min-h-[620px] overflow-hidden">
          <div className="absolute bottom-0 left-1/2 h-64 w-8 -translate-x-1/2 rounded-full bg-gradient-to-b from-amber-700 to-amber-950" />
          <div className="absolute bottom-44 left-1/2 h-40 w-56 -translate-x-1/2 rounded-full bg-emerald-400/20 blur-3xl" />

          {Array.from({ length: 18 }).map((_, index) => {
            const angle = (index / 18) * Math.PI * 2;
            const radiusX = 180;
            const radiusY = 130;
            const x = Math.cos(angle) * radiusX;
            const y = Math.sin(angle) * radiusY;

            return (
              <motion.button
                key={index}
                onClick={() => setActiveLeaf(index)}
                whileHover={{ scale: 1.08 }}
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-emerald-200/50 to-lime-300/30 text-xs font-bold text-white shadow-[0_0_30px_rgba(110,255,180,0.4)] backdrop-blur-md"
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                }}
              >
                {index + 1}
              </motion.button>
            );
          })}

          <AnimatePresence>
            {activeLeaf !== null && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                className="absolute bottom-8 left-1/2 w-[90%] max-w-xl -translate-x-1/2 rounded-3xl border border-white/15 bg-black/30 p-6 text-center backdrop-blur-xl"
              >
                <p className="text-sm uppercase tracking-[0.35em] text-white/45">
                  Leaf {activeLeaf + 1}
                </p>
                <p className="mt-3 text-xl font-semibold text-white">
                  {wishes18[activeLeaf]}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>
      </div>
    </section>
  );
}

function ConstellationSection() {
  const [active, setActive] = useState(null);

  return (
    <section className="relative overflow-hidden px-6 py-24">
      <FloatingParticles count={80} />
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="THE KARUNA CONSTELLATION"
          title="A Name Written Among The Stars"
          subtitle="Each star reveals one beautiful truth."
        />

        <GlassCard className="relative min-h-[520px] overflow-hidden">
          <svg
            viewBox="0 0 900 500"
            className="absolute inset-0 h-full w-full opacity-60"
          >
            <path
              d="M120 280 C220 120, 340 370, 450 180 S680 300, 780 160"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="2"
              fill="none"
            />
          </svg>

          {starTraits.map((trait, index) => {
            const positions = [
              [120, 280],
              [220, 170],
              [330, 320],
              [450, 180],
              [560, 250],
              [650, 220],
              [730, 300],
              [780, 160],
            ];
            const [left, top] = positions[index];

            return (
              <motion.button
                key={trait}
                whileHover={{ scale: 1.15 }}
                onClick={() => setActive(trait)}
                className="absolute flex h-16 w-16 items-center justify-center rounded-full bg-white text-[10px] font-bold text-slate-900 shadow-[0_0_50px_rgba(255,255,255,0.95)]"
                style={{ left, top }}
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(255,255,255,0.6)",
                    "0 0 60px rgba(255,255,255,1)",
                    "0 0 20px rgba(255,255,255,0.6)",
                  ],
                }}
                transition={{ duration: 2.4, repeat: Infinity }}
              >
                ★
              </motion.button>
            );
          })}

          <div className="absolute bottom-8 left-8 right-8 rounded-3xl border border-white/10 bg-black/20 p-6 backdrop-blur-xl">
            <h3 className="text-2xl font-black text-white">
              {active || "Click a star"}
            </h3>
            <p className="mt-2 text-white/75">
              {active
                ? `${active} lives beautifully within Karuna, and it shines in ways words can hardly contain.`
                : "Each glowing star reveals a message filled with admiration and love."}
            </p>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

function HeartGarden() {
  const [selected, setSelected] = useState(null);

  const hearts = Array.from({ length: 28 }).map((_, i) => ({
    id: i,
    left: Math.random() * 92,
    top: Math.random() * 80,
    msg: heartMessages[i % heartMessages.length],
  }));

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="CLICKABLE HEART GARDEN"
          title="A Garden Full Of Sweetness"
          subtitle="Tap a floating heart and let it bloom into a message."
        />

        <GlassCard className="relative min-h-[560px] overflow-hidden">
          {hearts.map((heart) => (
            <motion.button
              key={heart.id}
              onClick={() => setSelected(heart.msg)}
              className="absolute text-3xl"
              style={{ left: `${heart.left}%`, top: `${heart.top}%` }}
              animate={{ y: [0, -10, 0], rotate: [-6, 6, -6] }}
              transition={{ duration: 3 + (heart.id % 5), repeat: Infinity }}
            >
              ❤️
            </motion.button>
          ))}

          <div className="absolute bottom-8 left-1/2 w-[90%] max-w-xl -translate-x-1/2 rounded-3xl border border-white/15 bg-black/25 p-6 text-center backdrop-blur-xl">
            <p className="text-xl font-semibold text-white">
              {selected || "A heart is waiting for you."}
            </p>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

function RosesSection() {
  const [selected, setSelected] = useState(0);

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="18 ROSES OF CELEBRATION"
          title="Every Rose Blooms With A Wish"
          subtitle="Select a rose and watch its message unfold."
        />

        <div className="grid gap-5 md:grid-cols-3 xl:grid-cols-6">
          {roseMessages.map((rose, index) => (
            <motion.button
              key={rose.title}
              onClick={() => setSelected(index)}
              whileHover={{ scale: 1.04, y: -6 }}
              className={cn(
                "rounded-3xl border p-5 text-center backdrop-blur-xl transition",
                selected === index
                  ? "border-rose-200/40 bg-rose-300/15 shadow-[0_0_40px_rgba(255,120,170,0.35)]"
                  : "border-white/10 bg-white/8"
              )}
            >
              <div className="text-5xl">🌹</div>
              <div className="mt-3 text-sm font-semibold text-white">
                {rose.title}
              </div>
            </motion.button>
          ))}
        </div>

        <GlassCard className="mx-auto mt-8 max-w-3xl text-center">
          <p className="text-xl text-white">{roseMessages[selected].message}</p>
        </GlassCard>
      </div>
    </section>
  );
}

function FutureDreams() {
  const dreams = [
    "Success",
    "Happiness",
    "Travel",
    "Friendship",
    "Confidence",
    "Adventure",
    "Achievements",
    "Dreams",
  ];

  return (
    <section className="relative overflow-hidden px-6 py-24">
      <FloatingParticles count={50} />
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="FUTURE DREAMS"
          title="A World Waiting To Bloom For You"
          subtitle="A dreamscape of everything beautiful that may find its way into your future."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {dreams.map((dream, idx) => (
            <motion.div
              key={dream}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
            >
              <GlassCard className="h-48 flex flex-col items-center justify-center text-center">
                <div className="mb-3 text-4xl">
                  {["🏆", "✨", "✈️", "🤝", "👑", "🗺️", "🌟", "💫"][idx]}
                </div>
                <h3 className="text-2xl font-black text-white">{dream}</h3>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AwardsSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="ACHIEVEMENT AWARDS"
          title="Premium Awards For An Extraordinary Soul"
          subtitle="Not because she needs awards to be amazing, but because celebrating her feels right."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {awards.map((award, idx) => (
            <GlassCard key={award} className="text-center">
              <div className="text-5xl">{["🏅", "💖", "⭐", "👑", "🌞", "🚀"][idx]}</div>
              <h3 className="mt-4 text-2xl font-black text-white">{award}</h3>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function GiftBoxes() {
  const [opened, setOpened] = useState({});

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="SECRET GIFT BOXES"
          title="Tiny Surprises Hidden In Plain Sight"
          subtitle="Open a box and reveal a sweet little secret."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {gifts.map((gift, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.03 }}
              onClick={() =>
                setOpened((prev) => ({ ...prev, [idx]: !prev[idx] }))
              }
              className="rounded-3xl border border-white/15 bg-white/10 p-8 text-center backdrop-blur-xl"
            >
              <div className="text-6xl">{opened[idx] ? "🎁" : "🎀"}</div>
              <p className="mt-4 text-white">
                {opened[idx] ? gift : "Open Me"}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

function CakeSection() {
  const [lit, setLit] = useState(Array(18).fill(false));

  const litCount = lit.filter(Boolean).length;

  const lightCandle = (index) => {
    setLit((prev) => prev.map((v, i) => (i === index ? true : v)));
  };

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          eyebrow="SURPRISE BIRTHDAY CAKE"
          title="18 Candles, 18 Little Lights"
          subtitle="Light every candle to unlock the grand celebration."
        />

        <GlassCard className="text-center">
          <div className="mx-auto w-full max-w-2xl">
            <div className="relative mx-auto mt-4 h-20 w-72 rounded-full bg-pink-200 shadow-[0_20px_60px_rgba(255,170,200,0.25)]" />
            <div className="mx-auto -mt-3 h-32 w-96 rounded-[2rem] bg-gradient-to-b from-pink-300 to-rose-400" />
            <div className="mx-auto -mt-2 h-24 w-[26rem] rounded-[2rem] bg-gradient-to-b from-[#ffd6ea] to-[#ffb8d2]" />

            <div className="mx-auto mt-6 grid max-w-3xl grid-cols-6 gap-3 md:grid-cols-9">
              {lit.map((isLit, idx) => (
                <button
                  key={idx}
                  onClick={() => lightCandle(idx)}
                  className="flex flex-col items-center"
                >
                  <div
                    className={cn(
                      "mb-1 h-5 w-3 rounded-full",
                      isLit
                        ? "bg-yellow-200 shadow-[0_0_25px_rgba(255,220,120,1)]"
                        : "bg-white/30"
                    )}
                  />
                  <div className="h-10 w-2 rounded-full bg-white" />
                </button>
              ))}
            </div>

            <p className="mt-6 text-xl font-semibold text-white">
              {litCount === 18
                ? "Every candle is glowing. The celebration is ready."
                : `${litCount}/18 candles lit`}
            </p>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

function FinaleSection() {
  const confetti = Array.from({ length: 80 }).map((_, i) => i);

  return (
    <section className="relative overflow-hidden px-6 py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,220,180,0.15),transparent_26%)]" />
      {confetti.map((i) => (
        <motion.div
          key={i}
          className="absolute h-3 w-3 rounded-sm"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-10px`,
            background:
              ["#ffd6e7", "#fff0b3", "#d8c7ff", "#ffffff", "#ffb7c5"][i % 5],
          }}
          animate={{
            y: ["0vh", "110vh"],
            rotate: [0, 360],
            x: [0, (Math.random() - 0.5) * 120],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 3,
          }}
        />
      ))}

      <div className="relative mx-auto max-w-4xl text-center">
        <p className="text-xs uppercase tracking-[0.5em] text-white/45">
          FIREWORKS FESTIVAL
        </p>
        <h2 className="mt-6 bg-gradient-to-r from-white via-rose-200 to-yellow-200 bg-clip-text text-5xl font-black text-transparent md:text-7xl">
          HAPPY 18TH BIRTHDAY KARUNA ❤️
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75">
          A sky full of celebration. A night full of sparkle. A universe full of
          love for one unforgettable girl.
        </p>
      </div>
    </section>
  );
}

function SecretEnding() {
  const lines = [
    "Among billions of people...",
    "There has only ever been one Karuna.",
    "The world became brighter the day you were born.",
    "Happy 18th Birthday.",
    "May every dream find its way to you.",
    "For Karuna ❤️",
  ];

  return (
    <section className="relative overflow-hidden px-6 py-32">
      <FloatingParticles count={40} />
      <div className="mx-auto max-w-4xl text-center">
        <div className="space-y-8">
          {lines.map((line, idx) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: idx * 0.35 }}
              className={cn(
                "text-white/85",
                idx === lines.length - 1
                  ? "text-3xl font-black md:text-5xl bg-gradient-to-r from-rose-200 via-white to-yellow-100 bg-clip-text text-transparent"
                  : "text-2xl md:text-4xl"
              )}
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function KarunaBirthdayUniverse() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const storyRef = useRef(null);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 12) + 4;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
      }
      setProgress(current);
    }, 180);

    return () => clearInterval(interval);
  }, []);

  const handleEnter = () => {
    storyRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#050816] text-white">
      {loading && (
        <LoadingScreen progress={progress} onFinish={() => setLoading(false)} />
      )}

      <div className="fixed inset-0 -z-10 bg-[linear-gradient(to_bottom,#060816,#0d1024,#151133,#090814)]" />
      <div className="fixed inset-0 -z-10 opacity-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,190,210,0.15),transparent_20%),radial-gradient(circle_at_80%_20%,rgba(170,140,255,0.12),transparent_24%),radial-gradient(circle_at_50%_80%,rgba(255,220,180,0.12),transparent_22%)]" />
      </div>

      <MusicPlayer />
      <HeroSection onEnter={handleEnter} />

      <main ref={storyRef}>
        <CountdownSection />
        <StoryIntro />
        <PhotoShowcase
          src={PHOTO_1}
          title="The First Legendary Reveal"
          subtitle="A portrait framed like a memory too precious to ever fade."
        />
        <PhotoShowcase
          src={PHOTO_2}
          title="The Second Emotional Reveal"
          subtitle="Another moment, another masterpiece, another reminder of how special Karuna is."
          reverse
        />
        <YearCards />
        <FlippableReasons />
        <MagicEnvelope />
        <MemoryWall />
        <WishesTree />
        <ConstellationSection />
        <HeartGarden />
        <RosesSection />
        <FutureDreams />
        <AwardsSection />
        <GiftBoxes />
        <CakeSection />
        <FinaleSection />
        <SecretEnding />
      </main>
    </div>
  );
}
