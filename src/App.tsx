import { site, type SectionId, type SectionMeta } from './data/site.ts'
import { About } from './components/About.tsx'
import { Contact } from './components/Contact.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { Hero } from './components/Hero.tsx'
import { Stack } from './components/Stack.tsx'
import { Work } from './components/Work.tsx'

const sections: Record<SectionId, (props: { section: SectionMeta }) => React.ReactElement> = {
  about: About,
  work: Work,
  stack: Stack,
  contact: Contact,
}

export default function App() {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content">
        <Hero />
        {site.nav.map((section) => {
          const SectionView = sections[section.id]
          return <SectionView key={section.id} section={section} />
        })}
      </main>
      <Footer />
    </>
  )
}
