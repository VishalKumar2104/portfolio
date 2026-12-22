import { EXPERIENCE } from "@/constants";

export const Experience = () => {
  return (
    <section
      id="experience"
      className="flex flex-col items-center justify-center py-16 px-6 md:px-10 z-[20] scroll-mt-20"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-10 text-center">
        Experience
      </h1>

      <div className="w-full max-w-4xl flex flex-col gap-6">
        {EXPERIENCE.map((item) => (
          <div
            key={`${item.role}-${item.company}`}
            className="rounded-xl border border-[#7042f855] bg-[#030014b3] backdrop-blur-md p-6 md:p-8 shadow-lg shadow-[#2A0E61]/30"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
              <div>
                <h2 className="text-2xl font-semibold text-white">
                  {item.role}
                </h2>
                <p className="text-purple-300 font-medium">{item.company}</p>
              </div>
              <span className="text-sm text-cyan-400 border border-[#7042f855] bg-[#1a0b3b]/70 px-3 py-1 rounded-full w-fit">
                {item.duration}
              </span>
            </div>

            <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm md:text-base leading-relaxed">
              {item.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

