import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

function Contact() {
  const form = useRef();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    emailjs
      .sendForm(
        "service_m46p7cj",
        "template_uwgioej",
        form.current,
        "OlYJ5qxnwIROTn5D_"
      )
      .then(
        () => {
          setLoading(false);
          setSuccess("Message sent successfully!");

          form.current.reset();

          setTimeout(() => {
            setSuccess("");
          }, 4000);
        },
        () => {
          setLoading(false);
          setSuccess("Something went wrong. Try again.");
        }
      );
  };

  return (
    <SectionWrapper>

      <section
        id="contact"
        className="py-28 px-6"
      >
        <div className="max-w-4xl mx-auto">

          {/* Heading */}
          <div className="mb-16 text-center">

            <p className="text-[#38BDF8] font-medium mb-3">
              Contact
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Let’s Work Together
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Interested in collaborating, discussing opportunities,
              or simply connecting? Feel free to send a message.
            </p>

          </div>

          {/* Form */}
          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-[#13131A]/80 border border-white/10 rounded-3xl p-8 md:p-10 space-y-6 backdrop-blur-xl"
          >

            {/* Name */}
            <div>
              <label className="block mb-2 text-sm text-gray-300">
                Your Name
              </label>

              <input
                type="text"
                name="from_name"
                required
                placeholder="Enter your name"
                className="w-full px-5 py-4 rounded-xl bg-[#0D0D14] border border-white/10 focus:border-[#6C63FF] outline-none transition text-white"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 text-sm text-gray-300">
                Your Email
              </label>

              <input
                type="email"
                name="from_email"
                required
                placeholder="Enter your email"
                className="w-full px-5 py-4 rounded-xl bg-[#0D0D14] border border-white/10 focus:border-[#6C63FF] outline-none transition text-white"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block mb-2 text-sm text-gray-300">
                Message
              </label>

              <textarea
                name="message"
                required
                rows="6"
                placeholder="Write your message..."
                className="w-full px-5 py-4 rounded-xl bg-[#0D0D14] border border-white/10 focus:border-[#6C63FF] outline-none transition text-white resize-none"
              ></textarea>
            </div>

            {/* Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              disabled={loading}
              className="w-full py-4 rounded-xl bg-[#6C63FF] hover:bg-[#5b52ff] transition duration-300 font-semibold text-white shadow-lg shadow-[#6C63FF]/20"
            >
              {loading ? "Sending..." : "Send Message"}
            </motion.button>

            {/* Success Message */}
            {success && (
              <p className="text-center text-[#38BDF8] font-medium">
                {success}
              </p>
            )}

          </motion.form>

        </div>
      </section>

    </SectionWrapper>
  );
}

export default Contact;