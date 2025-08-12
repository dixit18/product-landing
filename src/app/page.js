import Header from './components/Header'
import HeroSection from './components/HeroSection'
import NewArrivals from './components/NewArrivals'
import TopSelling from './components/TopSelling'
import Testimonials from './components/Testimonials'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <NewArrivals />
      <TopSelling />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  )
}