const projects = [
  {
    title: "Customer Churn Analysis Dashboard",
    tools: ["Python", "SQL", "Power BI"],
    description:
      "Analyzed 10,000+ telecom customer records to identify churn drivers and built an interactive dashboard for business insights.",
    highlights: [
      "Identified churn patterns across customer tenure and contract types",
      "Built KPI-driven Power BI dashboard with filters and drilldowns",
      "Performed data cleaning and EDA using Pandas",
    ],
    github: "https://github.com/RIDDHILOKE",
  },

  {
    title: "Supply Chain Management System",
    tools: ["Python", "SQLite", "SQL"],
    description:
      "Designed a normalized relational database system for inventory and supplier management with reporting features.",
    highlights: [
      "Created 6 normalized database tables",
      "Wrote complex SQL queries using JOINs and aggregations",
      "Generated inventory and supplier performance reports",
    ],
    github: "https://github.com/RIDDHILOKE",
  },

  {
    title: "Event Management Platform",
    tools: ["React", "Firebase", "JavaScript"],
    description:
      "Built a real-time event platform with Firebase integration and admin analytics views for event organizers.",
    highlights: [
      "Integrated real-time Firebase database listeners",
      "Tracked registrations and attendance analytics",
      "Displayed revenue and event metrics dynamically",
    ],
    github: "https://github.com/RIDDHILOKE",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="py-28 px-6 bg-[#0D0D14]"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-16">
          <p className="text-[#38BDF8] font-medium mb-3">
            Projects
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Real datasets. Real problems. Real insights.
          </h2>

          <p className="text-gray-400 text-lg max-w-3xl">
            Projects focused on analytics, dashboard creation, database design,
            and solving business problems using data-driven approaches.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#13131A]/90 border border-white/10 rounded-3xl overflow-hidden hover:border-[#6C63FF]/40 transition duration-300 group"
            >

              {/* Top Gradient */}
              <div className="h-40 bg-gradient-to-br from-[#6C63FF]/80 to-[#38BDF8]/60 relative">

                <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                  {project.tools.map((tool, toolIndex) => (
                    <span
                      key={toolIndex}
                      className="px-3 py-1 rounded-full bg-black/30 backdrop-blur-md text-white text-sm border border-white/10"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

              </div>

              {/* Content */}
              <div className="p-7">

                <h3 className="text-2xl font-semibold text-white mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="space-y-3 mb-8">

                  {project.highlights.map((highlight, highlightIndex) => (
                    <div
                      key={highlightIndex}
                      className="flex items-start gap-3"
                    >

                      <div className="w-2 h-2 rounded-full bg-[#38BDF8] mt-2"></div>

                      <p className="text-gray-300 text-sm leading-relaxed">
                        {highlight}
                      </p>

                    </div>
                  ))}

                </div>

                {/* Button */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full px-5 py-3 rounded-xl bg-[#6C63FF] hover:bg-[#5b52ff] transition duration-300 font-semibold text-white"
                >
                  View Project
                </a>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;