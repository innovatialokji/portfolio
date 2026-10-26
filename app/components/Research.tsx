
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiChevronDown, FiCpu, FiShield, FiFeather } from "react-icons/fi";
const research = [
  {
    number: "01",
    area: "Artificial Intelligence • Big Data",
    title:
      "Machine Learning and Big Data: Synergy, Challenges, and Advancements",
    description:
      "An exploration of how Machine Learning and Big Data complement each other, along with their applications, challenges, and emerging advancements in intelligent systems.",
    type: "Conference Research",
    icon: FiCpu,
    focus: [
      "Relationship between machine learning and large-scale data.",
      "Applications and challenges in intelligent systems.",
      "Emerging opportunities for data-driven innovation.",
    ],
  },
  {
    number: "02",
    area: "Deep Learning • IoT Security",
    title: "A Cutting-Edge Deep Learning Method for Enhancing IoT Security",
    description:
      "Research exploring how deep learning techniques can strengthen Internet of Things security and help address emerging cybersecurity challenges.",
    type: "Conference Research",
    icon: FiShield,
    focus: [
      "Security challenges in connected IoT environments.",
      "Potential applications of deep learning in threat detection.",
      "Opportunities for improving intelligent security systems.",
    ],
  },
  {
    number: "03",
    area: "Environmental Technology • Biotechnology",
    title:
      "Plastic Degradation & Ethanol Production using Galleria mellonella",
    description:
      "An interdisciplinary research project exploring the potential of Galleria mellonella in plastic degradation and investigating possibilities for converting plastic waste into useful products.",
    type: "Research Project",
    icon: FiFeather,
    focus: [
      "Investigating biological approaches to plastic degradation.",
      "Exploring possible pathways for waste valorization.",
      "Connecting biotechnology with environmental sustainability.",
    ],
  },
];

export default function Research() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section
      id="research"
      className="relative overflow-hidden bg-[#0B1120] px-6 py-24 text-white"
    >
      {/* Ambient Glow */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 70, 0], y: [0, -50, 0] }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-0 top-1/4 h-80 w-80 rounded-full bg-blue-600/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            Research & Exploration
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Exploring <span className="text-blue-500">Innovation</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Exploring ideas at the intersection of artificial intelligence,
            connected systems, cybersecurity, and environmental innovation.
          </p>
        </div>

        {/* Research Cards */}
        <div className="space-y-6">
          {research.map((paper) => {
            const Icon = paper.icon;
            const isExpanded = expanded === paper.number;
            const detailsId = `research-details-${paper.number}`;

            return (
              <motion.article
                key={paper.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111827]/80 p-7 backdrop-blur-sm transition-colors duration-300 hover:border-blue-500/50 hover:shadow-[0_0_35px_rgba(59,130,246,0.12)] md:p-9"
              >
                <div className="flex flex-col gap-7 md:flex-row">
                  {/* Number */}
                  <div className="flex shrink-0 items-start justify-between md:block">
                    <p className="text-4xl font-bold text-blue-500/30 transition-colors group-hover:text-blue-500/60">
                      {paper.number}
                    </p>

                    <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 md:mt-5">
                      <Icon
                        aria-hidden="true"
                        className="text-blue-400"
                        size={23}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex flex-wrap items-center gap-3">
                      <span className="text-sm font-semibold text-blue-400">
                        {paper.area}
                      </span>

                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-400">
                        {paper.type}
                      </span>
                    </div>

                    <h3 className="mb-4 text-2xl font-bold leading-tight transition-colors group-hover:text-blue-400 md:text-3xl">
                      {paper.title}
                    </h3>

                    <p className="max-w-4xl leading-7 text-gray-400">
                      {paper.description}
                    </p>

                    {/* Expand Details */}
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={detailsId}
                      onClick={() =>
                        setExpanded(isExpanded ? null : paper.number)
                      }
                      className="mt-6 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-blue-400 transition hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#111827]"
                    >
                      {isExpanded ? "Hide Research Focus" : "Explore Research"}
                      {isExpanded ? (
                        <FiChevronDown
                          className="rotate-180 transition-transform"
                          aria-hidden="true"
                        />
                      ) : (
                        <FiArrowUpRight aria-hidden="true" />
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={detailsId}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-6 border-t border-white/10 pt-5">
                            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-300">
                              Research Focus
                            </h4>

                            <ul className="space-y-3">
                              {paper.focus.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-3 text-sm leading-6 text-gray-400"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                                  />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Research Note */}
        <p className="mt-8 text-center text-sm leading-6 text-gray-500">
          Research topics and project descriptions are presented for
          informational purposes. Publication details will be added when
          officially available.
        </p>
      </div>
    </section>
  );
}
