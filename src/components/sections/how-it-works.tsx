import { FadeIn } from "@/components/fade-in";

const steps = [
    {
        number: 1,
        title: "Discovery",
        description: "Goals, constraints, current data, and quick wins.",
    },
    {
        number: 2,
        title: "Design Sprint",
        description: "Wireframes → sections → copy → prototypes for sign‑off.",
    },
    {
        number: 3,
        title: "Build & QA",
        description: "Liquid + performance budget, cross-device testing.",
    },
    {
        number: 4,
        title: "Launch & Scale",
        description: "Analytics, experiments, and growth sprints.",
    },
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-20 lg:py-32">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <FadeIn className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
                        How we work <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">together</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        A simple, reliable cadence that compounds results.
                    </p>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <FadeIn key={step.number} delay={index * 200}>
                            <div className="text-center">
                                <div className="mb-4">
                                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-xl">{step.number}</span>
                                </div>
                                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                                <p className="text-muted-foreground">{step.description}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HowItWorks;
