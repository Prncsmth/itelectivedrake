import Image from "next/image";

export default function Home() {
  return (
    <div> <main className="bg-[#050816] text-white">

      {/* HERO SECTION */}
      <section className="flex justify-center items-center min-h-screen px-6">
        <div className="bg-gradient-to-r from-purple-900 to-purple-700 rounded-2xl p-10 max-w-6xl w-full flex flex-col md:flex-row items-center gap-10 shadow-xl">

          {/* LEFT */}
          <div className="flex-1">
            <p className="text-sm text-purple-300 mb-2">● Message me</p>

            <h1 className="text-4xl font-bold mb-4">
              Hey, I{"'"}m Smith !
            </h1>

            <p className="text-gray-300 mb-6 leading-relaxed">
              a passionate Web Developer in training. I focus on crafting modern,
              responsive, and performance-driven web applications, applying the
              best practices in UI/UX and clean coding.
            </p>

            <div className="flex gap-4">
              <button className="bg-purple-500 hover:bg-purple-600 px-5 py-2 rounded-lg">
                Free Consultation
              </button>
              <button className="border border-purple-400 px-5 py-2 rounded-lg hover:bg-purple-600">
                Explore Projects
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex-1 flex justify-center">
            <Image
              src="/profile.jpg" // place your image in /public
              alt="Profile"
              width={250}
              height={250}
              className="rounded-xl object-cover"
            />
          </div>
        </div>
      </section>


      {/* RECENT PROJECTS */}
      <section className="text-center py-20 bg-[#0a0f2c]">
        <p className="text-xs text-purple-400 tracking-widest mb-2">
          RECENT PROJECTS
        </p>

        <h2 className="text-3xl font-bold mb-4">
          Check out my Recent Projects
        </h2>

        <p className="text-gray-400 mb-6">
          I’ve worked on various projects—from simple websites to fully functional web applications
        </p>

        <button className="border border-purple-400 px-6 py-2 rounded-lg hover:bg-purple-600">
          View All Projects
        </button>
      </section>
      </main>
       </div>
  );
}
