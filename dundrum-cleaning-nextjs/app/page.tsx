export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      <section className="bg-blue-50 py-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Professional Home Cleaning in Dundrum
        </h1>

        <p className="text-lg max-w-2xl mx-auto mb-6">
          Reliable, insured, and eco-friendly cleaning services across Dundrum and South Dublin.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4">
          <a
            href="tel:+353899883068"
            className="bg-black text-white px-6 py-3 rounded-lg"
          >
            📞 Call Now
          </a>

          <a
            href="https://wa.me/353899883068"
            target="_blank"
            className="bg-green-500 text-white px-6 py-3 rounded-lg"
          >
            💬 WhatsApp Instant Quote
          </a>
        </div>
      </section>

      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Cleaning Services
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            ["Regular Cleaning", "Weekly and bi-weekly home cleaning."],
            ["Deep Cleaning", "Full deep cleaning for kitchens and bathrooms."],
            ["End of Tenancy", "Move-out cleaning services."],
            ["One-Time Cleaning", "Perfect for events or spring cleaning."],
          ].map(([title, desc]) => (
            <div key={title} className="border rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-xl mb-2">{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Why Choose Us</h2>

        <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <p>✔ Fully insured cleaners</p>
          <p>✔ Eco-friendly products</p>
          <p>✔ Flexible scheduling</p>
          <p>✔ Satisfaction guaranteed</p>
        </div>
      </section>

      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Get Your Free Quote Today
        </h2>

        <a
          href="https://wa.me/353899883068"
          target="_blank"
          className="bg-green-500 text-white px-8 py-4 rounded-lg inline-block"
        >
          💬 Request Instant Quote
        </a>
      </section>

      <footer className="text-center py-10 text-sm text-gray-600">
        <p>Home Cleaning Services in Dundrum & South Dublin</p>
        <p>© 2026 Dundrum Cleaning Services</p>
      </footer>
    </main>
  )
}
