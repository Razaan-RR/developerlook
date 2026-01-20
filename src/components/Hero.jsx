function Hero({country, setCountry}) {
  return (
    <div>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Hello there</h1>
            <p className="py-6">Watch Latest News</p>

            <section>
                <h2>Select a country</h2>
                <select value={country}
                        onChange={(e)=>setCountry(e.target.value)}
                        style={{padding: "0.5rem", fontSize:"1rem"}}
                >
                    <option value="us">United States</option>
                </select>
            </section>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
