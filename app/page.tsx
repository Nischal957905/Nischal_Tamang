import SiteShell from '@components/SiteShell'
import HomePage from '@components/HomePage'
import AboutPage from '@components/AboutPage'
import ExperiencePage from '@components/ExperiencePage'
import ProjectsPage from '@components/ProjectsPage'
import ContactPage from '@components/ContactPage'

const Home = () => {
  return (
    <SiteShell>
      <HomePage />
      <AboutPage />
      <ExperiencePage />
      <ProjectsPage />
      <ContactPage />
    </SiteShell>
  )
}

export default Home
