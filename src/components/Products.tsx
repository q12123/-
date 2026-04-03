const products = [
  {
    id: 1,
    name: "All-Season Pro",
    brand: "TirePro",
    size: "225/45 R18",
    price: 129.99,
    rating: 4.8,
    reviews: 342,
    category: "All-Season",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Winter Elite",
    brand: "TirePro",
    size: "205/55 R16",
    price: 149.99,
    rating: 4.9,
    reviews: 256,
    category: "Winter",
    badge: "Top Rated",
  },
  {
    id: 3,
    name: "Sport Maxx",
    brand: "TirePro",
    size: "245/40 R19",
    price: 189.99,
    rating: 4.7,
    reviews: 189,
    category: "Performance",
    badge: null,
  },
  {
    id: 4,
    name: "Highway Touring",
    brand: "TirePro",
    size: "265/70 R17",
    price: 159.99,
    rating: 4.6,
    reviews: 412,
    category: "Truck/SUV",
    badge: "Value Pick",
  },
  {
    id: 5,
    name: "EcoContact",
    brand: "TirePro",
    size: "195/65 R15",
    price: 99.99,
    rating: 4.5,
    reviews: 523,
    category: "Economy",
    badge: null,
  },
  {
    id: 6,
    name: "Track Day Ultra",
    brand: "TirePro",
    size: "285/35 R20",
    price: 249.99,
    rating: 4.9,
    reviews: 87,
    category: "Performance",
    badge: "Premium",
  },
];

function TireIcon() {
  return (
    <svg className="w-24 h-24 text-neutral-700" viewBox="0 0 100 100" fill="currentColor">
      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="4" />
      <circle cx="50" cy="50" r="12" fill="currentColor" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <line
          key={angle}
          x1={50 + 15 * Math.cos((angle * Math.PI) / 180)}
          y1={50 + 15 * Math.sin((angle * Math.PI) / 180)}
          x2={50 + 28 * Math.cos((angle * Math.PI) / 180)}
          y2={50 + 28 * Math.sin((angle * Math.PI) / 180)}
          stroke="currentColor"
          strokeWidth="3"
        />
      ))}
    </svg>
  );
}

export default function Products() {
  return (
    <section id="products" className="py-20 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Featured Products</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Browse our selection of premium tires for every driving condition
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-neutral-800 rounded-xl border border-neutral-700 overflow-hidden hover:border-orange-500/50 transition-all group"
            >
              <div className="relative bg-neutral-700/50 p-8 flex items-center justify-center">
                <TireIcon />
                {product.badge && (
                  <span className="absolute top-4 right-4 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-orange-500 text-sm font-medium">{product.category}</span>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-neutral-400 text-sm">{product.rating}</span>
                    <span className="text-neutral-500 text-sm">({product.reviews})</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{product.name}</h3>
                <p className="text-neutral-500 text-sm mb-4">{product.size}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-white">${product.price}</span>
                    <span className="text-neutral-500 text-sm">/tire</span>
                  </div>
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <button className="bg-neutral-800 hover:bg-neutral-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors border border-neutral-700">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
