import ProductCard from "./components/ProductCard"
import SectionTitle from "./components/SectionTitle"

export default function Home() {
  return (
    <main className="bg-gradient-to-br from-pink-400 via-blue-500 to-yellow-500 min-h-screen text-white">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-6">
        <h1 className="text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 via-red-300 to-green-300 drop-shadow-lg">
          Welcome to Rizwan’s Store
        </h1>
        <p className="mt-6 text-lg text-white/90 max-w-2xl">
          Discover premium, colourful and stylish products at the best prices!
        </p>
        <button className="mt-8 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-400 via-pink-500 to-yellow-600 font-semibold text-lg shadow-xl hover:scale-110 transition">
          🛍️ Shop Now
        </button>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-10">
        <SectionTitle title="🌟 Featured Products" />

        <div className="grid gap-10 mt-10 sm:grid-cols-2 lg:grid-cols-3">
          <ProductCard
            title="samsungX20"
            price={500}
            image="/phones.jpg"
          />
          <ProductCard
            title="Headphones"
            price={30}
            image="/Headphones.jpg"
          />
          <ProductCard
            title="watch"
            price={50}
            image="/watch.jpg"
          />
          <ProductCard
          title="air pods"
          price={30}
          image="/AirPods.jpg"
          />
        </div>
      </section>
    </main>
  )
}