import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Footer from "./components/Footer"

function App() {
  return (
    <div style={{ fontFamily: "Arial", margin: 0, backgroundColor: "#f4f6fb", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Footer />
    </div>
  )
}
export default App