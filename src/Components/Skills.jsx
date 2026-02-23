import React from 'react'
import SpotlightCard from '../ui/Cards/SpotlightCard';
import { LettersPullUp } from './../framer/LettersPullUp';
import {
  HiCode,
  HiTerminal,
  HiServer,
  HiCloud,
  HiChip,
  HiCube,
  HiLightningBolt,
  HiDatabase,
  HiAcademicCap,
  HiCog
} from "react-icons/hi";
import {
  SiReact,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiBootstrap,
  SiAmazonwebservices,
  SiMongodb,
  SiPostgresql,
  SiAmazondynamodb,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiHuggingface,
  SiGithub,
  SiLinux,
  SiGit,
  SiDocker,
  SiCplusplus,
  SiPython,
  SiPostman,
  SiInfluxdb
} from "react-icons/si";
import { FaJava, FaNetworkWired, FaProjectDiagram } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";

const skillCategories = [
  {
    title: "Languages",
    icon: <HiCode className="w-8 h-8 text-blue-400" />,
    skills: [
      { name: "C++", icon: <SiCplusplus className="text-[#00599C]" /> },
      { name: "Java", icon: <FaJava className="text-[#007396]" /> },
      { name: "Python", icon: <SiPython className="text-[#3776AB]" /> }
    ],
    color: "rgba(59, 130, 246, 0.2)"
  },
  {
    title: "Core CS",
    icon: <HiTerminal className="w-8 h-8 text-purple-400" />,
    skills: [
      { name: "Data Structures", icon: <FaProjectDiagram className="text-purple-400" /> },
      { name: "Algorithms", icon: <HiLightningBolt className="text-yellow-400" /> },
      { name: "OOPs", icon: <HiCube className="text-pink-400" /> },
      { name: "Operating Systems", icon: <HiCog className="text-gray-400" /> },
      { name: "Computer Networks", icon: <FaNetworkWired className="text-blue-400" /> }
    ],
    color: "rgba(168, 85, 247, 0.2)"
  },
  {
    title: "Frontend & Backend",
    icon: <HiServer className="w-8 h-8 text-green-400" />,
    skills: [
      { name: "HTML", icon: <SiHtml5 className="text-[#E34F26]" /> },
      { name: "CSS", icon: <SiCss3 className="text-[#1572B6]" /> },
      { name: "React.js", icon: <SiReact className="text-[#61DAFB]" /> },
      { name: "Bootstrap", icon: <SiBootstrap className="text-[#7952B3]" /> },
      { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
      { name: "Express.js", icon: <SiExpress className="text-white" /> },
      { name: "REST APIs", icon: <SiPostman className="text-[#FF6C37]" /> },
      { name: "Spring Boot", icon: <SiSpringboot className="text-[#6DB33F]" /> }
    ],
    color: "rgba(34, 197, 94, 0.2)"
  },
  {
    title: "Cloud & Databases",
    icon: <HiCloud className="w-8 h-8 text-cyan-400" />,
    skills: [
      { name: "AWS (EC2, S3, Lambda)", icon: <SiAmazonwebservices className="text-[#FF9900]" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" /> },
      { name: "DynamoDB", icon: <SiAmazondynamodb className="text-[#4053D6]" /> },
      { name: "Time Series DB", icon: <SiInfluxdb className="text-[#22ADF6]" /> }
    ],
    color: "rgba(6, 182, 212, 0.2)"
  },
  {
    title: "Machine Learning & AI",
    icon: <HiChip className="w-8 h-8 text-amber-400" />,
    skills: [
      { name: "Scikit-learn", icon: <SiScikitlearn className="text-[#F7931E]" /> },
      { name: "TensorFlow", icon: <SiTensorflow className="text-[#FF6F00]" /> },
      { name: "PyTorch", icon: <SiPytorch className="text-[#EE4C2C]" /> },
      { name: "NLP", icon: <HiAcademicCap className="text-amber-400" /> },
      { name: "Neural Networks", icon: <HiLightningBolt className="text-yellow-400" /> },
      { name: "Hugging Face", icon: <SiHuggingface className="text-[#FFD21E]" /> }
    ],
    color: "rgba(245, 158, 11, 0.2)"
  },
  {
    title: "Tools & Platforms",
    icon: <HiCube className="w-8 h-8 text-rose-400" />,
    skills: [
      { name: "GitHub", icon: <SiGithub className="text-white" /> },
      { name: "Linux", icon: <SiLinux className="text-[#FCC624]" /> },
      { name: "Git", icon: <SiGit className="text-[#F05032]" /> },
      { name: "VS Code", icon: <VscCode className="text-[#007ACC]" /> },
      { name: "Docker", icon: <SiDocker className="text-[#2496ED]" /> }
    ],
    color: "rgba(244, 63, 94, 0.2)"
  }
];

function Skills() {
  return (
    <>
      <div className="max-w-6xl mx-auto text-center pt-32 pb-8">
        <div className="flex items-center justify-center gap-3 mb-6">
          <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7-6.3-4.6-6.3 4.6 2.3-7-6-4.6h7.6z" />
          </svg>
          <span className="text-gray-500 text-sm font-medium tracking-[0.3em] uppercase">TECH STACK</span>
          <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7-6.3-4.6-6.3 4.6 2.3-7-6-4.6h7.6z" />
          </svg>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-300">
          <LettersPullUp text="Technical Expertise" aria-hidden="true" />
        </h2>
      </div>
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 pb-24">
        {skillCategories.map((category, index) => (
          <SpotlightCard
            key={index}
            className="custom-spotlight-card p-8 rounded-3xl flex flex-col gap-6 h-full border border-white/10"
            spotlightColor={category.color}
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                {category.icon}
              </div>
              <h3 className="text-xl font-medium text-white">
                {category.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, sIndex) => (
                <span
                  key={sIndex}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm bg-white/5 border border-white/10 rounded-xl text-gray-200 hover:bg-white/10 hover:text-white hover:border-white/20 transition-all cursor-default group"
                >
                  <span className="text-base group-hover:scale-110 transition-transform">
                    {skill.icon}
                  </span>
                  {skill.name}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </>
  )
}

export default Skills;