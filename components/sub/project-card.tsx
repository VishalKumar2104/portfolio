import Image from "next/image";
import Link from "next/link";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

type ProjectCardProps = {
  src: string;
  title: string;
  stack: string;
  description: string;
  link: string;
};

export const ProjectCard = ({
  src,
  title,
  stack,
  description,
  link,
}: ProjectCardProps) => {
  const badges = stack
    .split("·")
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <Link
      href={link}
      target="_blank"
      rel="noreferrer noopener"
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#2A0E61] bg-[#030014b3] backdrop-blur-md shadow-lg shadow-[#2A0E61]/25 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7042f8] hover:shadow-xl hover:shadow-[#7042f8]/20 h-full"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#2A0E61]/70 bg-[#08031c]">
        <Image
          src={src}
          alt={title}
          width={1200}
          height={750}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030014] via-[#030014]/20 to-transparent opacity-80" />
      </div>

      <div className="relative flex flex-1 flex-col justify-between p-6 gap-4">
        <div className="flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-xl md:text-2xl font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 transition-colors">
              {title}
            </h2>
            <FaExternalLinkAlt
              className="mt-1.5 h-3.5 w-3.5 shrink-0 text-gray-400 group-hover:text-cyan-400 transition-colors"
              aria-hidden="true"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-[#7042f855] bg-[#1a0b3b]/80 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300"
              >
                {badge}
              </span>
            ))}
          </div>

          <p className="text-sm text-gray-300 leading-relaxed">{description}</p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#2A0E61]/60 text-xs font-medium text-purple-300 group-hover:text-cyan-300 transition-colors">
          <span className="inline-flex items-center gap-2">
            <FaGithub className="h-4 w-4" aria-hidden="true" />
            <span>View Source on GitHub</span>
          </span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
};
