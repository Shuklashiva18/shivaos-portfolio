"use client";

import { useEffect } from "react";
import Navbar from "./Navbar";

export default function Home() {
  
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden relative">
      <div className="stars pointers-events-none"></div>
      <Navbar />

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500 opacity-20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500 opacity-20 blur-[120px]" />

      {/* HERO SECTION */}
      <section id="home" className="relative z-10 min-h-screen flex items-center justify-center px-8 pt-24">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <div>

            <p className="uppercase tracking-[8px] text-cyan-400 text-sm mb-4">
              Welcome To My Portfolio
            </p>

            <h1 className="text-7xl md:text-8xl font-black leading-[1.1]">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
                Shiva
              </span>

              <br />

              <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
                Prasad
              </span>
            </h1>

            <p className="mt-8 text-gray-300 text-xl leading-relaxed max-w-xl">
              IT Student • AI Enthusiast • Full Stack Developer •
              Building futuristic digital experiences with code,
              creativity and innovation.
            </p>

            <p className="mt-4 text-cyan-400 text-2xl font-semibold animate-pulse">
              Dream. Build. Innovate. 💫
            </p>

            {/* BUTTONS */}
            <div className="flex gap-6 mt-10">

              <button className="px-8 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 text-black font-bold shadow-[0_0_30px_rgba(34,211,238,0.7)]">
                Explore Projects
              </button>

              <button className="px-8 py-4 rounded-full border border-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300">
                Contact Me
              </button>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="flex justify-center">

            <div className="w-[320px] h-[320px] rounded-full border-4 border-cyan-400 overflow-hidden shadow-[0_0_60px_rgba(34,211,238,0.9)] hover:scale-105 transition-all duration-500">

              <img
                src="/shiva.jpg"
                alt="profile"
                className="w-full h-full object-cover"
              />

            </div>

          </div>

        </div>

      </section>
{/* SKILLS SECTION */}

<section id="about" className="relative z-10 px-8 py-32">

  <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
    My Skills
  </h2>

  <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

    {[
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Python",
      "Java",
      "AI / ML",
    ].map((skill) => (

      <div
        key={skill}
        className="p-10 rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-lg hover:scale-105 hover:border-cyan-400 transition-all duration-500 shadow-[0_0_30px_rgba(34,211,238,0.15)] hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]"
      >

        <h3 className="text-3xl font-bold text-center text-cyan-300">
          {skill}
        </h3>

      </div>

    ))}

  </div>

</section>
{/* PROJECTS SECTION */}

<section id="projects" className="relative z-10 px-8 py-32">

  <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
    Projects
  </h2>

  <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">

  {
       [
  {
    title: "AI Assistant",
    desc: "An intelligent futuristic AI assistant with smart responses and automation."
  },

  {
    title: "Gaming Website",
    desc: "Modern gaming platform with futuristic UI and smooth animations."
  },

  {
    title: "Portfolio Website",
    desc: "Personal futuristic portfolio with glowing cyberpunk design."
  },

  {
    title: "Task Manager",
    desc: "Productivity app to manage tasks and daily workflow efficiently."
  },

  {
    title: "Weather App",
    desc: "Real-time weather application with beautiful animated interface."
  },

  {
    title: "Calculator App",
    desc: "Modern responsive calculator with smooth UI interactions."
  },

  {
    title: "Snake Game",
    desc: "Classic snake game recreated with modern graphics and effects."
  },

  {
    title: "Car Racing Game",
    desc: "Fast-paced futuristic racing game with immersive experience."
  },

  {
    title: "Music Player",
    desc: "Stylish music player with playlist and audio visualizer effects."
      }
    ].map((project) => (

      <div
        key={project.title}
        className="glow-card p-8 rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-lg hover:scale-105 transition-all duration-500 hover:border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.15)] hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]"
      >

        <h3 className="text-3xl font-bold text-cyan-300 mb-4">
          {project.title}
        </h3>

        <p className="text-gray-300 leading-relaxed">
          {project.desc}
        </p>

        <button className="glow-button mt-8 px-6 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 text-black font-semibold">
          View Project
        </button>

      </div>

    ))}

  </div>

</section> {/* CONTACT SECTION */}

<section id="contact" className="relative z-10 px-8 py-32">

  <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
    Contact Me
  </h2>

  <div className="max-w-3xl mx-auto text-center">

    <p className="text-gray-300 text-xl leading-relaxed mb-12">
      Want to collaborate, build futuristic projects or connect with me?
      Feel free to reach out.
    </p>

    <div className="flex flex-col gap-6 items-center">

      <a
        href="mailto:shuklashiva18@gmail.com"
        className="px-10 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 text-black font-bold shadow-[0_0_30px_rgba(34,211,238,0.7)]"
      >
        Email Me
      </a>

      <p className="text-gray-400">
        shuklashivprasad18@gmail.com
      </p>

      <div className="flex gap-8 mt-6 text-gray-300 text-lg flex-wrap justify-center">

        <a
          href="https://instagram.com/shuklashiva18"
          target="_blank"
          className="hover:text-cyan-400 transition-all"
        >
          Instagram
        </a>

        <a
          href="https://github.com/shuklashiva18"
          target="_blank"
          className="hover:text-cyan-400 transition-all"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/shiva-prasad-shukla-17a004276"
          target="_blank"
          className="hover:text-cyan-400 transition-all"
        >
          LinkedIn
        </a>

      </div>

    </div>

  </div>

</section>

{/* FOOTER */}

<footer className="border-t border-cyan-500/20 py-8 text-center text-gray-400">
  © 2026 Shiva Prasad • Built with Next.js & Tailwind CSS
</footer>
    </main>
  );
}