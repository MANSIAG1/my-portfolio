import React from 'react'
import LogoLoop from "../ui/LogoLoop";
import {
  SiReact,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiGithub,
  SiGit,
  SiAmazonwebservices,
  SiSpringboot,
  SiPostgresql,
  SiMongodb,
  SiPython,
  SiCplusplus,
  SiDocker,
  SiLinux,
  SiBootstrap,
  SiAmazondynamodb,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";

const techLogos = [
  { node: <SiCplusplus className="text-[40px] text-[#00599C]" />, label: "C++" },
  { node: <FaJava className="text-[40px] text-[#007396]" />, label: "Java" },
  { node: <SiPython className="text-[40px] text-[#3776AB]" />, label: "Python" },
  { node: <SiHtml5 className="text-[40px] text-[#E34F26]" />, label: "HTML5" },
  { node: <SiCss3 className="text-[40px] text-[#1572B6]" />, label: "CSS3" },
  { node: <SiReact className="text-[40px] text-[#61DAFB]" />, label: "React" },
  { node: <SiBootstrap className="text-[40px] text-[#7952B3]" />, label: "Bootstrap" },
  { node: <SiNodedotjs className="text-[40px] text-[#339933]" />, label: "Node.js" },
  { node: <SiExpress className="text-[40px] text-[#FFFFFF]" />, label: "Express" },
  { node: <SiSpringboot className="text-[40px] text-[#6DB33F]" />, label: "Spring Boot" },
  { node: <SiAmazonwebservices className="text-[40px] text-[#FF9900]" />, label: "AWS" },
  { node: <SiMongodb className="text-[40px] text-[#47A248]" />, label: "MongoDB" },
  { node: <SiPostgresql className="text-[40px] text-[#4169E1]" />, label: "PostgreSQL" },
  { node: <SiAmazondynamodb className="text-[40px] text-[#4053D6]" />, label: "DynamoDB" },
  { node: <SiTensorflow className="text-[40px] text-[#FF6F00]" />, label: "TensorFlow" },
  { node: <SiPytorch className="text-[40px] text-[#EE4C2C]" />, label: "PyTorch" },
  { node: <SiScikitlearn className="text-[40px] text-[#F7931E]" />, label: "Scikit-Learn" },
  { node: <SiDocker className="text-[40px] text-[#2496ED]" />, label: "Docker" },
  { node: <SiGithub className="text-[40px] text-[#FFFFFF]" />, label: "GitHub" },
  { node: <SiGit className="text-[40px] text-[#F05032]" />, label: "Git" },
  { node: <SiLinux className="text-[40px] text-[#FCC624]" />, label: "Linux" },
  { node: <VscCode className="text-[40px] text-[#007ACC]" />, label: "VS Code" },
];

export default function Skills() {
  return (
    <>
      <div className="h-full relative  z-[50] top-0">
        {/* Basic horizontal loop */}
        <LogoLoop
          logos={techLogos}
          speed={100}
          direction="left"
          logoHeight={48}
          gap={40}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutColor="#000000"
          ariaLabel="Technology logos"
          renderItem={(item) => (
            <div className="flex flex-col items-center gap-2 hover:cursor-pointer hover:scale-105 transition-transform duration-500">
              {/* Icon */}
              <span>
                {item.node}
              </span>
              {/* Label below */}
              <span className="text-xs text-gray-300">
                {item.label}
              </span>
            </div>
          )}
        />
      </div>
    </>
  )
}

