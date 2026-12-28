import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { resolveImage, usePortfolioData } from "../lib/sanity";

const STRAP_CENTER_X = 200;
const STRAP_END_Y = 220; // Top edge of the ID card inside SVG coords (top shifted by -220px).

const LanyardCard = () => {
  const { t } = useLanguage();
  const { home } = usePortfolioData();
  const image = home.heroImage;
  const name = "Oka Wiyana";
  const role = home.roles?.[0] || "Software Engineer";
  const location = "Bali, ID";

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Real hanging pendulum feel: low-damping tilt spring trails horizontal swing while straps stay locked to [x, y].
  const rawRotate = useTransform(x, [-160, 0, 160], [20, 0, -20]);
  const rotate = useSpring(rawRotate, { stiffness: 115, damping: 8, mass: 0.95 });

  const leftStrap = useTransform([x, y], ([lx, ly]) => {
    const endX = STRAP_CENTER_X + lx;
    const endY = STRAP_END_Y + ly;
    const ctrlX = 165 + lx * 0.42;
    const ctrlY = 115 + Math.max(0, ly * 0.4);
    return `M 142 0 Q ${ctrlX} ${ctrlY} ${endX} ${endY}`;
  });

  const rightStrap = useTransform([x, y], ([lx, ly]) => {
    const endX = STRAP_CENTER_X + lx;
    const endY = STRAP_END_Y + ly;
    const ctrlX = 235 + lx * 0.42;
    const ctrlY = 115 + Math.max(0, ly * 0.4);
    return `M 258 0 Q ${ctrlX} ${ctrlY} ${endX} ${endY}`;
  });

  const handleRelease = (_, info) => {
    animate(x, 0, {
      type: "spring",
      stiffness: 95,
      damping: 7,
      mass: 1.05,
      velocity: info?.velocity?.x ? info.velocity.x * 0.45 : 0,
    });
    animate(y, 0, {
      type: "spring",
      stiffness: 145,
      damping: 11,
      mass: 0.95,
      velocity: info?.velocity?.y ? info.velocity.y * 0.35 : 0,
    });
  };

  const handleKeyboardSwing = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      x.set(55);
      y.set(16);
      handleRelease(e, { velocity: { x: 180, y: 0 } });
    }
  };

  return (
    <div className="relative flex flex-col items-center pt-14 md:pt-6 pb-2 select-none">
      {/* Tall 560px SVG so the mobile fade mask never clips the strap when pulling the card downward */}
      <svg
        viewBox="0 0 400 560"
        className="pointer-events-none absolute left-1/2 top-[56px] md:top-[24px] -translate-x-1/2 -translate-y-[220px] w-[400px] h-[560px] overflow-visible z-0 [mask-image:linear-gradient(to_bottom,transparent_0%,transparent_29%,black_37%)] md:[mask-image:none]"
        aria-hidden="true"
      >
        {/* Back strand (slightly darker for woven depth) */}
        <motion.path
          d={rightStrap}
          fill="none"
          strokeWidth={16}
          strokeLinecap="butt"
          className="stroke-accent-hover dark:stroke-accent-fill-dark-hover"
        />
        <motion.path
          d={rightStrap}
          fill="none"
          strokeWidth={1.2}
          strokeDasharray="4 4"
          className="stroke-white/25"
        />

        {/* Front strand */}
        <motion.path
          d={leftStrap}
          fill="none"
          strokeWidth={16}
          strokeLinecap="butt"
          className="stroke-accent-fill dark:stroke-accent-fill-dark"
        />
        <motion.path
          d={leftStrap}
          fill="none"
          strokeWidth={1.2}
          strokeDasharray="4 4"
          className="stroke-white/35"
        />

        {/* Metallic crimp clamp tying both strands into the swivel ring */}
        <motion.g style={{ x, y }}>
          <rect
            x={STRAP_CENTER_X - 11}
            y={STRAP_END_Y - 14}
            width={22}
            height={11}
            rx={3}
            className="fill-surface dark:fill-surface-dark stroke-control-border dark:stroke-control-border-dark"
            strokeWidth={1.5}
          />
          <rect
            x={STRAP_CENTER_X - 4}
            y={STRAP_END_Y - 4}
            width={8}
            height={7}
            rx={2}
            className="fill-control-border dark:fill-control-border-dark"
          />
        </motion.g>
      </svg>

      {/* Draggable ID Card */}
      <motion.div
        tabIndex={0}
        role="button"
        aria-label={t("hero.lanyardAria", { name })}
        onKeyDown={handleKeyboardSwing}
        drag
        dragElastic={{ top: 0.06, left: 0.5, right: 0.5, bottom: 0.45 }}
        dragMomentum={false}
        dragConstraints={{ top: 0, left: -120, right: 120, bottom: 110 }}
        onDragEnd={handleRelease}
        whileHover={{ scale: 1.012 }}
        whileTap={{ scale: 0.992 }}
        style={{
          x,
          y,
          rotate,
          transformOrigin: "50% 0px",
        }}
        className="relative z-10 w-[268px] sm:w-[292px] md:w-[264px] lg:w-[308px] rounded-2xl bg-surface dark:bg-surface-dark border border-rule dark:border-rule-dark shadow-xl shadow-slate-900/10 dark:shadow-black/50 p-3.5 transition-shadow cursor-grab active:cursor-grabbing touch-none"
      >
        {/* Clasp ring + punched slot */}
        <div
          className="absolute left-1/2 -top-2 -translate-x-1/2 w-5 h-5 rounded-full bg-surface dark:bg-surface-dark border-2 border-control-border dark:border-control-border-dark shadow-sm z-20"
          aria-hidden="true"
        />
        <div className="flex justify-center pt-1.5 pb-2.5" aria-hidden="true">
          <span className="w-11 h-2 rounded-full bg-paper dark:bg-paper-dark border border-rule dark:border-rule-dark" />
        </div>

        {/* Portrait */}
        <div className="relative w-full aspect-[5/6] pt-3 rounded-xl bg-paper dark:bg-paper-dark border border-rule dark:border-rule-dark overflow-hidden">
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent dark:from-black/35 pointer-events-none"
            aria-hidden="true"
          />
          <img
            src={resolveImage(image, "hero", 720)}
            alt={name}
            draggable={false}
            fetchPriority="high"
            width="320"
            height="384"
            style={{ objectPosition: "49% top" }}
            className="relative z-10 w-full h-full object-cover pointer-events-none"
          />
        </div>

        {/* Card Footer Identity */}
        <div className="pt-3.5 pb-1 px-1 flex items-end justify-between gap-2">
          <div className="min-w-0 text-left">
            <p className="font-display font-bold text-sm sm:text-[15px] text-ink dark:text-ink-dark leading-tight truncate">
              {name}
            </p>
            <p className="text-xs text-muted dark:text-muted-dark truncate mt-0.5">
              {role}
            </p>
          </div>
          <span className="font-mono text-[11px] text-accent dark:text-accent-dark whitespace-nowrap">
            {location}
          </span>
        </div>
      </motion.div>

      <p className="mt-7 text-[11px] font-mono text-muted dark:text-muted-dark">
        {t("hero.lanyardHint")}
      </p>
    </div>
  );
};

export default LanyardCard;
