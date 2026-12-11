
import { Code2, BrainCircuit, Gauge, Database } from "lucide-react";

const highlights = [
    {
        icon: Database,
        title: "Data Engineering",
        description:
            "Designing scalable data pipelines and distributed processing solutions across cloud platforms.",
    },
     {
        icon: BrainCircuit,
        title: "AI & Automation",
        description:
            "Integrating AI agents, LLMs, and MCP to automate workflows and solve real-world problems.",
    },
    {
        icon: Code2,
        title: "Software Engineering",
        description:
            "Building modular, maintainable software with strong engineering fundamentals and clean architecture.",
    },
    {
        icon: Gauge,
        title: "Performance Optimization",
        description:
            "Optimizing application logic and data processing workflows for efficiency, reliability, and speed.",
    },
];

export const About = () => {
    return <section id="about" className="relative py-32 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Left Column */}
                <div className="space-y-8">
                    <div className="animate-fade-in">
                        <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">About Me</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
                        Beyond code,
                        <span className="font-serif italic font-noraml text-white"> building impact</span>
                    </h2>

                    <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
                        <p>
                            I'm a Data Analyst at Accenture and a Computer Science graduate from NIT Jalandhar with experience 
                            in large-scale data engineering solutions, AI-powered automation workflows, and building scalable backend systems. 
                            At Accenture, I work with technologies such as PySpark, Scala, AWS, Databricks, and Python to 
                            develop efficient data pipelines and automation frameworks. My experience also includes AI agent integrations 
                            using MCP, Claude and full-stack development with the MERN stack.
                        </p>
                    </div>

                    <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
                        <p className="text-lg font-medium italic text-foreground">
                            "I believe great engineering is about more than writing code — it's about solving complex problems, building 
                            reliable systems, and creating technology that makes a meaningful difference."
                        </p>
                    </div>
                </div>


                {/* Right Column - Highlights */}
                <div className="grid sm:grid-cols-2 gap-6 mt-12">
                    {highlights.map((item, idx) => (
                        <div key={idx} className="glass p-6 rounded-2xl animate-fade-in"
                             style={{animationDelay: `${(idx + 1) * 100}ms`}}>
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                                <item.icon className="w-6 h-6 text-primary"/>
                            </div>
                            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
}