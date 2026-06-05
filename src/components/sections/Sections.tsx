import { motion } from 'framer-motion';
import {
  Code,
  Globe,
  Smartphone,
  Cloud,
  Brain,
  Shield,
  Monitor,
  Server,
  Database,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  GitBranch,
  Link2,
  Rss,
  Heart,
  Download,
  FileText,
  CheckCircle2,
} from 'lucide-react';
import { downloadPortfolio } from '@/lib/downloadPortfolio';

/* ─── shared animation presets ─── */
const fadeInUp = {
  initial: { opacity: 0, y: 40 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: '-100px' } as const,
  transition: { duration: 0.7 },
};

/* ═══════════════════════════════════════════════════════════
   ABOUT
   ═══════════════════════════════════════════════════════════ */
const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '5+', label: 'Years Experience' },
  { value: '99%', label: 'Client Satisfaction' },
];

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 bg-gradient-to-b from-black via-neutral-950 to-black overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(120,80,255,0.05),transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <span className="text-violet-400 text-sm font-medium tracking-wider uppercase">
            About Us
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-400">
            Who We Are
          </h2>
          <p className="mt-6 text-neutral-400 max-w-2xl mx-auto text-lg leading-relaxed">
            PIAS is a cutting-edge software development company specializing in
            creating transformative digital experiences. We combine innovative
            design with robust engineering to deliver solutions that drive
            business growth.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative p-6 md:p-8 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.05] transition-all duration-500 text-center"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-violet-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <span className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-indigo-400">
                  {stat.value}
                </span>
                <p className="mt-2 text-sm text-neutral-400">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mission / Vision */}
        <div className="grid md:grid-cols-2 gap-6 mt-16">
          <motion.div
            {...fadeInUp}
            className="p-8 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500"
          >
            <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-4">
              <Monitor className="w-6 h-6 text-violet-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Our Mission</h3>
            <p className="text-neutral-400 leading-relaxed">
              To empower businesses with innovative technology solutions that
              simplify complexity and unlock new possibilities for growth and
              success.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="p-8 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4">
              <Globe className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Our Vision</h3>
            <p className="text-neutral-400 leading-relaxed">
              To be the global leader in crafting digital experiences that
              inspire, connect, and transform the way people interact with
              technology.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   SERVICES
   ═══════════════════════════════════════════════════════════ */
const services = [
  {
    icon: Code,
    title: 'Web Development',
    description:
      'Custom web applications built with modern frameworks, optimized for performance and scalability.',
    iconBg: 'bg-violet-500/10 border-violet-500/20',
    iconText: 'text-violet-400',
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    description:
      'Native and cross-platform mobile apps that deliver seamless user experiences on any device.',
    iconBg: 'bg-indigo-500/10 border-indigo-500/20',
    iconText: 'text-indigo-400',
  },
  {
    icon: Monitor,
    title: 'UI/UX Design',
    description:
      'Intuitive, user-centered designs that elevate your brand and delight your users at every touchpoint.',
    iconBg: 'bg-purple-500/10 border-purple-500/20',
    iconText: 'text-purple-400',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description:
      'Scalable cloud architecture and migration services for modern infrastructure needs.',
    iconBg: 'bg-blue-500/10 border-blue-500/20',
    iconText: 'text-blue-400',
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    description:
      'Intelligent solutions powered by cutting-edge AI/ML to automate and optimize your workflows.',
    iconBg: 'bg-emerald-500/10 border-emerald-500/20',
    iconText: 'text-emerald-400',
  },
  {
    icon: Shield,
    title: 'DevOps & Security',
    description:
      'Robust CI/CD pipelines and security-first practices to keep your applications safe and reliable.',
    iconBg: 'bg-rose-500/10 border-rose-500/20',
    iconText: 'text-rose-400',
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="relative py-24 md:py-32 bg-black overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <span className="text-violet-400 text-sm font-medium tracking-wider uppercase">
            What We Do
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-400">
            Our Services
          </h2>
          <p className="mt-6 text-neutral-400 max-w-2xl mx-auto text-lg">
            From concept to deployment, we provide end-to-end solutions tailored
            to your business needs.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative p-8 rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/[0.06] hover:border-white/[0.15] hover:bg-white/[0.05] transition-all duration-500"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-600/5 to-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                <div
                  className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 ${service.iconBg}`}
                >
                  <service.icon className={`w-7 h-7 ${service.iconText}`} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-violet-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-neutral-400 leading-relaxed text-sm">
                  {service.description}
                </p>
                <div className="mt-6 inline-flex items-center gap-1 text-sm text-violet-400 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  Learn more <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   TECH STACK
   ═══════════════════════════════════════════════════════════ */
const techCategories = [
  {
    title: 'Frontend',
    Icon: Monitor,
    techs: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js', 'Angular'],
  },
  {
    title: 'Backend',
    Icon: Server,
    techs: ['Node.js', 'Python', 'Go', 'Java', 'GraphQL', 'REST APIs'],
  },
  {
    title: 'Cloud & DevOps',
    Icon: Cloud,
    techs: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform', 'GitHub Actions'],
  },
  {
    title: 'Database',
    Icon: Database,
    techs: ['PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'Prisma', 'Supabase'],
  },
];

export function TechStack() {
  return (
    <section
      id="tech"
      className="relative py-24 md:py-32 bg-gradient-to-b from-black via-neutral-950 to-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <span className="text-violet-400 text-sm font-medium tracking-wider uppercase">
            Our Arsenal
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-400">
            Tech Stack
          </h2>
          <p className="mt-6 text-neutral-400 max-w-2xl mx-auto text-lg">
            We leverage the latest and most powerful technologies to build
            world-class solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {techCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600/20 to-indigo-600/20 flex items-center justify-center">
                  <category.Icon className="w-5 h-5 text-violet-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.techs.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-xl text-sm text-neutral-300 bg-white/[0.04] border border-white/[0.06] hover:border-violet-500/30 hover:bg-violet-500/5 hover:text-violet-300 transition-all duration-300 cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   CONTACT
   ═══════════════════════════════════════════════════════════ */
export function Contact() {
  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 bg-black overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(120,80,255,0.08),transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Info */}
          <motion.div {...fadeInUp}>
            <span className="text-violet-400 text-sm font-medium tracking-wider uppercase">
              Get in Touch
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-400">
              Let&apos;s Build Something
              <br />
              Amazing Together
            </h2>
            <p className="mt-6 text-neutral-400 text-lg leading-relaxed">
              Have a project in mind? We&apos;d love to hear about it. Reach out
              and let&apos;s discuss how we can bring your vision to life.
            </p>

            <div className="mt-10 space-y-6">
              {[
                { Icon: Mail, label: 'Email', value: 'hello@pias.dev' },
                { Icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
                { Icon: MapPin, label: 'Location', value: 'San Francisco, CA' },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-violet-400" />
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500">{label}</p>
                    <p className="text-white">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="p-8 md:p-10 rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.06]"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm text-neutral-400 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-5 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-neutral-600 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.06] transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-400 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full px-5 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-neutral-600 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.06] transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-400 mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full px-5 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-neutral-600 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.06] transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 text-white font-medium bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl hover:from-violet-500 hover:to-indigo-500 transition-all shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   DOWNLOAD CTA
   ═══════════════════════════════════════════════════════════ */
const highlights = [
  'Company overview & mission',
  'Full service catalog',
  'Tech stack & expertise',
  'Contact information',
];

export function DownloadCTA() {
  return (
    <section id="download" className="relative py-24 md:py-32 bg-black overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[160px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] p-10 md:p-16 text-center overflow-hidden"
        >
          {/* Inner glow */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-600/5 via-transparent to-indigo-600/5 pointer-events-none" />

          {/* Decorative grid dots */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

          <div className="relative">
            {/* Icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-600/20 to-indigo-600/20 border border-violet-500/20 mb-8"
            >
              <FileText className="w-10 h-10 text-violet-400" />
            </motion.div>

            <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-400 mb-4">
              Download Our Portfolio
            </h2>
            <p className="text-neutral-400 text-lg max-w-xl mx-auto mb-8">
              Get a comprehensive overview of PIAS — our services, expertise, and what makes us the right partner for your next project.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-3 max-w-md mx-auto mb-10 text-left">
              {highlights.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-violet-400 shrink-0" />
                  <span className="text-neutral-300 text-sm">{item}</span>
                </motion.div>
              ))}
            </div>

            {/* Download button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={downloadPortfolio}
              className="group inline-flex items-center justify-center gap-3 px-10 py-5 text-lg text-white font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl shadow-2xl shadow-violet-500/30 hover:shadow-violet-500/50 hover:from-violet-500 hover:to-indigo-500 transition-all cursor-pointer"
            >
              <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
              Download Portfolio
            </motion.button>

            <p className="mt-4 text-xs text-neutral-600">
              Beautiful HTML document · Opens in any browser · No signup required
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════════ */
export function Footer() {
  return (
    <footer className="relative py-12 bg-black border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
              <Code className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-semibold">PIAS</span>
          </div>

          {/* Credit */}
          <div className="flex items-center gap-2 text-sm text-neutral-500">
            <span>Designed &amp; Developed with</span>
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span>
              by <span className="text-violet-400 font-medium">PIAS</span>
            </span>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {[
              { Icon: GitBranch, href: '#', label: 'GitHub' },
              { Icon: Link2, href: '#', label: 'LinkedIn' },
              { Icon: Rss, href: '#', label: 'Twitter' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/[0.12] transition-all"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/[0.04] text-center text-sm text-neutral-600">
          &copy; {new Date().getFullYear()} PIAS. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
