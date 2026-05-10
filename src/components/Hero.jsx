import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-[#6C63FF]/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-[#38BDF8]/10 blur-[120px] rounded-full"></div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          {/* Badge */}
          <div className="inline-block px-4 py-2 rounded-full border border-[#6C63FF]/40 bg-[#6C63FF]/10 text-sm text-[#c7c4ff] mb-6">
            Open to Opportunities 👋
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Riddhi <br />
            Lokegaonkar
          </h1>

          {/* Typing Text */}
          <div className="text-2xl md:text-3xl text-[#38BDF8] font-semibold mb-6 h-[50px]">
            <TypeAnimation
              sequence={[
                "Aspiring Data Analyst",
                2000,
                "Python & SQL Enthusiast",
                2000,
                "Power BI Dashboard Builder",
                2000,
                "Turning Data into Decisions",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          {/* Description */}
          <p className="text-gray-400 text-lg leading-relaxed max-w-xl mb-8">
            Computer Science graduate with hands-on experience in SQL,
            Python, and Power BI. Passionate about solving business
            problems using data and dashboard-driven insights.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mb-8">

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-7 py-3 rounded-xl bg-[#6C63FF] hover:bg-[#5b52ff] transition duration-300 font-semibold shadow-lg shadow-[#6C63FF]/20"
            >
              View Projects
            </motion.button>

            <motion.a
              href="/Riddhi_Lokegaonkar_resume.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-7 py-3 rounded-xl border border-white/10 hover:border-[#6C63FF] hover:bg-white/5 transition duration-300 font-semibold inline-flex items-center justify-center"
            >
              Download Resume
            </motion.a>

          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 text-gray-400 text-lg">

            <a
              href="https://github.com/RIDDHILOKE"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition duration-300"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/riddhi-lokegaonkar-82b943276/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition duration-300"
            >
              LinkedIn
            </a>

            <a
              href="mailto:riddhi.lokegaonkar2005@gmail.com"
              className="hover:text-white transition duration-300"
            >
              Email
            </a>

          </div>

        </motion.div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="hidden md:flex items-center justify-center"
        >

          <div className="relative w-[350px] h-[350px] rounded-full border border-[#6C63FF]/20 flex items-center justify-center">

            {/* Outer Ring */}
            <div className="absolute w-[350px] h-[350px] rounded-full border border-[#6C63FF]/20"></div>

            {/* Middle Ring */}
            <div className="absolute w-[280px] h-[280px] rounded-full border border-[#38BDF8]/20 animate-pulse"></div>

            {/* Center Glow */}
            <div className="absolute w-[180px] h-[180px] rounded-full bg-[#6C63FF]/10 backdrop-blur-xl border border-[#6C63FF]/20"></div>

            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute top-10 left-10 px-4 py-2 rounded-xl bg-[#13131A]/90 backdrop-blur-xl border border-white/10 shadow-xl"
            >
              <p className="text-sm text-gray-400">SQL</p>
              <h3 className="font-bold text-white">Analytics</h3>
            </motion.div>

            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute bottom-10 right-10 px-4 py-2 rounded-xl bg-[#13131A]/90 backdrop-blur-xl border border-white/10 shadow-xl"
            >
              <p className="text-sm text-gray-400">Power BI</p>
              <h3 className="font-bold text-white">Dashboards</h3>
            </motion.div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Hero;