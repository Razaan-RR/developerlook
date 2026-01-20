import React, { useState } from 'react'
import Hero from '../components/Hero'
import NewsSection from '../components/NewsSection'

function Home() {
  const [country, setCountry] = useState("us")  
  return (
    <div>
        <Hero country={country} setCountry={setCountry}></Hero>
        <NewsSection country={country}></NewsSection>
    </div>
  )
}

export default Home