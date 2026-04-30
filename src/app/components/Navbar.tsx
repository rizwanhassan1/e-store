import Link from "next/link"

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-gradient-to-r from-pink-500 via-purple-600 to-blue-500 text-white shadow-lg">
      <h1 className="text-2xl font-extrabold tracking-wide">
        Rizwan <span className="text-yellow-300">Store</span>
      </h1>

      <ul className="flex space-x-6 font-medium">
        <li>
          <Link href="/" className="hover:text-yellow-300 transition">
            Home
          </Link>
        </li>
        <li>
          <Link href="/products" className="hover:text-yellow-300 transition">
            Products
          </Link>
        </li>
        <li>
          <Link href="/cart" className="hover:text-yellow-300 transition">
            Cart
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar