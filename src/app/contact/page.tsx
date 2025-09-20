'use client'
import Image from 'next/image'

const Contact = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
      <Image src="/hero.jpg" alt="Contact" width={800} height={400} className="rounded shadow" />
      <p className="mt-4 text-lg">Feel free to reach out for collaborations or queries.</p>
    </div>
  )
}

export default Contact
