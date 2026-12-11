import SiteShell from '@components/SiteShell'
import HomePage from '@components/HomePage'
import AboutPage from '@components/AboutPage'
import ExperiencePage from '@components/ExperiencePage'
import EducationPage from '@components/EducationPage'
import ProjectsPage from '@components/ProjectsPage'
import ContactPage from '@components/ContactPage'

const Home = () => {
  return (
    <SiteShell>
      <HomePage />
      <AboutPage />
      <ExperiencePage />
      <EducationPage />
      <ProjectsPage />
      <ContactPage />
    </SiteShell>
  )
}

export default Home
