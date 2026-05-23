import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";

const About = () => {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">

        <SectionTitle
          subtitle="Introduction"
          title="About Me"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-300 leading-relaxed text-lg">
              I’m a Full Stack MERN Developer with 1+ year of experience
              building scalable, responsive, and production-ready web
              applications.
            </p>

            <p className="text-gray-400 leading-relaxed text-lg mt-6">
              I specialize in developing scalable full stack web
              applications using the MERN stack, focusing on responsive
              frontend experiences, backend API development, and clean,
              maintainable architecture. I enjoy building modern user
              experiences and solving real-world development challenges.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <h3 className="text-3xl font-bold text-cyan-400">
                  1+
                </h3>

                <p className="text-gray-400 mt-2">
                  Years Experience
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <h3 className="text-3xl font-bold text-cyan-400">
                  5+
                </h3>

                <p className="text-gray-400 mt-2">
                  Projects Completed
                </p>
              </div>

            </div>
          </motion.div>

         <motion.div
  initial={{ opacity: 0, x: 80 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="relative"
>
  <div className="relative overflow-hidden bg-gradient-to-br from-cyan-400/10 to-blue-500/10 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl">

    <div className="absolute inset-0 bg-cyan-400/5 blur-3xl opacity-40" />

    <div className="relative z-10">

      <div className="flex items-center justify-between mb-8">

        <h3 className="text-2xl font-semibold">
          Full Stack Expertise
        </h3>

        <div className="px-4 py-2 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm">
          MERN Stack
        </div>

      </div>

      <div className="space-y-6">

        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-300">
              Frontend Development
            </p>

            <span className="text-cyan-400 text-sm">
              90%
            </span>
          </div>

          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "90%" }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="h-full bg-cyan-400 rounded-full"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-300">
              Backend & REST APIs
            </p>

            <span className="text-cyan-400 text-sm">
              82%
            </span>
          </div>

          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "82%" }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="h-full bg-cyan-400 rounded-full"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-300">
              Database Management
            </p>

            <span className="text-cyan-400 text-sm">
              75%
            </span>
          </div>

          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "75%" }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="h-full bg-cyan-400 rounded-full"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-300">
              Responsive UI & Performance
            </p>

            <span className="text-cyan-400 text-sm">
              92%
            </span>
          </div>

          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "92%" }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="h-full bg-cyan-400 rounded-full"
            />
          </div>
        </div>

      </div>

    </div>

  </div>
</motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;