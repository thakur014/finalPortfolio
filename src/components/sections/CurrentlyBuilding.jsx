import SectionLabel from '../ui/SectionLabel';

export default function CurrentlyBuilding() {
  const bringItems = [
    {
      title: "Frontend Development",
      description: "Building responsive and user-friendly websites using HTML, CSS and JavaScript."
    },
    {
      title: "Problem Solving",
      description: "Regular DSA practice to strengthen logical thinking and coding skills."
    },
    {
      title: "Continuous Learning",
      description: "Learning React and modern frontend technologies while building practical projects."
    },
    {
      title: "Attention to Detail",
      description: "Focused on creating clean UI, smooth interactions and organized code."
    }
  ];

  const learningItems = [
    "React (Learning)",
    "Advanced JavaScript",
    "Modern UI Design",
    "Frontend Performance Optimization",
    "DSA (Arrays, Linked Lists, Strings, Recursion)",
    "Git & GitHub Workflow"
  ];

  return (
    <section 
      className="relative w-full bg-bg py-16 md:py-24 px-6 md:px-12 z-10 border-t border-line/10 text-left"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Label */}
        <SectionLabel index="06" title="GROWTH & CAPABILITIES" />

        {/* Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-12">
          {/* What I Bring Column */}
          <div className="lg:col-span-6 flex flex-col gap-6 h-full">
            <h2 className="font-display text-5xl sm:text-7xl tracking-tighter text-text-primary uppercase leading-none mb-6">
              WHAT I BRING
            </h2>
            <div className="flex flex-col gap-6 mt-4">
              {bringItems.map((item, idx) => (
                <div key={idx} className="flex flex-col gap-1.5 hover:translate-x-1 transition-transform duration-300">
                  <h3 className="font-heading text-base font-bold text-text-primary uppercase tracking-wide">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm text-text-secondary leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Currently Learning Column */}
          <div className="lg:col-span-6 w-full flex flex-col gap-6">
            <h2 className="font-display text-5xl sm:text-7xl tracking-tighter text-text-primary uppercase leading-none mb-6">
              CURRENTLY LEARNING
            </h2>
            <div className="border border-line/10 bg-bg-elevated/20 rounded-2xl p-6 md:p-8 font-mono text-xs md:text-sm text-text-secondary relative overflow-hidden flex flex-col gap-6 mt-4">
              {/* Dev log details decoration */}
              <div className="flex justify-between items-center border-b border-line/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-danger/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-accent/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-line" />
                </div>
                <span className="text-[10px] text-text-secondary/50 tracking-wider">LEARNING_LOG.SH</span>
              </div>

              {/* Log lines */}
              <div className="flex flex-col gap-5">
                {learningItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 leading-relaxed hover:text-text-primary transition-colors">
                    <span className="text-accent select-none">→</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Console status */}
              <div className="border-t border-line/10 pt-4 flex justify-between items-center text-[10px] text-text-secondary/50">
                <span>STATUS: SKILL_ACQUISITION</span>
                <span>THREAD: 0x4F8A9</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
