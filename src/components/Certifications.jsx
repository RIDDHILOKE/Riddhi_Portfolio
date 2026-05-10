import SectionWrapper from "./SectionWrapper";
const certifications = [
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte × Forage",
    year: "2024",
    status: "Completed",
  },

  {
    title: "Python Programming Certificate",
    issuer: "GeeksforGeeks",
    year: "2024",
    status: "Completed",
  },

  {
    title: "Data Science Bootcamp",
    issuer: "GeeksforGeeks",
    year: "Ongoing",
    status: "In Progress",
  },

  {
    title: "Data Engineering Fundamentals",
    issuer: "Online Platform",
    year: "Ongoing",
    status: "In Progress",
  },
];

function Certifications() {
  return (
  <SectionWrapper>
    <section
      id="certifications"
      className="py-28 px-6 bg-[#0D0D14]"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-16">
          <p className="text-[#38BDF8] font-medium mb-3">
            Certifications
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Continuous Learning & Growth
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-[#13131A]/80 border border-white/10 rounded-3xl p-7 hover:border-[#6C63FF]/40 transition duration-300"
            >

              {/* Top */}
              <div className="flex items-start justify-between gap-4 mb-6">

                <div>
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    {cert.title}
                  </h3>

                  <p className="text-[#38BDF8] font-medium">
                    {cert.issuer}
                  </p>
                </div>

                <div
                  className={`px-4 py-2 rounded-full text-sm border ${
                    cert.status === "Completed"
                      ? "bg-green-500/10 text-green-400 border-green-500/20"
                      : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                  }`}
                >
                  {cert.status}
                </div>

              </div>

              {/* Bottom */}
              <div className="text-gray-400">
                {cert.year}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  </SectionWrapper>
);
}
export default Certifications;