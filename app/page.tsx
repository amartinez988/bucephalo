import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-xl">B</span>
            </div>
            <span className="text-xl font-light tracking-wider">BUCEPHALO</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#story" className="text-gray-400 hover:text-amber-400 transition text-sm tracking-wide">Our Story</a>
            <a href="#services" className="text-gray-400 hover:text-amber-400 transition text-sm tracking-wide">Services</a>
            <a href="#products" className="text-gray-400 hover:text-amber-400 transition text-sm tracking-wide">Products</a>
            <a href="#contact" className="px-5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-medium rounded-lg hover:from-amber-400 hover:to-amber-500 transition text-sm">
              Contact Us
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-amber-950/20 via-black to-black" />
        
        {/* Animated grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(251, 191, 36, 0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(251, 191, 36, 0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        {/* Radial glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-amber-500/10 rounded-full blur-[150px]" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full mb-8">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            <span className="text-amber-400 text-sm tracking-wide">Conquering Complexity Since 2024</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-tight mb-6">
            Turn Toward
            <br />
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent font-light">
              The Sun
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 font-light max-w-3xl mx-auto mb-12 leading-relaxed">
            Like Alexander taming the untameable Bucephalus, we conquer the complexity 
            that others fear. Through AI and automation, we bring clarity to chaos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#services" 
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-medium rounded-xl hover:from-amber-400 hover:to-amber-500 transition shadow-lg shadow-amber-500/25"
            >
              Discover Our Services
            </a>
            <a 
              href="#story" 
              className="px-8 py-4 border border-gray-700 text-gray-300 hover:border-amber-500/50 hover:text-amber-400 rounded-xl transition"
            >
              Our Story
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600">
          <span className="text-xs tracking-widest">SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-amber-500/50 to-transparent" />
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="py-32 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-amber-500 text-sm tracking-widest uppercase mb-4 block">The Legend</span>
              <h2 className="text-4xl md:text-5xl font-light mb-8 leading-tight">
                The Horse That
                <br />
                <span className="text-amber-400">Conquered The World</span>
              </h2>
              <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                <p>
                  In 344 BC, a wild black stallion was brought before King Philip II of Macedon. 
                  No one could tame him. The horse reared and bucked, terrifying all who approached.
                </p>
                <p>
                  But young Alexander saw what others missed: <span className="text-white">the horse was afraid of his own shadow.</span> 
                  He turned Bucephalus toward the sun, mounted him, and rode into legend.
                </p>
                <p>
                  Together, they would conquer the known world — from Greece to Egypt to India. 
                  Not through brute force, but through <span className="text-amber-400">understanding what others feared.</span>
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-amber-900/20 to-black rounded-3xl border border-amber-900/30 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-[120px] mb-4">🏛️</div>
                  <p className="text-gray-500 text-sm tracking-widest uppercase">Est. MMXXIV</p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border border-amber-500/30 rounded-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-amber-500/20 rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-gradient-to-b from-black via-amber-950/10 to-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <blockquote className="text-3xl md:text-4xl font-light text-gray-300 leading-relaxed mb-8">
            &ldquo;Every business has its shadow — complexity it fears to face. 
            <span className="text-amber-400"> We turn you toward the sun.</span>&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-amber-500/50" />
            <span className="text-amber-500 text-sm tracking-widest uppercase">Our Philosophy</span>
            <div className="w-12 h-px bg-amber-500/50" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-amber-500 text-sm tracking-widest uppercase mb-4 block">What We Do</span>
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              Taming <span className="text-amber-400">Complexity</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              We specialize in conquering the workflows that slow you down, 
              using AI and automation to bring clarity to chaos.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="group p-8 bg-gradient-to-b from-gray-900/50 to-black border border-gray-800 hover:border-amber-500/50 rounded-2xl transition-all duration-300">
              <div className="w-14 h-14 bg-amber-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500/20 transition">
                <span className="text-3xl">🤖</span>
              </div>
              <h3 className="text-xl font-medium text-white mb-4">AI Integration</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                Harness the power of artificial intelligence to automate decisions, 
                extract insights, and eliminate repetitive work.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <span className="text-amber-500">→</span> Document Processing
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-500">→</span> Intelligent Automation
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-500">→</span> Custom AI Solutions
                </li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="group p-8 bg-gradient-to-b from-gray-900/50 to-black border border-gray-800 hover:border-amber-500/50 rounded-2xl transition-all duration-300">
              <div className="w-14 h-14 bg-amber-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500/20 transition">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-xl font-medium text-white mb-4">Workflow Automation</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                Transform manual processes into seamless automated workflows. 
                We identify bottlenecks and eliminate them.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <span className="text-amber-500">→</span> Process Optimization
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-500">→</span> System Integration
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-500">→</span> Custom Tooling
                </li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className="group p-8 bg-gradient-to-b from-gray-900/50 to-black border border-gray-800 hover:border-amber-500/50 rounded-2xl transition-all duration-300">
              <div className="w-14 h-14 bg-amber-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500/20 transition">
                <span className="text-3xl">🛠️</span>
              </div>
              <h3 className="text-xl font-medium text-white mb-4">SaaS Development</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                From concept to launch, we build software products that solve 
                real problems and scale with your business.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <span className="text-amber-500">→</span> Product Strategy
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-500">→</span> Full-Stack Development
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-500">→</span> Launch & Scale
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-32 bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-amber-500 text-sm tracking-widest uppercase mb-4 block">Our Products</span>
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              Built by <span className="text-amber-400">Bucephalo</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              Products born from real problems, designed with obsessive attention to detail.
            </p>
          </div>

          {/* FormFlow Product Card */}
          <div className="max-w-4xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
              <div className="relative p-8 md:p-12 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-3xl font-bold text-white">
                        Form<span className="text-blue-400">Flow</span>
                      </div>
                      <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">AI</span>
                    </div>
                    <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                      AI-powered PDF auto-filling for businesses. Stop typing the same information 
                      into vendor forms over and over. Fill once, use forever.
                    </p>
                    <ul className="grid grid-cols-2 gap-3 mb-8 text-sm text-gray-500">
                      <li className="flex items-center gap-2">
                        <span className="text-blue-400">✓</span> AI Field Detection
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-blue-400">✓</span> Scanned PDF Support
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-blue-400">✓</span> Team Collaboration
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-blue-400">✓</span> Template Library
                      </li>
                    </ul>
                    <a 
                      href="https://formflow.io" 
                      target="_blank"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition"
                    >
                      Visit FormFlow
                      <span>→</span>
                    </a>
                  </div>
                  <div className="w-full md:w-64 h-48 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl border border-blue-500/20 flex items-center justify-center">
                    <div className="text-6xl">📄</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Coming Soon */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 text-sm tracking-widest uppercase">More products coming soon</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 border-y border-gray-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-light text-amber-400 mb-2">100+</div>
              <div className="text-gray-500 text-sm tracking-wide uppercase">Hours Saved</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-light text-amber-400 mb-2">1000+</div>
              <div className="text-gray-500 text-sm tracking-wide uppercase">Documents Processed</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-light text-amber-400 mb-2">99%</div>
              <div className="text-gray-500 text-sm tracking-wide uppercase">Accuracy</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-light text-amber-400 mb-2">24/7</div>
              <div className="text-gray-500 text-sm tracking-wide uppercase">Automation</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-amber-500 text-sm tracking-widest uppercase mb-4 block">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Ready to <span className="text-amber-400">Conquer</span>?
          </h2>
          <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto">
            Tell us about the complexity you&apos;re facing. We&apos;ll show you the path to clarity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:hello@bucephalo.com" 
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-medium rounded-xl hover:from-amber-400 hover:to-amber-500 transition shadow-lg shadow-amber-500/25"
            >
              hello@bucephalo.com
            </a>
            <a 
              href="https://calendly.com/bucephalo" 
              target="_blank"
              className="px-8 py-4 border border-gray-700 text-gray-300 hover:border-amber-500/50 hover:text-amber-400 rounded-xl transition"
            >
              Schedule a Call
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-black font-bold">B</span>
              </div>
              <span className="text-gray-400">Bucephalo Consulting Inc.</span>
            </div>
            <div className="flex items-center gap-6 text-gray-600 text-sm">
              <a href="#" className="hover:text-amber-400 transition">Privacy</a>
              <a href="#" className="hover:text-amber-400 transition">Terms</a>
              <a href="https://linkedin.com/company/bucephalo" className="hover:text-amber-400 transition">LinkedIn</a>
              <a href="https://github.com/bucephalo" className="hover:text-amber-400 transition">GitHub</a>
            </div>
            <div className="text-gray-600 text-sm">
              © 2026 Bucephalo. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
