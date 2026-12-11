import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const projects = [
    {
        title: "Resume Enhancer",
        description:
            "An AI-powered ATS resume analyzer that evaluates resumes, identifies improvement areas, generates tailored bullet-point suggestions, and tracks resume versions with detailed comparisons.",
        image: "/projects/Project.png",
        tags: ["React", "Node.js", "Express.js", "MongoDB", "Google Gemini AI"],
        link: "https://resume-enhancer-seven-azure.vercel.app",
        github: "https://github.com/shashank1213/resume-enhancer",
    },
]

export const Projects = () => {
    return <section id="projects" className="relative py-32 overflow-hidden">
        {/* BG Glows */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-6 relative z-10">
            {/* Section Header */}
            <div className="text-center mx-auto max-w-3xl mb-16">
                <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">Featured Work</span>
                <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
                    Projects that <span className="font-serif italic font-normal text-white">make an impact.</span>
                </h2>
                <p className="text-muted-foreground animate-fade-in animation-delay-200">
                    A selection of my recent work, from complex web applications to
                    innovative tools that solve real-world problems.
                </p>
            </div>


            {/* Projects Grid */}
            <div className={`grid grid-cols-1 gap-8 ${projects.length === 1 ? "md:grid-cols-1 justify-items-center" : "md:grid-cols-2"}`}>
                {projects.map((project, idx) => (
                    <div key={idx} className={`group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1 ${
                                        projects.length === 1 ? "w-full max-w-2xl" : "w-full"}`}
                        style={{ animationDelay: `${(idx + 1) * 100}ms` }}>
                        <div className="relative overflow-hidden aspect-video">
                            <img src={project.image} alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-800 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />

                            {/* Overlay Links */}
                            <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <a href={project.link} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all">
                                    <ArrowUpRight className="w-5 h-5" />
                                </a>
                                <a href={project.github} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all">
                                    <FaGithub className="w-5 h-5" />
                                </a>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 space-y-4">
                            <div className="flex items-start justify-between">
                                <h3 className="text-xl font-semibold group-hover:text-primary transition-colors duration-300">{project.title}</h3>
                                <ArrowUpRight className="w-6 h-6 text-muter-foreground group-hover:text-primary group-hover:translate-x-2 group-hover:translate-y-1 transition-all duration-800" />
                            </div>
                            <p className="text-muted-foreground text-sm">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag, idx) => (
                                    <span key={idx} className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
}