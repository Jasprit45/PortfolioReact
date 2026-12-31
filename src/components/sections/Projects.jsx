import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2  gap-6">
            <div className="p-6 rounded-xl border  border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
              <h3 className="text-xl font-bold mb-2">portfolio</h3>
              <p className="text-gray-400 mb-4 ">
                A personal portfolio website showcasing my projects, technical
                skills, and development journey. Built with React and Tailwind
                CSS with responsive design and modern UI.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["React", "TailwindCSS", "HTML", "emailJS"].map(
                  (tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  {" "}
                  View Live →
                </a>
              </div>
            </div>
            <div className="p-6 rounded-xl border  border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
              <h3 className="text-xl font-bold mb-2">QuickShow</h3>
              <p className="text-gray-400 mb-4 ">
                QuickShow is a full-stack movie discovery platform featuring
                user authentication, watchlist management, movie search,
                detailed movie information, and an admin dashboard for content
                management.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["React", "Express.js", "MongoDb", "Stripe", "Clerk"].map(
                  (tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="https://quick-show-web.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  {" "}
                  View Live →
                </a>
              </div>
            </div>
            <div className="p-6 rounded-xl border  border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
              <h3 className="text-xl font-bold mb-2">Auth System</h3>
              <p className="text-gray-400 mb-4 ">
                Microservice - Backend authentication system built with Node.js,
                Express, and JWT for secure user login, registration.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Express.js", "Node.js", "JWT", "bcrypt", "MySQL"].map(
                  (tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="https://github.com/Jasprit45/AuthMicroService"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  {" "}
                  View Github →
                </a>
              </div>
            </div>
            <div className="p-6 rounded-xl border  border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
              <h3 className="text-xl font-bold mb-2">QuickLink</h3>
              <p className="text-gray-400 mb-4 ">
                QuickLink is a full-stack URL shortening platform that generates
                shareable short links, tracks click analytics, and provides a
                history dashboard for managing URLs.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Vite-React", "Express.js", "Node.js", "Postgres"].map(
                  (tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="https://quick-link-web-chi.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  {" "}
                  View Live →
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
