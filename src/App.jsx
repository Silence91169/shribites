import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Story from './components/Story'
import Products from './components/Products'
import Marquee from './components/Marquee'
import WhyUs from './components/WhyUs'
import Stats from './components/Stats'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Loader />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Products />
        <Marquee />
        <WhyUs />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
