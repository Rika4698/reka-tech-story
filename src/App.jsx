import './App.css'
import Childhood from './cpmponents/Childhood/Childhood'
import Footer from './cpmponents/Footer/Footer'
import Goals from './cpmponents/Goals/Goals'
import Hero from './cpmponents/Hero/Hero'
import ScrollToTopButton from './cpmponents/Hero/ScrollToTopButton'
import Hobbies from './cpmponents/Hobbies/Hobbies'
import Journey from './cpmponents/Journey/Journey'
import Project from './cpmponents/Project/Project'

function App() {
  

  return (
    <main className="font-fancy text-gray-800 bg-gray-50">
      <Hero />
      <Childhood />
      <Journey />
      <Hobbies />
      <Project />
      <Goals />
      <Footer />
      <ScrollToTopButton/>
    </main>
  )
}

export default App
