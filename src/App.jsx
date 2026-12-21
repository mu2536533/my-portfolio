import { useState } from "react";

function App() {
    const [menuOpen, setMenuOpen] = useState(false);
  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Git & GitHub"
  ];

  const projects = [
    {
      number: "01",
      title: "Student Management System",
      description:
        "A complete system for managing students, teachers and courses.",
      tech: "React • Appwrite"
    },
    {
      number: "02",
      title: "Personal Portfolio",
      description:
        "A modern portfolio website to showcase my skills and projects.",
      tech: "React • Tailwind CSS"
    },
    {
      number: "03",
      title: "Login & Registration",
      description:
        "A user-friendly authentication and registration system.",
      tech: "HTML • CSS • JavaScript"
    },
     {number: "04",
       title: "social media App",
       description: "A social media platform where users can sign up ,post and interact.",
       tech: "next.Appwrite" }
  ];

  return (
    <div className="min-h-screen bg-[#080b1a] text-white">

      {/* NAVIGATION */}
<nav className="sticky top-0 z-50 bg-[#080b1a]/95 backdrop-blur-md border-b border-white/10">

  <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

    <a href="#home" className="text-2xl font-bold">
      MY <span className="text-purple-500">PORTFOLIO</span>
    </a>

    {/* Desktop Menu */}
    <div className="hidden md:flex items-center gap-8 text-gray-300">
      <a href="#home" className="hover:text-purple-400 transition">Home</a>
      <a href="#about" className="hover:text-purple-400 transition">About</a>
      <a href="#skills" className="hover:text-purple-400 transition">Skills</a>
      <a href="#projects" className="hover:text-purple-400 transition">Projects</a>
      <a href="#contact" className="hover:text-purple-400 transition">Contact</a>
    </div>

    {/* Contact Button */}
    <a href="#contact"
      className="hidden md:block bg-purple-600 px-5 py-3 rounded-full hover:bg-purple-700 transition">
      Let's Talk
    </a>

    {/* Mobile Menu Button */}
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className="md:hidden text-3xl text-purple-400"
      aria-label="Toggle navigation menu"
    >
      {menuOpen ? "✕" : "☰"}
    </button>

  </div>

  {/* Mobile Menu */}
  {menuOpen && (
    <div className="md:hidden flex flex-col gap-5 px-8 pb-7 text-gray-300">

      <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
      <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
      <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
      <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
      <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

    </div>
  )}

</nav>

      {/* HOME / HERO */}
      <section id="home"
        className="max-w-7xl mx-auto min-h-[650px] px-6 md:px-16 py-20 flex flex-col md:flex-row items-center justify-between gap-12">

        <div className="flex-1">

          <p className="text-purple-400 text-xl mb-5">
            Welcome to my portfolio
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Hello, I'm
            <span className="block bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
              Mohamed Usman
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mt-6">
            Frontend Developer
          </h2>

          <p className="text-gray-400 text-lg leading-8 mt-6 max-w-xl">
            I'm a passionate web developer who loves
            building modern, creative and user-friendly
            websites. I enjoy learning new technologies
            and creating digital solutions.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">

            <a href="#projects"
              className="bg-purple-600 px-7 py-4 rounded-full font-semibold hover:bg-purple-700 transition">
              View My Work →
            </a>

            <a href="#contact"
              className="border border-white/50 px-7 py-4 rounded-full hover:bg-white hover:text-black transition">
              Contact Me
            </a>

          </div>
          {/* SOCIAL MEDIA */}
<div className="flex gap-5 mt-10">

  <a
    href="https://github.com/mu2536533"
    target="_blank"
    rel="noreferrer"
    className="border border-purple-500 px-5 py-3 rounded-full hover:bg-purple-600 transition"
  >
    GitHub ↗
  </a>
      <a href="https://www.linkedin.com/in/
        mohamed-usman-umer-757aa3457"
       target="_blank"
       rel="noopener noreferrer"
       className="px-6 py-3 rounded-full border border-purple-500 text-white">Linkedin</a>
     <a
        href="mailto:mohamedusmanumer4@gmail.com"
        className="border border-purple-500 px-5 py-3 rounded-full hover:bg-purple-600 transition"
        >
       Email ↗
       </a>
       <a
  href="/Mohamed_CV.pdf"
  download
  className="inline-block bg-purple-600 text-white px-7 py-4 rounded-full hover:bg-purple-700"
>
  Download CV ↓
</a>

    </div>

        </div>

        {/* PROFILE */}
        <div className="flex-1 flex justify-center animate-float">

          <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 p-2 shadow-2xl shadow-purple-500/30">

            <div className="w-full h-full rounded-full bg-[#11152b] flex items-center justify-center border-4 border-purple-300">

              <img 
              src="/profile.jpg.png"
              alt="Mohamed Usman"
              className="w-full h-full rounded-full
              object-cover"/>

            </div>

          </div>
        <section
         id="home"
          className="max-w-7xl mx-auto min-h-[650px] px-6 md:px-16 py-20 flex flex-col md:flex-row items-center justify-between gap-12 animate-fade"
         ></section>
        </div>

      </section>

      {/* ABOUT */}
      <section id="about" className="bg-[#0d1124] py-24 px-6">

        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-purple-500">Me</span>
          </h2>

          <p className="text-gray-300 text-lg leading-8 mt-10">
            Hello! My name is Mohamed Usman.
            I am an aspiring frontend developer
            interested in web development and
            modern technologies.

            I enjoy creating beautiful websites,
            solving problems and improving
            my programming skills every day.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

            <div className="bg-[#171d35] p-7 rounded-xl">
              <h3 className="text-purple-400 text-3xl font-bold">01</h3>
              <p className="mt-3">Creative Design</p>
            </div>

            <div className="bg-[#171d35] p-7 rounded-xl">
              <h3 className="text-purple-400 text-3xl font-bold">02</h3>
              <p className="mt-3">Web Development</p>
            </div>

            <div className="bg-[#171d35] p-7 rounded-xl">
              <h3 className="text-purple-400 text-3xl font-bold">03</h3>
              <p className="mt-3">Problem Solving</p>
            </div>

          </div>

        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-24 px-6">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-purple-500">Skills</span>
          </h2>

          <p className="text-gray-400 mt-5">
            Technologies and tools I am learning and using.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12">

            {skills.map((skill) => (
              <div key={skill}
                className="bg-[#171d35] border border-purple-500/20 p-8 rounded-2xl hover:border-purple-500 hover:-translate-y-2 transition">

                <h3 className="text-xl md:text-2xl font-bold text-purple-400">
                  {skill}
                </h3>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="bg-[#0d1124] py-24 px-6">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-4xl md:text-5xl font-bold text-center">
            My <span className="text-purple-500">Projects</span>
          </h2>

          <p className="text-gray-400 text-center mt-5">
            Here are some of my recent projects.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-14">

            {projects.map((project) => (
              <div key={project.number}
                className="bg-[#171d35] rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500 transition">

                <div className="h-40 bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">

                  <span className="text-6xl font-bold text-white/80">
                    {project.number}
                  </span>

                </div>

                <div className="p-7">

                  <h3 className="text-xl font-bold">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mt-4 leading-7">
                    {project.description}
                  </p>

                  <p className="text-purple-400 mt-5 text-sm">
                    {project.tech}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-4xl md:text-5xl font-bold">
            Get In <span className="text-purple-500">Touch</span>
          </h2>

          <p className="text-gray-400 text-lg mt-6">
            Have a project in mind? Let's work together!
          </p>
          <a href="mailto:mohamedusmanumer4@gmail.com"
            className="inline-block bg-purple-600 px-9 py-4 rounded-full mt-9 hover:bg-purple-700 transition font-semibold">
            Send Me an Email →
          </a>

        </div>
        {/* CONTACT FORM */}
<section id="contact" className="py-24 px-6 bg-[#080b1a]">

  <div className="max-w-3xl mx-auto">

    <h2 className="text-4xl font-bold text-center mb-4">
      Get In <span className="text-purple-500">Touch</span>
    </h2>

    <p className="text-gray-400 text-center mb-10">
      Have a project in mind? Let's work together!
    </p>

    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      className="space-y-6"
    >
      <input type="hidden" name="access_key" value="9ef28656-3f3c-4a0d-9e9f-f4b0ca8f73e9" />
       
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        required
        className="w-full p-4 rounded-xl bg-slate-900 border border-purple-500/30 text-white"
      />

      <input
        type="email"
        name="email"
        placeholder="Your Email"
        required
        className="w-full p-4 rounded-xl bg-slate-900 border border-purple-500/30 text-white"
      />

      <textarea
        name="message"
        placeholder="Your Message"
        rows="5"
        required
        className="w-full p-4 rounded-xl bg-slate-900 border border-purple-500/30 text-white"
      />

      <button
        type="submit"
        className="w-full bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-xl font-bold"
      >
        Send Message →
        </button>

       </form>
     </div>
   </section>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 px-6 text-center">

        <h2 className="text-xl font-bold">
          MY <span className="text-purple-500">PORTFOLIO</span>
        </h2>

        <p className="text-gray-500 mt-4">
          © 2026 Mohamed Usman. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default App;