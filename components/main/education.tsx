import { CERTIFICATIONS, EDUCATION } from "@/constants";

export const Education = () => {
  return (
    <section
      id="education"
      className="flex flex-col items-center justify-center py-16 px-6 md:px-10 z-[20] scroll-mt-20"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-10 text-center">
        Education &amp; Certifications
      </h1>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-xl border border-[#7042f855] bg-[#030014b3] backdrop-blur-md p-6 md:p-8 shadow-lg shadow-[#2A0E61]/30">
          <h2 className="text-2xl font-semibold text-white mb-6">Education</h2>
          <div className="flex flex-col gap-5">
            {EDUCATION.map((edu) => (
              <div
                key={`${edu.degree}-${edu.period}`}
                className="border-l-2 border-[#7042f8] pl-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-medium text-white">
                    {edu.degree}
                  </h3>
                  <span className="text-xs text-cyan-400">{edu.period}</span>
                </div>
                <p className="text-sm text-gray-300 mt-1">{edu.institution}</p>
                {edu.score && (
                  <p className="text-sm text-purple-300 mt-1">{edu.score}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#7042f855] bg-[#030014b3] backdrop-blur-md p-6 md:p-8 shadow-lg shadow-[#2A0E61]/30">
          <h2 className="text-2xl font-semibold text-white mb-6">
            Certifications
          </h2>
          <ul className="space-y-4 text-gray-300 text-sm md:text-base">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert}
                className="flex items-start gap-3 border-b border-[#2A0E61]/60 pb-3 last:border-b-0 last:pb-0"
              >
                <span className="mt-1.5 h-2 w-2 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400 shrink-0" />
                <span>{cert}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

