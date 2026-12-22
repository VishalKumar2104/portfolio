"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import { HeroSkillsRadar } from "@/components/sub/hero-skills-radar";
import { PROFILE } from "@/constants";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col-reverse lg:flex-row items-center justify-center px-6 md:px-20 mt-28 md:mt-40 w-full z-[20] gap-10"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[12px] border border-[#7042f88b] opacity-[0.9]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5 shrink-0" />
          <span className="Welcome-text text-[13px]">{PROFILE.headline}</span>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-4 mt-4 text-4xl md:text-6xl font-bold text-white max-w-[650px] w-auto h-auto"
        >
          <h1>
            Hi, I&apos;m{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              {PROFILE.name}
            </span>
            .
          </h1>
          <span className="text-2xl md:text-4xl font-semibold text-gray-200">
            Building scalable Java &amp; AWS cloud backends.
          </span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-base md:text-lg text-gray-400 my-2 max-w-[640px] leading-relaxed"
        >
          {PROFILE.summary}
        </motion.p>

        <motion.p
          variants={slideInFromLeft(0.9)}
          className="text-sm text-purple-300 max-w-[640px]"
        >
          {PROFILE.location} · {PROFILE.seeking}
        </motion.p>

        <motion.div
          variants={slideInFromLeft(1)}
          className="flex flex-wrap gap-4 mt-2"
        >
          <a
            href="#projects"
            className="py-2.5 px-6 button-primary text-center text-white cursor-pointer rounded-lg"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="py-2.5 px-6 border border-[#7042f88b] bg-[#03001480] hover:bg-[#7042f822] text-center text-gray-200 cursor-pointer rounded-lg transition"
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full flex justify-center items-center"
      >
        <HeroSkillsRadar />
      </motion.div>
    </motion.div>
  );
};
