import SectionWrapper from "./SectionWrapper";
const skillCategories = [
  {
    title: "Analytics & BI",
    skills: [
      "SQL",
      "Power BI",
      "Excel",
      "DAX",
      "MySQL",
      "SQLite",
    ],
  },

  {
    title: "Programming & Libraries",
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "MongoDB",
    ],
  },

  {
    title: "Data Skills",
    skills: [
      "Data Cleaning",
      "EDA",
      "Dashboard Design",
      "KPI Reporting",
      "Statistical Analysis",
    ],
  },

  {
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
      "Firebase",
    ],
  },
];

function Skills() {
  return (
    <SectionWrapper>
      <section
        id="skills"
        className="py-28 px-6"
      >
        <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-16">
          <p className="text-[#38BDF8] font-medium mb-3">
            Skills & Tools
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Technologies I work with.
          </h2>
        </div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 gap-8">

          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-[#13131A]/80 border border-white/10 rounded-2xl p-7 hover:border-[#6C63FF]/40 transition duration-300"
            >

              <h3 className="text-2xl font-semibold text-white mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">

                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="px-4 py-2 rounded-xl bg-[#0D0D14] border border-white/10 text-gray-300 hover:border-[#38BDF8]/40 hover:text-white transition duration-300"
                  >
                    {skill}
                  </div>
                ))}

              </div>

            </div>
          ))}

        </div>

        {/* Soft Skills */}
        <div className="mt-16">

          <h3 className="text-2xl font-semibold text-white mb-6">
            Soft Skills
          </h3>

          <div className="flex flex-wrap gap-4">

            {[
              "Communication",
              "Problem Solving",
              "Analytical Thinking",
              "Teamwork",
              "Attention to Detail",
            ].map((skill, index) => (
              <div
                key={index}
                className="px-5 py-3 rounded-full bg-[#13131A] border border-white/10 text-gray-300 hover:border-[#6C63FF]/40 hover:text-white transition duration-300"
              >
                {skill}
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
    </SectionWrapper>
  );
}

export default Skills;