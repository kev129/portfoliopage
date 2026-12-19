import { About } from './components/About'
import { Contact } from './components/Contact'
import { Cv } from './components/Cv'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { profile } from './data/profile'

const year = new Date().getFullYear()

export default function App() {
  return (
    <div id="top">
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Cv />
        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-xs text-slate-500">
        © {year} {profile.name}. Built with React, TypeScript and Tailwind.
      </footer>
    </div>
  )
}
