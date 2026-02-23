import ScrollTimeline from "../ui/ScrollTimeline";

const events = [
  {
    year: "July 2025 - Dec 2025",
    title: "Software Development Engineer (SDE) Intern",
    subtitle: "Amazon",
    description: "Automated incident workflows and anomaly data processing using Java, Spring Boot, and AWS SQS. Designed monitoring logic and configurable backend rules for financial adjustments.",
  },
  {
    year: "2024",
    title: "TVS Credit 6.0 Analytical Challenge Finalist",
    subtitle: "Top 15 Finalist",
    description: "Qualified as one amongst the top 15 finalists for the TVS Credit 6.0 Analytical Challenge for developing an unsupervised machine learning system for fraud detection.",
  },
  {
    year: "2022 - 2026",
    title: "Bachelor of Technology (BTech)",
    subtitle: "Graphic Era Deemed to be University",
    description: "Pursuing BTech in Computer Science with a focus on scalable applications and efficient system design.",
  },
  {
    year: "2021 - 2022",
    title: "12th Grade",
    subtitle: "Madhav Rao Scindia Public School",
    description: "Completed 12th Grade with PCM and Computer Science.",
  },
]

const AboutmeText = [
  {
    paragraph: `Computer Science undergraduate at Graphic Era Deemed to be University (BTech 2022–2026) with strong expertise in backend and full stack development. 

Experienced in building scalable systems, optimizing search performance, backend rule design, and anomaly data processing using Java, Spring Boot, AWS, React.js, Node.js, and MySQL. 

Seeking full-time Software Development roles focused on scalable applications and efficient system design.`
  }

]

export default function About() {
  return (
    <>

      <div className="flex items-center justify-center gap-3 mb-6 mt-12">
        <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7-6.3-4.6-6.3 4.6 2.3-7-6-4.6h7.6z" />
        </svg>

        <span className="text-gray-500 text-sm font-medium tracking-[0.3em] uppercase">ABOUT</span>

        <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7-6.3-4.6-6.3 4.6 2.3-7-6-4.6h7.6z" />
        </svg>
      </div>

      <ScrollTimeline
        events={events}
        title="My Journey so far"
        subtitle="Scroll to explore the timeline"
        aboutTitle="About Me"
        aboutText={AboutmeText[0].paragraph}
        animationOrder="sequential"
        progressIndicator={true}
        cardAlignment="Right"
        revealAnimation="fade"
        darkMode={true}
      />
    </>
  )
}