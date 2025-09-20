'use client'
import Image from 'next/image'

const Home = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">Welcome to Home Page</h1>
      <Image src="/hero.jpg" alt="Home" width={800} height={400} className="rounded shadow" />
      <p className="mt-4 text-lg">This is the home page of our professional site.</p>
    </div>
  )
}

export default Home
