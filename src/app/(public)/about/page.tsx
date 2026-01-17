import Image from 'next/image'

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold">About</h1>
          <p className="mt-2 text-muted-foreground">We provide reliable, developer-friendly market data APIs for Forex, Crypto, and Stocks. Our mission is to make market data accessible and simple to integrate.</p>
          <ul className="mt-6 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li>High-availability infrastructure</li>
            <li>Low-latency endpoints worldwide</li>
            <li>Transparent pricing and SLA</li>
          </ul>
        </div>
        <div className="relative aspect-video overflow-hidden rounded-xl border">
          <Image src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6" alt="Team" fill className="object-cover" />
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-semibold">Trusted by teams</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {["https://images.unsplash.com/photo-1454165205744-3b78555e5572","https://images.unsplash.com/photo-1460925895917-afdab827c52f","https://images.unsplash.com/photo-1518779578993-ec3579fee39f","https://images.unsplash.com/photo-1504805572947-34fad45aed93"].map((src,i)=> (
            <div key={i} className="relative aspect-[3/1] overflow-hidden rounded-md border bg-white">
              <Image src={src} alt={`logo-${i}`} fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
