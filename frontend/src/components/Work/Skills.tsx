"use client";

import { useThemeStore } from "@/src/Zustand_Store/ThemeStore";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Skills data for each category
const skillsData = {
  languages: ["Python", "TypeScript", "JavaScript", "SQL", "C++", "Java"],
  dataAndML: [
    "Excel",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "EDA",
    "Statistics",
    "Scikit-Learn",
    "Regression",
    "Random Forest",
    "K-Means",
  ],
  deepLearningAndGenAI: [
    "Neural Networks",
    "Backpropagation",
    "CNNs",
    "Embeddings",
    "Vector Search",
    "RAG",
    "LLM Agents",
    "LangChain",
    "LangGraph",
    "Llama 3.1",
  ],
  tools: [
    "Next.js",
    "React",
    "Node.js",
    "FastAPI",
    "Docker",
    "AWS",
    "PostgreSQL",
    "Redis",
    "Git & GitHub",
    "Postman",
  ],
};

const Skills = () => {
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const getScrollAmount = () => {
        if (!containerRef.current) return 0;
        return Math.max(0, containerRef.current.scrollWidth - window.innerWidth);
      };

      gsap.to(containerRef.current, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getScrollAmount() || window.innerHeight * 0.5}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    if (typeof document !== "undefined" && document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  const handleCardClick = (cardName: string) => {
    setActiveCard(activeCard === cardName ? null : cardName);
  };

  const { primaryColor, secondaryColor } = useThemeStore();

  return (
    <section className="relative">
      {/* Heading scrolls normally */}
      <h1
        className="px-6 sm:px-10 lg:px-[200px] md:px-[120px] font-coolvetica text-md tracking-[4px] opacity-70 mb-[8vh]"
        style={{ color: secondaryColor }}
      >
        SKILLS
      </h1>

      {/* Scroll spacer */}
      <div className="relative h-screen overflow-hidden" ref={sectionRef}>
        {/* Sticky only grid */}
        <div className="w-full h-full">
          <div className="flex gap-2 w-full h-full px-2" ref={containerRef}>
            {/* LANGUAGES Column */}
            <div
              className={`flex-1 min-w-[300px] relative transition-all duration-600 ease-in-out cursor-pointer group ${
                activeCard === "languages"
                  ? "bottom-[80px]"
                  : "bottom-0 hover:bottom-[80px]"
              }`}
              onClick={() => handleCardClick("languages")}
            >
              <div className="overflow-hidden">
                <Image
                  src="/images/langs.png"
                  alt="langs"
                  width={500}
                  height={500}
                  onLoad={() => ScrollTrigger.refresh()}
                  className={`h-screen w-full object-cover object-center transition-all duration-600 ease-in-out relative ${
                    activeCard === "languages"
                      ? "grayscale-0 top-[50px]"
                      : "grayscale group-hover:grayscale-0 top-0 group-hover:top-[50px]"
                  }`}
                />
                {activeCard === "languages" && (
                  <div className="absolute inset-0 flex items-center justify-center z-10 px-8 animate-fadeIn top-[12vh]">
                    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/30 shadow-2xl w-full max-w-sm">
                      <div className="flex flex-col gap-4 items-center">
                        {skillsData.languages.map((skill, idx) => (
                          <div
                            key={idx}
                            className="text-white text-2xl font-bold transition-all duration-300 hover:scale-110 hover:text-[var(--hover-color)]"
                            style={
                              {
                                fontFamily: "coolvetica",
                                "--hover-color": primaryColor,
                              } as React.CSSProperties
                            }
                          >
                            {skill}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <p className="absolute mx-4 font-sugo w-full -bottom-16 pt-20 text-white text-5xl font-bold uppercase tracking-widest">
                Languages
              </p>
            </div>

            {/* LIBRARIES Column */}
            <div
              className={`flex-1 min-w-[300px] relative transition-all duration-600 ease-in-out cursor-pointer group ${
                activeCard === "libraries"
                  ? "bottom-[80px]"
                  : "bottom-0 hover:bottom-[80px]"
              }`}
              onClick={() => handleCardClick("libraries")}
            >
              <div className="overflow-hidden">
                <Image
                  src="/images/libraries.png"
                  alt="libraries"
                  width={500}
                  height={500}
                  onLoad={() => ScrollTrigger.refresh()}
                  className={`h-screen w-full object-cover object-center transition-all duration-600 ease-in-out relative ${
                    activeCard === "libraries"
                      ? "grayscale-0 top-[50px]"
                      : "grayscale group-hover:grayscale-0 top-0 group-hover:top-[50px]"
                  }`}
                />
                {activeCard === "libraries" && (
                  <div className="absolute inset-0 flex items-center justify-center z-10 px-8 animate-fadeIn top-[12vh]">
                    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/30 shadow-2xl w-full max-w-sm">
                      <div className="flex flex-col gap-4 items-center">
                        {skillsData.dataAndML.map((skill, idx) => (
                          <div
                            key={idx}
                            className="text-white text-2xl font-bold transition-all duration-300 hover:scale-110 hover:text-[var(--hover-color)]"
                            style={
                              {
                                fontFamily: "coolvetica",
                                "--hover-color": primaryColor,
                              } as React.CSSProperties
                            }
                          >
                            {skill}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <p className="absolute mx-4 font-sugo w-full -bottom-16 pt-20 text-white text-5xl font-bold uppercase tracking-widest">
                DATA / ML
              </p>
            </div>

            {/* DEVELOPMENT Column */}
            <div
              className={`flex-1 min-w-[300px] relative transition-all duration-600 ease-in-out cursor-pointer group ${
                activeCard === "tools"
                  ? "bottom-[80px]"
                  : "bottom-0 hover:bottom-[80px]"
              }`}
              onClick={() => handleCardClick("tools")}
            >
              <div className="overflow-hidden">
                <Image
                  src="/images/tools.png"
                  alt="tools"
                  width={500}
                  height={500}
                  onLoad={() => ScrollTrigger.refresh()}
                  className={`h-screen w-full object-cover object-center transition-all duration-600 ease-in-out relative ${
                    activeCard === "tools"
                      ? "grayscale-0 top-[50px]"
                      : "grayscale group-hover:grayscale-0 top-0 group-hover:top-[50px]"
                  }`}
                />
                {activeCard === "tools" && (
                  <div className="absolute inset-0 flex items-center justify-center z-10 px-8 animate-fadeIn top-[12vh]">
                    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/30 shadow-2xl w-full max-w-sm">
                      <div className="flex flex-col gap-4 items-center">
                        {skillsData.tools.map((skill, idx) => (
                          <div
                            key={idx}
                            className="text-white text-2xl font-bold transition-all duration-300 hover:scale-110 hover:text-[var(--hover-color)]"
                            style={
                              {
                                fontFamily: "coolvetica",
                                "--hover-color": primaryColor,
                              } as React.CSSProperties
                            }
                          >
                            {skill}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <p
                className="absolute mx-4 font-sugo w-full -bottom-16 pt-20 text-5xl font-bold uppercase tracking-widest"
                style={{
                  color: secondaryColor,
                }}
              >
                Development
              </p>
            </div>

            {/* VERSION CONTROL Column */}
            <div
              className={`flex-1 min-w-[300px] relative transition-all duration-600 ease-in-out cursor-pointer group ${
                activeCard === "versionControl"
                  ? "bottom-[80px]"
                  : "bottom-0 hover:bottom-[80px]"
              }`}
              onClick={() => handleCardClick("versionControl")}
            >
              <div className="overflow-hidden">
                <Image
                  src="/images/versionControl.png"
                  alt="version control"
                  width={500}
                  height={500}
                  onLoad={() => ScrollTrigger.refresh()}
                  className={`h-screen w-full object-cover object-center transition-all duration-600 ease-in-out relative ${
                    activeCard === "versionControl"
                      ? "grayscale-0 top-[50px]"
                      : "grayscale group-hover:grayscale-0 top-0 group-hover:top-[50px]"
                  }`}
                />
                {activeCard === "versionControl" && (
                  <div className="absolute inset-0 flex items-center justify-center z-10 px-8 animate-fadeIn top-[12vh]">
                    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/30 shadow-2xl w-full max-w-sm">
                      <div className="flex flex-col gap-4 items-center">
                        {skillsData.deepLearningAndGenAI.map((skill, idx) => (
                          <div
                            key={idx}
                            className="text-white text-2xl font-bold transition-all duration-300 hover:scale-110 hover:text-[var(--hover-color)]"
                            style={
                              {
                                fontFamily: "coolvetica",
                                "--hover-color": primaryColor,
                              } as React.CSSProperties
                            }
                          >
                            {skill}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <p className="absolute mx-4 font-sugo w-full -bottom-16 pt-20 text-white text-5xl font-bold uppercase tracking-widest">
                DL / GENAI
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
