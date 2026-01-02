import React from 'react'
import HomeHero from './HomeHero'
import HomeTestimonials from './HomeTestimonials'
import HomeOverview from './HomeOverview'
import HomeNewsletter from './HomeNewsletter'
import AboutCta from '../AboutPage/AboutCta'

const Home = () => {
  return (
   <><HomeHero /><HomeTestimonials />
   <HomeOverview />
   <HomeNewsletter />
   <AboutCta />

   </>
  )
}

export default Home
