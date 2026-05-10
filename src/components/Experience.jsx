import SectionWrapper from "./SectionWrapper";

function Experience() {
  return (
    <SectionWrapper>

      <section
        id="experience"
        className="py-28 px-6"
      >
        <div className="max-w-6xl mx-auto">

          {/* Heading */}
          <div className="mb-16">
            <p className="text-[#38BDF8] font-medium mb-3">
              Experience
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Professional Experience
            </h2>
          </div>

          {/* Experience Card */}
          <div className="bg-[#13131A]/80 border border-white/10 rounded-3xl p-8 hover:border-[#6C63FF]/40 transition duration-300">

            {/* Top */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

              <div>
                <h3 className="text-3xl font-semibold text-white mb-2">
                  Web Development Intern
                </h3>

                <p className="text-[#38BDF8] font-medium text-lg">
                  SORT · Mumbai, India
                </p>
              </div>

              <div className="px-5 py-2 rounded-full bg-[#0D0D14] border border-white/10 text-gray-300 text-sm w-fit">
                March 2025 — June 2025
              </div>

            </div>

            {/* Description */}
            <div className="space-y-5">

              <div className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-[#6C63FF] mt-3"></div>

                <p className="text-gray-400 leading-relaxed">
                  Assisted in analyzing UI performance metrics and identifying areas for improvement across frontend workflows.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-[#6C63FF] mt-3"></div>

                <p className="text-gray-400 leading-relaxed">
                  Worked on debugging and resolving frontend issues within a collaborative development environment.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-[#6C63FF] mt-3"></div>

                <p className="text-gray-400 leading-relaxed">
                  Collaborated with team members on feature development, testing, and QA processes.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

    </SectionWrapper>
  );
}

export default Experience;