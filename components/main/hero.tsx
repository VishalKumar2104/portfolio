import { HeroContent } from "@/components/sub/hero-content";
import { withBasePath } from "@/lib/utils";

export const Hero = () => {
  return (
    <section
      id="about-me"
      className="relative flex flex-col h-full w-full overflow-x-clip scroll-mt-20"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="rotate-180 absolute top-[-340px] left-0 w-full h-full object-cover -z-20 pointer-events-none"
      >
        <source src={withBasePath("/videos/blackhole.webm")} type="video/webm" />
      </video>

      <HeroContent />
    </section>
  );
};
