"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { slideInFromTop } from "@/lib/motion";
import { withBasePath } from "@/lib/utils";

export const Encryption = () => {
  return (
    <section className="flex flex-row relative items-center justify-center min-h-[540px] md:min-h-[70vh] w-full h-full z-[20] overflow-hidden py-12">
      <div className="absolute w-auto h-auto top-4 md:top-0 z-[10] px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={slideInFromTop}
          className="text-[32px] md:text-[40px] font-medium text-center text-gray-200"
        >
          Security{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            &amp;
          </span>{" "}
          Cloud Architecture.
        </motion.div>
      </div>

      <div className="flex flex-col items-center justify-center translate-y-[-20px] md:translate-y-[-30px] relative z-[20] w-auto h-auto">
        <div className="flex flex-col items-center group cursor-pointer w-auto h-auto">
          <Image
            src="/lock-top.png"
            alt="Lock top"
            width={50}
            height={50}
            className="translate-y-5 transition-all duration-200 group-hover:translate-y-11"
          />
          <Image
            src="/lock-main.png"
            alt="Lock main"
            width={70}
            height={70}
            className="z-10"
          />
        </div>

        <div className="Welcome-box px-[15px] py-[4px] z-[20] border my-[20px] border-[#7042F88B] opacity-[0.9]">
          <span className="Welcome-text text-[12px]">
            JWT · BCrypt · SHA-256 · RBAC
          </span>
        </div>
      </div>

      <div className="absolute z-[20] bottom-[16px] px-[16px]">
        <div className="cursive text-[20px] font-medium text-center text-gray-300">
          Securing APIs and workloads from Spring Boot to AWS EC2 &amp; S3.
        </div>
      </div>

      <div className="w-full h-full flex items-center justify-center absolute inset-0 z-0 pointer-events-none">
        <video
          loop
          muted
          autoPlay
          playsInline
          preload="false"
          className="w-full h-auto opacity-85"
        >
          <source src={withBasePath("/videos/encryption-bg.webm")} type="video/webm" />
        </video>
      </div>
    </section>
  );
};
