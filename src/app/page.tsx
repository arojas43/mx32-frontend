import FeaturedProperty from '@/components/Home/Mapa/Entidades'
import Hero from '@/components/Home/Hero'
import Properties from '@/components/Home/Properties'
import Testimonial from '@/components/Home/Testimonial/testimonial'
import GetInTouch from '@/components/Home/GetInTouch'


export default function Home() {
  return (
    <main>
      <Hero />

      <Properties />
      <FeaturedProperty />
      <Testimonial />
      <GetInTouch />
      
    </main>
  )
}
