'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Minus, Plus } from 'lucide-react';

export interface StepperProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  onChange?: (val: number) => void;
}

const digitVariants = {
  initial: (dir: number) => ({
    y: dir > 0 ? 20 : -20,
    opacity: 0,
    scale: 0.5,
    z: 0,
    filter: 'blur(2px)',
  }),
  animate: {
    y: 0,
    opacity: 1,
    scale: 1,
    z: 10,
    filter: 'blur(0px)',
  },
  exit: (dir: number) => ({
    y: dir > 0 ? -20 : 20,
    opacity: 0,
    scale: 0.5,
    z: 0,
    filter: 'blur(2px)',
  }),
};

export function Stepper({
  value,
  defaultValue = 0,
  min = 0,
  max = 999,
  size = "md",
  onChange,
}: StepperProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue);
  const [direction, setDirection] = React.useState(0);

  const current = isControlled ? value! : internal;
  const digits = current.toString().split('');

  const [prevDigits, setPrevDigits] = React.useState<string[]>([]);
  const [prevTicks, setPrevTicks] = React.useState<number[]>([]);

  const len = digits.length;
  const lenDiff = len - prevDigits.length;

  const nextTicks = digits.map((digit, i) => {
    const prevI = i - lenDiff;
    const prevDigit = prevI >= 0 ? prevDigits[prevI] : undefined;
    const prevTick = prevI >= 0 ? prevTicks[prevI] : 0;

    return digit !== prevDigit ? (prevTick ?? 0) + 1 : (prevTick ?? 0);
  });

  if (prevDigits.join("") !== digits.join("")) {
    setPrevTicks(nextTicks);
    setPrevDigits(digits);
  }

  const step = (dir: number) => {
    const next = Math.min(max, Math.max(min, current + dir));
    if (next === current) return;
    setDirection(dir);
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  const isSmall = size === "sm";

  return (
    <div className="inline-flex">
      <div
        className={`flex items-center rounded-nx-sm border border-[#E2DDD5] bg-white text-[#1E1D1B] ${
          isSmall ? "h-8 gap-1 px-1" : "h-11 sm:h-12 gap-2 px-1.5 w-full sm:w-36 justify-between"
        }`}
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          onClick={() => step(-1)}
          disabled={current <= min}
          aria-label="Decrease quantity"
          className={`flex shrink-0 cursor-pointer items-center justify-center rounded-sm text-[#736E66] transition-colors hover:bg-[#EFECE6] hover:text-[#1E1D1B] disabled:cursor-not-allowed disabled:opacity-40 ${
            isSmall ? "h-6 w-6" : "h-8 w-8"
          }`}
        >
          <Minus className={isSmall ? "h-3 w-3" : "h-4 w-4"} />
        </motion.button>

        <div
          className={`relative flex shrink-0 items-center justify-center gap-0.5 font-mono font-medium text-[#1E1D1B] perspective-midrange transform-3d ${
            isSmall ? "h-5 min-w-[1.5rem] text-xs" : "h-6 min-w-[2rem] text-sm"
          }`}
        >
          {digits.map((digit, index) => (
            <div
              key={`${index}-${len}`}
              className={`relative transform-3d ${
                isSmall ? "h-4 w-2" : "h-5 w-2.5"
              }`}
            >
              <AnimatePresence
                mode="popLayout"
                initial={false}
                custom={direction}
              >
                <motion.span
                  key={nextTicks[index]}
                  custom={direction}
                  variants={digitVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 18,
                    mass: 1,
                  }}
                  className="absolute inset-0 flex items-center justify-center tabular-nums"
                >
                  {digit}
                </motion.span>
              </AnimatePresence>
            </div>
          ))}
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          onClick={() => step(1)}
          disabled={current >= max}
          aria-label="Increase quantity"
          className={`flex shrink-0 cursor-pointer items-center justify-center rounded-sm text-[#736E66] transition-colors hover:bg-[#EFECE6] hover:text-[#1E1D1B] disabled:cursor-not-allowed disabled:opacity-40 ${
            isSmall ? "h-6 w-6" : "h-8 w-8"
          }`}
        >
          <Plus className={isSmall ? "h-3 w-3" : "h-4 w-4"} />
        </motion.button>
      </div>
    </div>
  );
}
