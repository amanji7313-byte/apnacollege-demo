export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed">
              I'm a passionate developer with a love for creating elegant solutions
              to complex problems. With expertise in modern web technologies, I
              specialize in building responsive, accessible, and performant
              applications.
            </p>
            <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed">
              When I'm not coding, you can find me exploring new technologies,
              contributing to open-source projects, or sharing knowledge with the
              developer community.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="px-6 py-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                <span className="text-blue-700 dark:text-blue-300 font-semibold">
                  5+ Years Experience
                </span>
              </div>
              <div className="px-6 py-3 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                <span className="text-purple-700 dark:text-purple-300 font-semibold">
                  50+ Projects Completed
                </span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 p-1">
              <div className="w-full h-full rounded-2xl bg-white dark:bg-zinc-800 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-6xl mb-4">👨‍💻</div>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    Your photo here
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
