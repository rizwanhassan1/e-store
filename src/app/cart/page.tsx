export default function Cart() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-yellow-400 text-white">
      <h1 className="text-5xl font-bold drop-shadow-lg">🛒 Your Cart</h1>
      <p className="mt-6 text-lg text-white/80">
        Your selected products will appear here.
      </p>
      <button className="mt-10 px-8 py-4 rounded-2xl bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 font-semibold text-lg shadow-xl hover:scale-110 transition">
        Checkout
      </button>
    </main>
  )
}