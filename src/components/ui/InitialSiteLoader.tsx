
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { event } from "@/config/event";

const SESSION_KEY = "nepal_buildcon_intro_v3";
const INTRO_DURATION_MS = 1600;

// Development: show on every refresh.
// Production: show once per tab.
const ALWAYS_SHOW = process.env.NODE_ENV === "development";

const EASE = [0.22, 1, 0.36, 1] as const;

export function InitialSiteLoader() {
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    let seen = false;

    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "true";
    } catch {}

    if (!ALWAYS_SHOW && seen) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    setReducedMotion(prefersReducedMotion);
    setVisible(true);

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, "true");
      } catch {}

      setVisible(false);
    }, prefersReducedMotion ? 800 : INTRO_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {visible && (
          <motion.div
            key="nepal-buildcon-intro"
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={
              reducedMotion
                ? {
                    opacity: 0,
                    transition: { duration: 0.2 },
                  }
                : {
                    y: "-100%",
                    transition: {
                      duration: 0.65,
                      ease: [0.76, 0, 0.24, 1],
                    },
                  }
            }
            className="
              fixed inset-0 z-[99999]
              isolate flex items-center justify-center
              overflow-hidden
              bg-[#F8F7F4] text-[#171717]
            "
          >
            <div className="relative w-full px-6 text-center">

              {/* Edition */}
              <motion.p
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="
                  mb-5 font-heading
                  text-[10px] sm:text-[11px]
                  font-semibold uppercase
                  tracking-[0.32em]
                  text-[#982E21]
                "
              >
                12th Edition
              </motion.p>

              {/* Brand name */}
              <div className="overflow-hidden pb-2">
                <motion.div
                  initial={
                    reducedMotion
                      ? false
                      : { y: "110%", opacity: 0 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    ease: EASE,
                  }}
                  className="
                    font-heading
                    text-[clamp(2rem,7vw,5rem)]
                    font-extrabold
                    leading-[1.1]
                    tracking-[-0.06em]
                  "
                >
                  Nepal{" "}
                  <span className="text-[#982E21]">
                    Buildcon
                  </span>
                </motion.div>
              </div>

              {/* Subtitle */}
              <div className="mt-2 overflow-hidden">
                <motion.p
                  initial={
                    reducedMotion
                      ? false
                      : { y: "100%", opacity: 0 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: reducedMotion ? 0 : 0.1,
                    ease: EASE,
                  }}
                  className="
                    font-heading
                    text-[10px] sm:text-[13px]
                    font-medium uppercase
                    tracking-[0.22em]
                    sm:tracking-[0.35em]
                    text-[#555555]
                  "
                >
                  International Expo 2027
                </motion.p>
              </div>

              {/* Brand accent */}
              <motion.div
                initial={
                  reducedMotion ? false : { scaleX: 0 }
                }
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.7,
                  delay: reducedMotion ? 0 : 0.15,
                  ease: EASE,
                }}
                className="
                  mx-auto mt-8 mb-6
                  h-[2px] w-12
                  origin-center bg-[#982E21]
                "
              />

              {/* Dates */}
              <motion.p
                initial={
                  reducedMotion ? false : { opacity: 0 }
                }
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.5,
                  delay: reducedMotion ? 0 : 0.2,
                }}
                className="
                  text-[11px] sm:text-[13px]
                  font-medium tracking-wide
                  text-[#777777]
                "
              >
                {event.dates.display}
              </motion.p>
            </div>

            {/* Location */}
            <motion.p
              initial={
                reducedMotion ? false : { opacity: 0 }
              }
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="
                absolute inset-x-0 bottom-8
                text-center
                text-[10px] font-medium uppercase
                tracking-[0.25em]
                text-[#888888]
              "
            >
              Kathmandu, Nepal
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default InitialSiteLoader;
