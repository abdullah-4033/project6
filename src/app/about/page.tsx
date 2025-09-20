'use client'
import Image from 'next/image'

const About = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">About Us</h1>
      <Image src="/hero.jpg" alt="About" width={400} height={300} className="rounded shadow" />
      <p className="mt-4 text-lg">We are passionate developers building modern web apps.</p>
    </div>
  )
}

export default About
