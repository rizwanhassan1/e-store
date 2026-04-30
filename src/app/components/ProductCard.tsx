interface ProductCardProps {
  title: string
  price: number
  image: string
}

const ProductCard = ({ title, price, image }: ProductCardProps) => {
  return (
    <div className="bg-white text-gray-900 rounded-2xl shadow-lg hover:shadow-2xl transition p-6 flex flex-col items-center">
      <img src={image} alt={title} className="w-40 h-40 object-cover mb-4 rounded-xl" />
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-pink-600 font-semibold mt-2">${price}</p>
      <button className="mt-4 px-6 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-medium shadow hover:scale-105 transition">
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard