"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { useInView } from "react-intersection-observer";
import {
  FaBolt,
  FaChartLine,
  FaCog,
  FaCubes,
  FaDatabase,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaGlobe,
  FaHdd,
  FaJava,
  FaLayerGroup,
  FaLinux,
  FaNetworkWired,
  FaServer,
  FaSitemap,
  FaTable,
  FaUserShield,
} from "react-icons/fa";
import {
  SiGithubactions,
  SiHibernate,
  SiJsonwebtokens,
  SiMysql,
  SiNginx,
  SiSpringboot,
} from "react-icons/si";
import { TbApi, TbCloudComputing } from "react-icons/tb";

import { SKILL_CATEGORIES } from "@/constants";
import { withBasePath } from "@/lib/utils";

type SkillMeta = {
  icon: IconType;
  label: string;
};

type RingConfig = {
  id: string;
  radiusPercent: number;
  phaseOffsetDeg: number;
  orbitDurationSec: number;
  orbitDirection: 1 | -1;
  skills: readonly string[];
};

const SKILL_META: Record<string, SkillMeta> = {
  Java: { icon: FaJava, label: "Java" },
  SQL: { icon: FaDatabase, label: "SQL" },
  "Spring Boot": { icon: SiSpringboot, label: "Spring" },
  "REST APIs": { icon: TbApi, label: "REST" },
  "MVC Architecture": { icon: FaLayerGroup, label: "MVC" },
  "JPA/Hibernate": { icon: SiHibernate, label: "JPA" },
  JDBC: { icon: FaSitemap, label: "JDBC" },
  "JWT Authentication": { icon: SiJsonwebtokens, label: "JWT" },
  EC2: { icon: FaServer, label: "EC2" },
  S3: { icon: FaHdd, label: "S3" },
  IAM: { icon: FaUserShield, label: "IAM" },
  VPC: { icon: FaNetworkWired, label: "VPC" },
  DynamoDB: { icon: FaTable, label: "Dynamo" },
  CloudFront: { icon: FaGlobe, label: "CFront" },
  CloudWatch: { icon: FaChartLine, label: "CWatch" },
  Lambda: { icon: FaBolt, label: "Lambda" },
  Docker: { icon: FaDocker, label: "Docker" },
  Linux: { icon: FaLinux, label: "Linux" },
  Git: { icon: FaGitAlt, label: "Git" },
  GitHub: { icon: FaGithub, label: "GitHub" },
  "GitHub Actions (CI/CD)": { icon: SiGithubactions, label: "CI/CD" },
  Nginx: { icon: SiNginx, label: "Nginx" },
  systemd: { icon: FaCog, label: "systemd" },
  MySQL: { icon: SiMysql, label: "MySQL" },
  H2: { icon: FaDatabase, label: "H2" },
  DBMS: { icon: FaCubes, label: "DBMS" },
};

const DEFAULT_META: SkillMeta = {
  icon: TbCloudComputing,
  label: "Skill",
};

const RADAR_RINGS: readonly RingConfig[] = [
  {
    id: "center",
    radiusPercent: 0,
    phaseOffsetDeg: 0,
    orbitDurationSec: 0,
    orbitDirection: 1,
    skills: ["Java"],
  },
  {
    id: "inner",
    radiusPercent: 17,
    phaseOffsetDeg: -90,
    orbitDurationSec: 48,
    orbitDirection: 1,
    skills: ["Spring Boot", "EC2", "Docker", "MySQL", "GitHub"],
  },
  {
    id: "middle",
    radiusPercent: 30.5,
    phaseOffsetDeg: -56,
    orbitDurationSec: 68,
    orbitDirection: -1,
    skills: [
      "SQL",
      "REST APIs",
      "JWT Authentication",
      "S3",
      "Linux",
      "Git",
      "Nginx",
      "H2",
      "JPA/Hibernate",
    ],
  },
  {
    id: "outer",
    radiusPercent: 44,
    phaseOffsetDeg: -79,
    orbitDurationSec: 88,
    orbitDirection: 1,
    skills: [
      "MVC Architecture",
      "JDBC",
      "IAM",
      "VPC",
      "DynamoDB",
      "CloudFront",
      "CloudWatch",
      "Lambda",
      "GitHub Actions (CI/CD)",
      "systemd",
      "DBMS",
    ],
  },
];

const ACTIVE_SKILLS = new Set<string>(
  SKILL_CATEGORIES.filter((group) => group.category !== "Core Concepts").flatMap(
    (group) => group.items
  )
);

type PlacedSkill = {
  name: string;
  label: string;
  icon: IconType;
  left: string;
  top: string;
  index: number;
};

type PlacedRing = {
  id: string;
  orbitDurationSec: number;
  orbitDirection: 1 | -1;
  items: PlacedSkill[];
};

let globalSkillIndex = 0;

const PLACED_RINGS: PlacedRing[] = RADAR_RINGS.map((ring) => {
  const ringSkills = ring.skills.filter((skill) => ACTIVE_SKILLS.has(skill));
  const count = ringSkills.length;

  const items: PlacedSkill[] = ringSkills.map((name, index) => {
    const meta = SKILL_META[name] ?? { icon: DEFAULT_META.icon, label: name };
    const angleDeg =
      ring.radiusPercent === 0
        ? 0
        : ring.phaseOffsetDeg + (360 / count) * index;
    const angleRad = (angleDeg * Math.PI) / 180;
    const x =
      ring.radiusPercent === 0
        ? 50
        : 50 + ring.radiusPercent * Math.cos(angleRad);
    const y =
      ring.radiusPercent === 0
        ? 50
        : 50 + ring.radiusPercent * Math.sin(angleRad);

    const placed: PlacedSkill = {
      name,
      label: meta.label,
      icon: meta.icon,
      left: `${x.toFixed(3)}%`,
      top: `${y.toFixed(3)}%`,
      index: globalSkillIndex++,
    };

    return placed;
  });

  return {
    id: ring.id,
    orbitDurationSec: ring.orbitDurationSec,
    orbitDirection: ring.orbitDirection,
    items,
  };
});

const tileVariants = {
  hidden: { opacity: 0, scale: 0.78 },
  visible: { opacity: 1, scale: 1 },
};

const ANIMATION_DELAY = 0.06;

export const HeroSkillsRadar = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <div
      ref={ref}
      aria-label="Technical skills radar"
      className="relative w-full max-w-[600px] lg:min-w-[468px] aspect-square mx-auto select-none"
    >
      {/* Subtle radar grid extracted from public/hero-bg.svg with bottom-edge fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[6%] rounded-full opacity-35 bg-[conic-gradient(from_0deg,rgba(167,139,250,0.22)_0deg,rgba(56,189,248,0.08)_36deg,transparent_95deg)]"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath("/hero-grid.svg")}
          alt=""
          className="relative h-full w-full object-contain"
        />
      </div>

      {/* Orbiting translucent white-icon glass tiles with staggered Framer Motion reveal */}
      {PLACED_RINGS.map((ring) => {
        const isOrbiting = ring.orbitDurationSec > 0;
        const ringRotation = isOrbiting ? 360 * ring.orbitDirection : 0;

        return (
          <motion.div
            key={ring.id}
            animate={isOrbiting ? { rotate: ringRotation } : undefined}
            transition={
              isOrbiting
                ? {
                    duration: ring.orbitDurationSec,
                    repeat: Infinity,
                    ease: "linear",
                  }
                : undefined
            }
            className="pointer-events-none absolute inset-0"
          >
            {ring.items.map((skill) => {
              const Icon = skill.icon;

              return (
                <div
                  key={skill.name}
                  style={{ left: skill.left, top: skill.top }}
                  className="pointer-events-auto absolute z-10 -translate-x-1/2 -translate-y-1/2 hover:z-30 focus-within:z-30"
                >
                  <motion.div
                    initial="hidden"
                    variants={tileVariants}
                    animate={inView ? "visible" : "hidden"}
                    transition={{
                      delay: skill.index * ANIMATION_DELAY,
                      duration: 0.35,
                      ease: "easeOut",
                    }}
                  >
                    <motion.div
                      animate={
                        isOrbiting
                          ? { rotate: -ringRotation }
                          : { scale: [1, 1.04, 1] }
                      }
                      transition={
                        isOrbiting
                          ? {
                              duration: ring.orbitDurationSec,
                              repeat: Infinity,
                              ease: "linear",
                            }
                          : {
                              duration: 4,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }
                      }
                      title={skill.name}
                      aria-label={skill.name}
                      tabIndex={0}
                      className="group relative flex h-[40px] w-[40px] sm:h-[54px] sm:w-[54px] lg:h-[60px] lg:w-[60px] flex-col items-center justify-center gap-0.5 sm:gap-1 rounded-[14px] bg-white/[0.08] border border-white/20 backdrop-blur-md p-1 shadow-[0_4px_20px_rgba(3,0,20,0.45)] transition-all duration-200 hover:scale-110 hover:border-white/45 hover:bg-white/[0.15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                    >
                      <Icon
                        className="h-4 w-4 sm:h-5 sm:w-5 lg:h-[22px] lg:w-[22px] shrink-0 text-white transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span className="max-w-full truncate px-0.5 text-[8px] sm:text-[9px] lg:text-[10px] font-medium leading-none tracking-tight text-white/90 text-center">
                        {skill.label}
                      </span>

                      <span
                        role="tooltip"
                        className="pointer-events-none absolute bottom-full mb-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/20 bg-[#030014]/90 px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        {skill.name}
                      </span>
                    </motion.div>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        );
      })}
    </div>
  );
};
