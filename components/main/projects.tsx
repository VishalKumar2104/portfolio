import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS } from "@/constants";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center py-20 px-6 md:px-10 z-[20] relative scroll-mt-20"
    >
      <div className="text-center max-w-2xl mb-12">
        <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          My Projects
        </h1>
        <p className="mt-2 text-sm md:text-base text-gray-400">
          Production-oriented Java Spring Boot backends deployed with MySQL,
          Nginx, and AWS EC2/S3.
        </p>
      </div>

      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.title}
            src={project.image}
            title={project.title}
            stack={project.stack}
            description={project.description}
            link={project.link}
          />
        ))}
      </div>
    </section>
  );
};
