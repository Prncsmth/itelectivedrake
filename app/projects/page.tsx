import Image from "next/image";

export default function ProjectsSection() {
  return (
    <main>
      <section className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-wide text-purple-300">
            MY RECENT PROJECTS
          </h2>
        <p className="text-gray-400 mt-2 text-sm md:text-base">
          I{"'"}ve worked on various projects — from simple websites to fully functional web applications. Here are a few favorites.
        </p>
      </div>

      <div className="bg-[#0a0f2c] border border-purple-700 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 max-w-5xl mx-auto">
        <div className="flex-1">
          <h3 className="text-2xl md:text-3xl font-semibold text-purple-200 mb-4">
            Building Reusable React Components Using Props and List Rendering
          </h3>

          <p className="text-gray-300 text-sm md:text-base mb-6 leading-relaxed">
            This project teaches how to create reusable React components that get their data from props. You'll
            store multiple items in an array and use .map() to display them.
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {['React', 'JavaScript', 'CSS', 'GitHub'].map((tech) => (
              <span key={tech} className="px-3 py-1 bg-purple-800 rounded-lg text-xs">
                {tech}
              </span>
            ))}
          </div>

          <button className="w-full md:w-auto border border-purple-500 hover:bg-purple-700 transition px-6 py-3 rounded-xl text-sm">
            View project →
          </button>
        </div>

        <div className="flex-1 w-full">
          <div className="rounded-2xl overflow-hidden border border-purple-600 shadow-lg">
            <img
              src="/project-preview.png"
              alt="project preview"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
           {/* SECOND PROJECT */}
        <div className="bg-[#0a0f2c] border border-purple-700 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 max-w-5xl mx-auto">
          <div className="flex-1">
            <h3 className="text-2xl md:text-3xl font-semibold text-purple-200 mb-4">
              React E-Commerce Web Application Using DummyJSON API
            </h3>

            <p className="text-gray-300 text-sm md:text-base mb-6 leading-relaxed">
              This project requires building a React-based online shop that gets product data from the DummyJSON API.
              Users can view products, open product details, use search and filters, and manage a cart up to checkout.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {['React', 'JavaScript', 'JSX', 'CSS (or Tailwind)', 'API', 'GitHub', 'Vercel'].map((tech) => (
                <span key={tech} className="px-3 py-1 bg-purple-800 rounded-lg text-xs">
                  {tech}
                </span>
              ))}
            </div>

            <button className="w-full md:w-auto border border-purple-500 hover:bg-purple-700 transition px-6 py-3 rounded-xl text-sm">
              View project →
            </button>
          </div>

          <div className="flex-1 w-full">
            <div className="rounded-2xl overflow-hidden border border-purple-600 shadow-lg">
              <img
                src="/project-ecommerce.png"
                alt="project preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      {/* THIRD PROJECT */}
        <div className="bg-[#0a0f2c] border border-purple-700 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 max-w-5xl mx-auto">
          <div className="flex-1">
            <h3 className="text-2xl md:text-3xl font-semibold text-purple-200 mb-4">
              React E-Commerce Web Application Using DummyJSON API
            </h3>

            <p className="text-gray-300 text-sm md:text-base mb-6 leading-relaxed">
              This project requires building a React-based online shop that gets product data from the DummyJSON API.
              Users can view products, open product details, use search and filters, and manage a cart up to checkout.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {['React', 'JavaScript', 'JSX', 'CSS (or Tailwind)', 'API', 'GitHub', 'Vercel'].map((tech) => (
                <span key={tech} className="px-3 py-1 bg-purple-800 rounded-lg text-xs">
                  {tech}
                </span>
              ))}
            </div>

            <button className="w-full md:w-auto border border-purple-500 hover:bg-purple-700 transition px-6 py-3 rounded-xl text-sm">
              View project →
            </button>
          </div>

          <div className="flex-1 w-full">
            <div className="rounded-2xl overflow-hidden border border-purple-600 shadow-lg">
              <img
                src="/project-ecommerce.png"
                alt="project preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
    </section>
    </main>
  );
}
