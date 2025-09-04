'use client'

import React, { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

// Simple tilt wrapper (no extra deps)
function Tilt({ children, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const px = (x / rect.width) * 2 - 1
      const py = (y / rect.height) * 2 - 1
      el.style.transform = `perspective(1000px) rotateX(${-py * 6}deg) rotateY(${px * 8}deg) translateZ(0)`
    }
    const onLeave = () => {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)'
    }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [])
  return (
    <div ref={ref} className={`will-change-transform transition-transform duration-200 ${className}`}>
      {children}
    </div>
  )
}

const features = [
  {
    title: 'IaaS — Infraestructura',
    desc: 'Servidores, redes y almacenamiento bajo demanda para escalar sin comprar hardware.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 7h16M4 12h16M4 17h16" />
        <rect x="3" y="5" width="18" height="14" rx="2" />
      </svg>
    ),
  },
  {
    title: 'PaaS — Plataforma',
    desc: 'Entornos listos para desplegar apps: CI/CD, runtimes y bases de datos gestionadas.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v20M2 12h20" />
        <circle cx="12" cy="12" r="6" />
      </svg>
    ),
  },
  {
    title: 'SaaS — Software',
    desc: 'Aplicaciones completas vía web listas para usar y pagar según consumo.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 6h18M3 12h18M3 18h18" />
        <circle cx="7" cy="12" r="2" />
        <circle cx="17" cy="12" r="2" />
      </svg>
    ),
  },
]

// Dev-time sanity checks (acts as lightweight test cases)
if (process.env.NODE_ENV !== 'production') {
  console.assert(Array.isArray(features) && features.length === 4, 'features should have 4 items')
  console.assert(features.every(f => typeof f.title === 'string' && f.icon), 'each feature needs title & icon')
}

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b1220] text-slate-100">
      {/* BACKGROUND LAYERS */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
        {/* Starry grid */}
        <div className="absolute inset-0 opacity-40 mix-blend-screen" style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,.08) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }} />
        {/* Conic aurora */}
        <div className="absolute -inset-[20%] animate-rotate-slow opacity-35 blur-3xl" style={{
          background:
            'conic-gradient(from 220deg at 50% 50%, rgba(2,132,199,.35), rgba(59,130,246,.15), rgba(30,58,138,.35), rgba(2,132,199,.35))',
        }} />
        {/* Gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0b1220]/40 to-[#050a16]" />
      </div>

      {/* FLOATING ORBS */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-72 w-72 animate-blob rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-64 w-64 animate-blob animation-delay-2000 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute -right-24 top-32 h-80 w-80 animate-blob animation-delay-4000 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      {/* NOISE OVERLAY */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]" style={{
        backgroundImage:
          'repeating-linear-gradient(90deg, rgba(255,255,255,.8) 0, rgba(255,255,255,.8) 1px, transparent 1px, transparent 2px), repeating-linear-gradient(0deg, rgba(255,255,255,.8) 0, rgba(255,255,255,.8) 1px, transparent 1px, transparent 2px)'
      }} />

      {/* NAV */}
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 shadow-[0_0_30px_rgba(59,130,246,.45)]" />
          <span className="text-sm font-medium tracking-widest text-sky-200/80">CLOUD • 2025</span>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-8 md:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-balance bg-gradient-to-b from-white via-sky-100 to-sky-300/70 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent drop-shadow-sm md:text-7xl"
            style={{ textShadow: '0 10px 30px rgba(59,130,246,.25)' }}
          >
            Computación en la nube
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}Ñ
            className="mx-auto mt-6 max-w-xl text-pretty text-base leading-7 text-slate-300 md:text-lg"
          >
            <span className="rounded-md bg-white/5 px-2 py-1 ring-1 ring-white/10">Kevyn Alejandro Cortes</span> — introduce tu firma y despliega tu primera app en la nube con estilo.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#features"
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(59,130,246,.45)] transition transform-gpu hover:scale-[1.02] active:scale-[.99]"
            >
              Explorar características
              <span className="relative inline-block h-4 w-4 overflow-hidden">
                <span className="absolute inset-0 translate-x-0 transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </a>
          </motion.div>
        </div>

        {/* Decorative ring */}
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-[70%] h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-[100%] border border-sky-300/10 [mask-image:radial-gradient(50%_50%_at_50%_50%,black,transparent)]" />
      </section>

      {/* FEATURES */}
      <section id="features" className="relative z-10 mx-auto max-w-7xl px-6 pb-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.65, delay: i * 0.08 }}
            >
              <Tilt className="">
                <div className="group relative h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:bg-white/[.07]">
                  {/* gradient border */}
                  <div aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                  <div aria-hidden className="pointer-events-none absolute inset-[-1px] rounded-2xl bg-gradient-to-br from-sky-500/0 via-sky-500/0 to-indigo-600/0 opacity-0 blur-xl transition duration-500 group-hover:opacity-30" />

                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400/20 to-blue-600/20 text-sky-200 ring-1 ring-inset ring-white/10">
                    {f.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{f.desc}</p>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA / SHOWCASE */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-28">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-sky-900/40 via-blue-900/40 to-indigo-900/40 p-8 shadow-[inset_0_0_80px_rgba(2,132,199,.15)]">
          <div className="absolute inset-0 bg-[radial-gradient(1000px_400px_at_80%_-10%,rgba(59,130,246,.35),transparent)]" />
          <div className="relative grid gap-8 lg:grid-cols-2">
            <div>
              <h4 className="text-2xl font-bold text-white">¿Como ejecuto esto?</h4>
              <div className="mt-6 flex flex-wrap gap-3">
                {['Next.js', 'API Routes', 'CI/CD', 'Edge'].map((chip) => (
                  <span key={chip} className="rounded-full border border-sky-400/30 bg-white/5 px-3 py-1 text-xs text-sky-200/90 backdrop-blur">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative">
              {/* Fake terminal */}
              <div className="rounded-2xl border border-white/10 bg-[#0d1424] p-4 font-mono text-[13px] text-slate-200 shadow-[0_20px_60px_rgba(2,132,199,.15)]">
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400/70" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
                  <span className="h-3 w-3 rounded-full bg-green-400/70" />
                  <span className="ml-3 text-xs text-slate-400">terminal — deploy</span>
                </div>
                <pre className="whitespace-pre-wrap leading-6"><code>{`$ npm run dev
Ready on http://localhost:3000
 ✨`}</code></pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GUIDES */}
      <section id="deploy-guide" className="relative z-10 mx-auto max-w-7xl px-6 pb-28">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Guía: Subir a GitHub y desplegar en Render
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Sigue estos pasos para llevar esta landing de <span className="text-sky-300">Next.js</span> a producción.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Panel 1: GitHub */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
            <div className="relative">
              <h3 className="text-xl font-bold text-white">1) Subir el proyecto a GitHub</h3>
              <ol className="mt-4 space-y-3 text-sm leading-6 text-slate-200">
                <li>
                  <span className="font-semibold text-sky-300">A.</span> Crea un repositorio vacío en GitHub (público). No agregues README ni .gitignore por ahora.
                </li>
                <li>
                  <span className="font-semibold text-sky-300">B.</span> Inicializa Git en tu proyecto (si aún no lo has hecho):
                  <pre className="mt-2 rounded-xl border border-white/10 bg-[#0d1424] p-3 font-mono text-xs text-slate-200"><code>{`# dentro de la carpeta del proyecto
git init

# asegúrate de tener un .gitignore adecuado
# (Next.js suele generarlo; añade estas líneas si faltan)
/.next
/node_modules
.env*`}</code></pre>
                </li>
                <li>
                  <span className="font-semibold text-sky-300">C.</span> Comprueba que tu <span className="font-mono">package.json</span> tiene los scripts básicos:
                  <pre className="mt-2 rounded-xl border border-white/10 bg-[#0d1424] p-3 font-mono text-xs text-slate-200"><code>{`{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "engines": {
    "node": ">=18.18.0 || >=20.0.0"
  }
}`}</code></pre>
                </li>
                <li>
                  <span className="font-semibold text-sky-300">D.</span> Crea tu primer commit y conecta el remoto:
                  <pre className="mt-2 rounded-xl border border-white/10 bg-[#0d1424] p-3 font-mono text-xs text-slate-200"><code>{`git add .
git commit -m "init: landing de Computación en la nube"

git branch -M main
# Reemplaza URL por la de tu repo
git remote add origin https://github.com/USUARIO/NOMBRE_REPO.git
git push -u origin main`}</code></pre>
                </li>
              </ol>
            </div>
          </div>

          {/* Panel 2: Render */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
            <div className="relative">
              <h3 className="text-xl font-bold text-white">2) Desplegar en Render</h3>
              <ol className="mt-4 space-y-3 text-sm leading-6 text-slate-200">
                <li>
                  <span className="font-semibold text-sky-300">A.</span> Entra a tu cuenta en Render y haz clic en <span className="font-semibold">New ➜ Web Service</span>. Conecta tu GitHub y selecciona el repositorio y la rama <span className="font-mono">main</span>.
                </li>
                <li>
                  <span className="font-semibold text-sky-300">B.</span> Configura el servicio:
                  <ul className="mt-2 list-inside list-disc space-y-1 text-slate-300">
                    <li><span className="font-semibold">Language:</span> <span className="font-mono">Node</span></li>
                    <li><span className="font-semibold">Branch:</span> <span className="font-mono">main o la que hayas elegido</span></li>
                    <li><span className="font-semibold">Build Command:</span> <span className="font-mono">npm install; npm run build</span></li>
                    <li><span className="font-semibold">Start Command:</span> <span className="font-mono">npm run start</span> (Render exporta <span className="font-mono">PORT</span> automáticamente)</li>
                  </ul>
                </li>
                <li>
                  <span className="font-semibold text-sky-300">C.</span> Auto Deploy: <span className="font-semibold">Render</span> escuchará automáticamente para que cada push a <span className="font-mono">main</span> publique automáticamente.
                </li>

                <li>
                  <span className="font-semibold text-sky-300">D.</span> Guarda y despliega. Render instalará dependencias, construirá con Next y levantará el servicio. Observa <em>Logs</em> para verificar que corre en el puerto asignado.
                </li>
              </ol>
              <div className="mt-5 rounded-2xl border border-sky-400/20 bg-sky-400/10 p-4 text-xs text-sky-100">
                <p className="font-semibold">Solución de problemas comunes</p>
                <ul className="mt-2 list-inside list-disc space-y-1">
                  <li>
                    <span className="font-semibold">Error de versión de Node:</span> define <span className="font-mono">&quot;engines.node&quot;</span> en <span className="font-mono">package.json</span> (18.18+ o 20+).
                  </li>
                  <li>
                    <span className="font-semibold">404 al refrescar rutas:</span> usa <span className="font-mono">next start</span> (Web Service), no un <em>Static Site</em> si tienes rutas dinámicas.
                  </li>
                  <li>
                    <span className="font-semibold">Variables no leídas:</span> asegúrate de definirlas en Render y re‑deploy. Para exponerlas al cliente usa prefijo <span className="font-mono">NEXT_PUBLIC_</span>.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 mx-auto max-w-7xl px-6 pb-14 text-center text-xs text-slate-400">
        DOCENTE: <span className="text-sky-300">Sebastian Felipe Agudelo Agudelo</span> · 2025
      </footer>

      {/* CUSTOM KEYFRAMES & UTILITIES */}
      <style jsx global>{`
        @keyframes rotate-slow { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }
        .animate-rotate-slow { animation: rotate-slow 40s linear infinite; }
        @keyframes blob { 0%, 100% { transform: translate(0,0) scale(1) } 33% { transform: translate(20px,-10px) scale(1.05) } 66% { transform: translate(-10px,10px) scale(0.98) } }
        .animate-blob { animation: blob 12s ease-in-out infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </main>
  )
}