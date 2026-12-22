import type { IconType } from "react-icons";
import {
  FaAws,
  FaBolt,
  FaChartLine,
  FaCloud,
  FaCode,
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
  FaLock,
  FaNetworkWired,
  FaServer,
  FaSitemap,
  FaTable,
  FaTerminal,
  FaUserShield,
} from "react-icons/fa";
import { MdSecurity } from "react-icons/md";
import {
  SiGithubactions,
  SiHibernate,
  SiJsonwebtokens,
  SiMysql,
  SiNginx,
  SiSpringboot,
} from "react-icons/si";
import { TbApi, TbBinaryTree, TbCloudComputing } from "react-icons/tb";

import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";
import { SKILL_CATEGORIES, SKILL_DATA } from "@/constants";
import { withBasePath } from "@/lib/utils";

type IconSpec = {
  icon: IconType;
  colorClass: string;
};

const SKILL_ICON_MAP: Record<string, IconSpec> = {
  Java: { icon: FaJava, colorClass: "text-orange-400" },
  SQL: { icon: FaDatabase, colorClass: "text-cyan-400" },
  "Spring Boot": { icon: SiSpringboot, colorClass: "text-emerald-400" },
  "REST APIs": { icon: TbApi, colorClass: "text-sky-400" },
  "MVC Architecture": { icon: FaLayerGroup, colorClass: "text-purple-400" },
  "JPA/Hibernate": { icon: SiHibernate, colorClass: "text-amber-300" },
  JDBC: { icon: FaSitemap, colorClass: "text-indigo-300" },
  "JWT Authentication": { icon: SiJsonwebtokens, colorClass: "text-pink-400" },
  EC2: { icon: FaServer, colorClass: "text-amber-400" },
  S3: { icon: FaHdd, colorClass: "text-emerald-400" },
  IAM: { icon: FaUserShield, colorClass: "text-rose-400" },
  VPC: { icon: FaNetworkWired, colorClass: "text-purple-400" },
  DynamoDB: { icon: FaTable, colorClass: "text-blue-400" },
  CloudFront: { icon: FaGlobe, colorClass: "text-cyan-400" },
  CloudWatch: { icon: FaChartLine, colorClass: "text-pink-400" },
  Lambda: { icon: FaBolt, colorClass: "text-orange-400" },
  Docker: { icon: FaDocker, colorClass: "text-sky-400" },
  Linux: { icon: FaLinux, colorClass: "text-yellow-300" },
  Git: { icon: FaGitAlt, colorClass: "text-orange-500" },
  GitHub: { icon: FaGithub, colorClass: "text-gray-200" },
  "GitHub Actions (CI/CD)": {
    icon: SiGithubactions,
    colorClass: "text-blue-400",
  },
  Nginx: { icon: SiNginx, colorClass: "text-emerald-400" },
  systemd: { icon: FaCog, colorClass: "text-gray-300" },
  MySQL: { icon: SiMysql, colorClass: "text-sky-300" },
  H2: { icon: FaDatabase, colorClass: "text-indigo-400" },
  DBMS: { icon: FaCubes, colorClass: "text-cyan-300" },
  "Data Structures and Algorithms": {
    icon: TbBinaryTree,
    colorClass: "text-purple-400",
  },
  "Object-Oriented Programming": {
    icon: FaCode,
    colorClass: "text-cyan-400",
  },
  "Role-Based Access Control": {
    icon: FaLock,
    colorClass: "text-emerald-400",
  },
};

const CATEGORY_ICON_MAP: Record<string, IconSpec> = {
  "Programming Languages": { icon: FaCode, colorClass: "text-orange-400" },
  "Backend Development": { icon: SiSpringboot, colorClass: "text-emerald-400" },
  "Cloud (AWS)": { icon: FaAws, colorClass: "text-amber-400" },
  "DevOps & Tools": { icon: FaTerminal, colorClass: "text-sky-400" },
  Databases: { icon: FaDatabase, colorClass: "text-cyan-400" },
  "Core Concepts": { icon: MdSecurity, colorClass: "text-purple-400" },
};

const DEFAULT_ICON: IconSpec = {
  icon: TbCloudComputing,
  colorClass: "text-purple-300",
};

export const Skills = () => {
  return (
    <section
      id="skills"
      className="flex flex-col items-center justify-center gap-6 h-full relative overflow-hidden py-20 px-6 md:px-16 scroll-mt-20"
    >
      <SkillText />

      <div className="flex flex-row justify-center flex-wrap mt-2 gap-6 items-center z-[20]">
        {SKILL_DATA.map((skill, i) => (
          <SkillDataProvider
            key={skill.skill_name}
            src={skill.image}
            name={skill.skill_name}
            width={skill.width}
            height={skill.height}
            index={i}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mt-8 z-[20]">
        {SKILL_CATEGORIES.map((group) => {
          const CategoryMeta =
            CATEGORY_ICON_MAP[group.category] ?? {
              icon: FaCloud,
              colorClass: "text-purple-400",
            };
          const CategoryIcon = CategoryMeta.icon;

          return (
            <div
              key={group.category}
              className="rounded-xl border border-[#7042f855] bg-[#030014b3] backdrop-blur-md p-6 shadow-lg shadow-[#2A0E61]/30 hover:border-[#7042f8aa] transition-colors duration-300"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1a0b3b] border border-[#7042f855]">
                  <CategoryIcon
                    className={`h-4 w-4 ${CategoryMeta.colorClass}`}
                  />
                </span>
                <h2 className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                  {group.category}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const spec = SKILL_ICON_MAP[item] ?? DEFAULT_ICON;
                  const ItemIcon = spec.icon;
                  return (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 text-xs md:text-sm text-gray-200 bg-[#1a0b3b]/80 border border-[#7042f844] hover:border-[#7042f8] hover:bg-[#241152]/90 px-3 py-1.5 rounded-full transition-colors duration-200"
                    >
                      <ItemIcon
                        className={`h-3.5 w-3.5 shrink-0 ${spec.colorClass}`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="w-full h-full inset-0 absolute pointer-events-none">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
          >
            <source src={withBasePath("/videos/skills-bg.webm")} type="video/webm" />
          </video>
        </div>
      </div>
    </section>
  );
};
