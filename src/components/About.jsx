import SectionWrapper from "./SectionWrapper";
function About() {
  return (
    <SectionWrapper>
      <section
        id="about"
        className="py-28 px-6 bg-[#0D0D14]"
      >
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="mb-16">
          <p className="text-[#38BDF8] font-medium mb-3">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Building insights from data.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-14 items-start">

          {/* Left Content */}
          <div>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
                I’m Riddhi Lokegaonkar, a Computer Science graduate from
                Ramnarain Ruia Autonomous College, Mumbai, with a Minor in Data Science.
            </p>

            <p className="text-gray-400 text-lg leading-relaxed mb-6">
                I enjoy working with real-world datasets, cleaning messy data,
                uncovering meaningful patterns through exploratory analysis,
                and building dashboards that communicate insights clearly.
            </p>

            <p className="text-gray-400 text-lg leading-relaxed">
                My focus is on strengthening my skills in SQL, Python,
                Power BI, and analytics-driven problem solving while building
                projects that solve practical business problems using data.
            </p>
            </div>

          {/* Right Cards */}
          <div className="grid sm:grid-cols-2 gap-5">

            <div className="bg-[#13131A]/80 border border-white/10 rounded-2xl p-6 hover:border-[#6C63FF]/40 transition duration-300">
              <h3 className="text-xl font-semibold text-white mb-3">
                Education
              </h3>

              <p className="text-gray-400 leading-relaxed">
                BSc Computer Science Graduate with a Minor in Data Science
                <br />
                Ramnarain Ruia Autonomous College
                <br />
                Mumbai
              </p>
            </div>

            <div className="bg-[#13131A]/80 border border-white/10 rounded-2xl p-6 hover:border-[#38BDF8]/40 transition duration-300">
              <h3 className="text-xl font-semibold text-white mb-3">
                Goal
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Become a Data Analyst or BI Developer focused on business insights and dashboard analytics.
              </p>
            </div>

            <div className="bg-[#13131A]/80 border border-white/10 rounded-2xl p-6 hover:border-[#6C63FF]/40 transition duration-300">
              <h3 className="text-xl font-semibold text-white mb-3">
                Interests
              </h3>

              <p className="text-gray-400 leading-relaxed">
                SQL, EDA, Dashboard Design, Business Intelligence, and Data Visualization.
              </p>
            </div>

            <div className="bg-[#13131A]/80 border border-white/10 rounded-2xl p-6 hover:border-[#38BDF8]/40 transition duration-300">
              <h3 className="text-xl font-semibold text-white mb-3">
                Currently Learning
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Advanced DAX, Machine Learning fundamentals, and Data Engineering basics.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
    </SectionWrapper>
  );
}

export default About;