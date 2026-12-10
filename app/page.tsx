import SiteShell from '@components/SiteShell'
import HomePage from '@components/HomePage'
import AboutPage from '@components/AboutPage'
import ExperiencePage from '@components/ExperiencePage'
import DevelopPage from '@components/DevelopPage'
import DesignPage from '@components/DesignPage'
import ContactPage from '@components/ContactPage'

const Home = () => {
  return (
    <SiteShell>
      <HomePage />
      <AboutPage />
      <ExperiencePage />
      <DevelopPage />
      <DesignPage />
      <ContactPage />
    </SiteShell>
  )
}

export default Home
