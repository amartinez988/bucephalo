'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FadeInSection, ScaleInSection } from './components/ParallaxSection'

const Scene3D = dynamic(() => import('./components/Scene3D'), { ssr: false })

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <motion.div 
              className="w-10 h-10 bg-gradient-to-br from-fuchsia-500 to-cyan-400 rounded-xl flex items-center justify-center"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <span className="text-black font-bold text-xl">B</span>
            </motion.div>
            <span className="text-xl font-light tracking-[0.2em]">BUCEPHALO</span>
          </Link>
          <div className="hidden md:flex items-center gap-10">
            <a href="#services" className="text-gray-400 hover:text-white transition text-sm tracking-wider">Services</a>
            <a href="#products" className="text-gray-400 hover:text-white transition text-sm tracking-wider">Products</a>
            <a href="#contact" className="text-gray-400 hover:text-white transition text-sm tracking-wider">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* 3D Background */}
        <Scene3D />
        
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/5 border border-white/10 rounded-full mb-10 backdrop-blur-sm">
              <span className="w-2 h-2 bg-fuchsia-500 rounded-full animate-pulse" />
              <span className="text-gray-300 text-sm tracking-wider">Automation & AI Consulting</span>
            </div>
          </motion.div>
          
          <motion.h1 
            className="text-6xl md:text-8xl lg:text-9xl font-extralight tracking-tight mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <span className="block">Build</span>
            <span className="block bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent">
              Smarter
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-400 font-light max-w-2xl mx-auto mb-14 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            We solve industry problems through intelligent automation.
            Making teams more efficient, one workflow at a time.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-5 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <motion.a 
              href="#contact" 
              className="group px-10 py-5 bg-gradient-to-r from-fuchsia-500 to-cyan-400 text-black font-medium rounded-2xl shadow-2xl shadow-fuchsia-500/20"
              whileHover={{ scale: 1.02, boxShadow: "0 30px 60px -15px rgba(247, 37, 133, 0.3)" }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="flex items-center justify-center gap-3">
                Start a Project
                <motion.span 
                  className="inline-block"
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                >→</motion.span>
              </span>
            </motion.a>
            <motion.a 
              href="#services" 
              className="px-10 py-5 border border-white/20 text-white rounded-2xl backdrop-blur-sm"
              whileHover={{ scale: 1.02, borderColor: "rgba(247, 37, 133, 0.5)" }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Services
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border border-white/20 rounded-full flex justify-center pt-2"
          >
            <motion.div className="w-1.5 h-3 bg-fuchsia-500 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-40 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-fuchsia-950/5 to-black" />
        
        <div className="relative max-w-7xl mx-auto px-6">
          <FadeInSection className="text-center mb-24">
            <span className="text-fuchsia-500/80 text-sm tracking-[0.3em] uppercase mb-6 block">What We Do</span>
            <h2 className="text-5xl md:text-7xl font-extralight mb-8">
              Our <span className="text-cyan-400">Services</span>
            </h2>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto font-light">
              We bring solutions to industry problems by automating daily work
              and streamlining operations.
            </p>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "◆",
                title: "AI Integration",
                description: "Harness artificial intelligence to automate decisions, extract insights, and eliminate repetitive work.",
                features: ["Document Processing", "Intelligent Automation", "Custom AI Solutions"]
              },
              {
                icon: "◇",
                title: "Workflow Automation",
                description: "Transform manual processes into seamless automated workflows. We identify bottlenecks and eliminate them.",
                features: ["Process Optimization", "System Integration", "Custom Tooling"]
              },
              {
                icon: "○",
                title: "SaaS Development",
                description: "From concept to launch, we build software products that solve real problems and scale with your business.",
                features: ["Product Strategy", "Full-Stack Development", "Launch & Scale"]
              }
            ].map((service, i) => (
              <FadeInSection key={i} delay={i * 0.15}>
                <motion.div 
                  className="group relative h-full"
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-fuchsia-500/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl" />
                  <div className="relative h-full p-10 bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.05] group-hover:border-fuchsia-500/20 rounded-3xl transition-all duration-500">
                    <div className="text-4xl text-cyan-400/60 mb-8 font-light">{service.icon}</div>
                    <h3 className="text-2xl font-light text-white mb-5">{service.title}</h3>
                    <p className="text-gray-500 leading-relaxed mb-8">{service.description}</p>
                    <ul className="space-y-3">
                      {service.features.map((feature, j) => (
                        <li key={j} className="flex items-center gap-3 text-gray-600 text-sm">
                          <span className="w-1 h-1 bg-fuchsia-500 rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-40 relative">
        <div className="max-w-7xl mx-auto px-6">
          <FadeInSection className="text-center mb-24">
            <span className="text-fuchsia-500/80 text-sm tracking-[0.3em] uppercase mb-6 block">Our Products</span>
            <h2 className="text-5xl md:text-7xl font-extralight mb-8">
              Built by <span className="text-cyan-400">Us</span>
            </h2>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto font-light">
              Products born from real problems, designed with obsessive attention to detail.
            </p>
          </FadeInSection>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Uplio */}
            <ScaleInSection>
              <motion.div 
                className="group relative"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700" />
                <div className="relative p-10 bg-gradient-to-br from-white/[0.03] to-transparent border border-white/[0.05] group-hover:border-emerald-500/20 rounded-[2rem] transition-all duration-500">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-3xl font-light text-emerald-400">Uplio</span>
                    <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs tracking-wider rounded-full border border-emerald-500/20">CRM</span>
                  </div>
                  <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                    Modern CRM designed for service businesses. Manage leads, automate follow-ups, and close more deals.
                  </p>
                  <div className="grid grid-cols-2 gap-3 mb-10">
                    {["Lead Management", "Automated Follow-ups", "Pipeline Tracking", "Team Collaboration"].map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-500 text-sm">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                        {f}
                      </div>
                    ))}
                  </div>
                  <motion.a 
                    href="https://uplio.app" 
                    target="_blank"
                    className="inline-flex items-center gap-3 px-6 py-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl"
                    whileHover={{ backgroundColor: "rgba(16, 185, 129, 0.2)" }}
                  >
                    Visit Uplio <span>→</span>
                  </motion.a>
                </div>
              </motion.div>
            </ScaleInSection>

            {/* FormFlow */}
            <ScaleInSection>
              <motion.div 
                className="group relative"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/10 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700" />
                <div className="relative p-10 bg-gradient-to-br from-white/[0.03] to-transparent border border-white/[0.05] group-hover:border-blue-500/20 rounded-[2rem] transition-all duration-500">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-3xl font-light">Form<span className="text-blue-400">Flow</span></span>
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs tracking-wider rounded-full border border-blue-500/20">AI</span>
                  </div>
                  <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                    AI-powered PDF auto-filling for businesses. Stop typing the same information into vendor forms.
                  </p>
                  <div className="grid grid-cols-2 gap-3 mb-10">
                    {["AI Field Detection", "Scanned PDF Support", "Team Collaboration", "Template Library"].map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-500 text-sm">
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                        {f}
                      </div>
                    ))}
                  </div>
                  <motion.a 
                    href="https://formflow.io" 
                    target="_blank"
                    className="inline-flex items-center gap-3 px-6 py-3 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-xl"
                    whileHover={{ backgroundColor: "rgba(59, 130, 246, 0.2)" }}
                  >
                    Visit FormFlow <span>→</span>
                  </motion.a>
                </div>
              </motion.div>
            </ScaleInSection>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { value: "100+", label: "Hours Saved" },
              { value: "1000+", label: "Documents Processed" },
              { value: "99%", label: "Accuracy" },
              { value: "24/7", label: "Automation" },
            ].map((stat, i) => (
              <FadeInSection key={i} delay={i * 0.1} className="text-center">
                <div className="text-5xl md:text-6xl font-extralight text-cyan-400 mb-3">{stat.value}</div>
                <div className="text-gray-600 text-sm tracking-wider uppercase">{stat.label}</div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-40 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-fuchsia-950/10 via-transparent to-transparent" />
        
        <FadeInSection className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="text-fuchsia-500/80 text-sm tracking-[0.3em] uppercase mb-6 block">Get In Touch</span>
          <h2 className="text-5xl md:text-7xl font-extralight mb-8">
            Let&apos;s <span className="text-cyan-400">Build</span>
          </h2>
          <p className="text-gray-500 text-xl mb-16 max-w-xl mx-auto font-light">
            Tell us about the problems you&apos;re facing. We&apos;ll show you the path to efficiency.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <motion.a 
              href="mailto:hello@bucephalo.com" 
              className="px-10 py-5 bg-gradient-to-r from-fuchsia-500 to-cyan-400 text-black font-medium rounded-2xl shadow-2xl shadow-fuchsia-500/20"
              whileHover={{ scale: 1.02, boxShadow: "0 30px 60px -15px rgba(247, 37, 133, 0.3)" }}
              whileTap={{ scale: 0.98 }}
            >
              hello@bucephalo.com
            </motion.a>
            <motion.a 
              href="https://calendly.com/bucephalo" 
              target="_blank"
              className="px-10 py-5 border border-white/20 text-white rounded-2xl"
              whileHover={{ scale: 1.02, borderColor: "rgba(247, 37, 133, 0.5)" }}
              whileTap={{ scale: 0.98 }}
            >
              Schedule a Call
            </motion.a>
          </div>
        </FadeInSection>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-fuchsia-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-sm">B</span>
              </div>
              <span className="text-gray-500 text-sm">Bucephalo Consulting Inc.</span>
            </div>
            <div className="flex items-center gap-8 text-gray-600 text-sm">
              <a href="#" className="hover:text-white transition">Privacy</a>
              <a href="#" className="hover:text-white transition">Terms</a>
              <a href="https://linkedin.com" className="hover:text-white transition">LinkedIn</a>
              <a href="https://github.com" className="hover:text-white transition">GitHub</a>
            </div>
            <div className="text-gray-600 text-sm">
              © 2026 Bucephalo
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
