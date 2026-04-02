import Image from "next/image";

export default function Aboutpage() {
  return (
    <main className="bg-[#0a0f2c] from-black to-purple-950 text-white min-h-screen p-6 space-y-8">
      {/* ABOUT ME */}
      <section className="bg-[#0a0f2c]/40 border border-purple-700 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-center gap-6 max-w-5xl mx-auto">
        <div className="max-w-2xl">
          <h2 className="text-xl font-semibold mb-2">About Me</h2>
          <p className="text-sm text-gray-300 mb-4">
            A Web Developer in training, focused on building modern, responsive, and visually clean web applications.
            As a BSIT student, I’m developing my skills in front-end and back-end development, creating digital
            experiences that blend design with smooth functionality.
          </p>

          <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
            <p>📧 smithdegamox2@gmail.com</p>
            <p>📱 +63 912 345 6789</p>
            <p>🌐 @smithsmith_</p>
            <p>📍 Cebu, Philippines</p>
          </div>

          <div className="mt-4 flex gap-3">
            <button className="bg-#0a0f2c hover:bg-purple-700 px-4 py-2 rounded-xl text-sm">
              Download Resume
            </button>
            <button className="border border-purple-500 px-4 py-2 rounded-xl text-sm">
              View Resume
            </button>
          </div>
        </div>

        <div className="w-32 h-32 rounded-2xl overflow-hidden border border-purple-500 shadow-lg">
          <img src="/profile.jpg" alt="profile" className="w-full h-full object-cover"/>
        </div>
      </section>

      {/* TECH STACKS */}
      <section className="bg-[#0a0f2c] border border-purple-700 rounded-2xl p-6 max-w-5xl mx-auto ">
        <h2 className="text-lg font-semibold mb-4">TECH STACKS</h2>

        <div className="mb-4">
          <h3 className="text-sm text-gray-400 mb-2">Frontend</h3>
          <div className="flex flex-wrap gap-2">
            {['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'].map((tech) => (
              <span key={tech} className="px-3 py-1 bg-purple-800 rounded-lg text-xs">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <h3 className="text-sm text-gray-400 mb-2">Backend</h3>
          <div className="flex flex-wrap gap-2">
            {['Node.js', 'MySQL'].map((tech) => (
              <span key={tech} className="px-3 py-1 bg-purple-800 rounded-lg text-xs">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm text-gray-400 mb-2">Tools / Others</h3>
          <div className="flex flex-wrap gap-2">
            {['Git', 'REST API', 'Figma'].map((tech) => (
              <span key={tech} className="px-3 py-1 bg-purple-800 rounded-lg text-xs">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="bg-[#0a0f2c]/40 border border-purple-700 rounded-2xl p-6 max-w-5xl mx-auto">
        <h2 className="text-lg font-semibold mb-4">EXPERIENCE</h2>

        <ul className="space-y-3 text-sm text-gray-300">
          <li>
            <strong>Web Developer (Freelance)</strong> <br />
            <span className="text-gray-500">2025 - Present</span>
          </li>
          <li>
            <strong>Student Web Projects</strong> <br />
            <span className="text-gray-500">2023 - 2024</span>
          </li>
          <li>
            <strong>First Line of Code</strong> <br />
            <span className="text-gray-500">2023</span>
          </li>
        </ul>
      </section>
    </main>
  );
}
