import ProductCard from "../components/ProductCard"
import SectionTitle from "../components/SectionTitle"

export default function Products() {
  return (
    <main className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 min-h-screen text-white py-20 px-10">
      <SectionTitle title="🛍️ All Products" />
      <div className="grid gap-10 mt-10 sm:grid-cols-2 lg:grid-cols-3">
        <ProductCard title="Headphones" price={30} image="/Headphones.jpg" />
        <ProductCard title="Mobilephone" price={500} image="/phones.jpg" />
        <ProductCard title="Smart watch" price={50} image="/watch.jpg" />
        <ProductCard title="Smart Speaker" price={129} image="/SmartSpeaker.jpg" />
        <ProductCard title="Drone Max" price={899} image="/dronemax.jpg" />
        <ProductCard title="VR Headset" price={399} image="/vrheadset.jpg" />
        <ProductCard title="Air Pods" price={20} image="/AirPods.jpg" />
      </div>
    </main>
  )
}