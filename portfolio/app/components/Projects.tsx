export default function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description:
        'A full-stack e-commerce solution with payment integration, inventory management, and real-time analytics.',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Task Management App',
      description:
        'Collaborative task management tool with real-time updates, team collaboration features, and progress tracking.',
      tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'WebSocket'],
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'AI Content Generator',
      description:
        'AI-powered content generation platform using machine learning models to create engaging marketing copy.',
      tags: ['Python', 'FastAPI', 'React', 'OpenAI'],
      gradient: 'from-orange-500 to-red-500',
    },
    {
      title: 'Social Media Dashboard',
      description:
        'Analytics dashboard for social media management with data visualization and automated reporting.',
      tags: ['Vue.js', 'Express', 'Chart.js', 'Redis'],
      gradient: 'from-green-500 to-teal-500',
    },
    {
      title: 'Weather Forecast App',
      description:
        'Real-time weather application with location-based forecasts, interactive maps, and severe weather alerts.',
      tags: ['React Native', 'TypeScript', 'API Integration'],
      gradient: 'from-indigo-500 to-blue-500',
    },
    {
      title: 'Portfolio Builder',
      description:
        'Drag-and-drop portfolio builder allowing users to create stunning portfolios without coding knowledge.',
      tags: ['Next.js', 'Tailwind', 'Supabase', 'Vercel'],
      gradient: 'from-pink-500 to-rose-500',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-zinc-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div
                className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
              >
                <div className="text-white text-6xl opacity-80">
                  {idx === 0 && '🛒'}
                  {idx === 1 && '✓'}
                  {idx === 2 && '🤖'}
                  {idx === 3 && '📊'}
                  {idx === 4 && '🌤️'}
                  {idx === 5 && '🎨'}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-zinc-800 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-3 py-1 text-sm bg-zinc-100 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
