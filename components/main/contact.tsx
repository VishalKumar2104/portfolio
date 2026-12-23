"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  FaCheck,
  FaCopy,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaFilePdf,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

import { PROFILE, SOCIALS } from "@/constants";
import { withBasePath } from "@/lib/utils";

type CopiedField = "email" | "phone" | null;

export const Contact = () => {
  const [copiedField, setCopiedField] = useState<CopiedField>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resumeHref = withBasePath(PROFILE.resume);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (value: string, field: Exclude<CopiedField, null>) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = setTimeout(() => {
        setCopiedField(null);
      }, 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-20 px-6 md:px-10 z-[20] relative scroll-mt-20"
    >
      <div className="text-center max-w-2xl mb-12">
        <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          Get In Touch
        </h1>
        <p className="mt-3 text-sm md:text-base text-gray-300 leading-relaxed">
          {PROFILE.seeking}
        </p>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Direct Contact Details */}
        <div className="lg:col-span-3 rounded-2xl border border-[#7042f855] bg-[#030014b3] backdrop-blur-md p-6 md:p-8 shadow-lg shadow-[#2A0E61]/30 flex flex-col gap-5">
          <h2 className="text-xl font-semibold text-white">Direct Contact</h2>

          {/* Email */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#2A0E61] bg-[#0b0620]/80 p-4 hover:border-[#7042f888] transition-colors">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-3.5 min-w-0 group"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1a0b3b] border border-[#7042f855] text-purple-300 group-hover:text-cyan-300 transition-colors">
                <FaEnvelope className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Email
                </p>
                <p className="text-sm md:text-base font-medium text-gray-100 group-hover:text-cyan-300 transition-colors truncate">
                  {PROFILE.email}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#7042f855] bg-[#1a0b3b]/80 px-3 py-1.5 text-xs font-medium text-gray-200 hover:border-[#7042f8] hover:text-white transition"
              >
                <span>Mail</span>
                <FaExternalLinkAlt className="h-3 w-3" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, "email")}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#7042f855] bg-[#1a0b3b]/80 px-3 py-1.5 text-xs font-medium text-gray-200 hover:border-cyan-400 hover:text-cyan-300 transition cursor-pointer"
              >
                {copiedField === "email" ? (
                  <>
                    <FaCheck
                      className="h-3.5 w-3.5 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <FaCopy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Phone */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#2A0E61] bg-[#0b0620]/80 p-4 hover:border-[#7042f888] transition-colors">
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-3.5 min-w-0 group"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1a0b3b] border border-[#7042f855] text-cyan-300 group-hover:text-purple-300 transition-colors">
                <FaPhoneAlt className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Phone
                </p>
                <p className="text-sm md:text-base font-medium text-gray-100 group-hover:text-cyan-300 transition-colors">
                  {PROFILE.phone}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#7042f855] bg-[#1a0b3b]/80 px-3 py-1.5 text-xs font-medium text-gray-200 hover:border-[#7042f8] hover:text-white transition"
              >
                <span>Call</span>
                <FaExternalLinkAlt className="h-3 w-3" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, "phone")}
                aria-label="Copy phone number"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#7042f855] bg-[#1a0b3b]/80 px-3 py-1.5 text-xs font-medium text-gray-200 hover:border-cyan-400 hover:text-cyan-300 transition cursor-pointer"
              >
                {copiedField === "phone" ? (
                  <>
                    <FaCheck
                      className="h-3.5 w-3.5 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <FaCopy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3.5 rounded-xl border border-[#2A0E61] bg-[#0b0620]/80 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1a0b3b] border border-[#7042f855] text-purple-300">
              <FaMapMarkerAlt className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-400">
                Location
              </p>
              <p className="text-sm md:text-base font-medium text-gray-200">
                {PROFILE.location}
              </p>
            </div>
          </div>

          {/* Resume */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#2A0E61] bg-[#0b0620]/80 p-4 hover:border-[#7042f888] transition-colors">
            <a
              href={resumeHref}
              download={PROFILE.resumeFileName}
              className="flex items-center gap-3.5 min-w-0 group flex-1"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1a0b3b] border border-[#7042f855] text-cyan-300 group-hover:text-purple-300 transition-colors">
                <FaFilePdf className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Resume
                </p>
                <p className="text-sm md:text-base font-medium text-gray-100 group-hover:text-cyan-300 transition-colors truncate">
                  {PROFILE.resumeFileName}
                </p>
                <p className="text-xs text-gray-400">PDF · Click to download</p>
              </div>
            </a>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={resumeHref}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#7042f855] bg-[#1a0b3b]/80 px-3 py-1.5 text-xs font-medium text-gray-200 hover:border-[#7042f8] hover:text-white transition"
              >
                <span>View</span>
                <FaExternalLinkAlt className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={resumeHref}
                download={PROFILE.resumeFileName}
                aria-label={`Download ${PROFILE.resumeFileName}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#7042f855] bg-[#1a0b3b]/80 px-3 py-1.5 text-xs font-medium text-gray-200 hover:border-cyan-400 hover:text-cyan-300 transition"
              >
                <FaDownload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download</span>
              </a>
            </div>
          </div>
        </div>

        {/* Profiles */}
        <div className="lg:col-span-2 rounded-2xl border border-[#7042f855] bg-[#030014b3] backdrop-blur-md p-6 md:p-8 shadow-lg shadow-[#2A0E61]/30 flex flex-col justify-between gap-5">
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              Developer Profiles
            </h2>
            <p className="text-sm text-gray-400 mb-5">
              Explore my repositories, professional profile, and{" "}
              {PROFILE.leetcodeSolved}.
            </p>

            <div className="flex flex-col gap-3">
              {SOCIALS.map(({ name, icon: Icon, link }) => (
                <Link
                  key={name}
                  href={link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between rounded-xl border border-[#2A0E61] bg-[#0b0620]/80 p-4 hover:border-[#7042f8] hover:bg-[#1a0b3b]/60 transition-all"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1a0b3b] border border-[#7042f855] text-white group-hover:text-cyan-300 transition-colors">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm md:text-base font-medium text-gray-100">
                        {name}
                      </p>
                      <p className="text-xs text-gray-400">
                        {name === "GitHub" && "VishalKumar2104"}
                        {name === "LinkedIn" && "vishal-k-a2493441b"}
                        {name === "LeetCode" && "vishal242006"}
                        {name === "Instagram" && "@vxshal_._official"}
                      </p>
                    </div>
                  </div>
                  <FaExternalLinkAlt
                    className="h-3.5 w-3.5 text-gray-400 group-hover:text-cyan-300 group-hover:translate-x-0.5 transition-all"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
