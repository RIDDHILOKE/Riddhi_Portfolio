function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0D0D14] px-6 py-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left */}
        <div className="text-center md:text-left">

          <h3 className="text-2xl font-bold text-white mb-2">
            Riddhi Lokegaonkar
          </h3>

          <p className="text-gray-400">
            Aspiring Data Analyst · SQL · Python · Power BI
          </p>

        </div>

        {/* Center Links */}
        <div className="flex items-center gap-6 text-gray-400 text-sm">

          <a
            href="#home"
            className="hover:text-white transition duration-300"
          >
            Home
          </a>

          <a
            href="#about"
            className="hover:text-white transition duration-300"
          >
            About
          </a>

          <a
            href="#skills"
            className="hover:text-white transition duration-300"
          >
            Skills
          </a>

          <a
            href="#projects"
            className="hover:text-white transition duration-300"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="hover:text-white transition duration-300"
          >
            Contact
          </a>

        </div>

        {/* Right */}
        <div className="flex items-center gap-5 text-gray-400">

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

      </div>

      {/* Bottom */}
      <div className="mt-8 text-center text-sm text-gray-500">
        © 2026 Riddhi Lokegaonkar. Built with React & Tailwind CSS.
      </div>
    </footer>
  );
}

export default Footer;