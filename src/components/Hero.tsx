export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-900 pt-16">
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-600 rounded-full blur-3xl" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-8">
          <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
          <span className="text-orange-400 text-sm font-medium">Premium Quality Tires</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Drive with <span className="text-orange-500">Confidence</span>
          <br />
          on Every Road
        </h1>
        <p className="text-xl text-neutral-400 max-w-2xl mx-auto mb-10">
          Discover premium tires for any vehicle. Expert recommendations, competitive pricing, and professional installation services.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#finder" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
            Find Your Tires
          </a>
          <a href="#products" className="bg-neutral-800 hover:bg-neutral-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors border border-neutral-700">
            View Products
          </a>
        </div>
        <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto mt-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-500">50K+</div>
            <div className="text-neutral-400 text-sm">Tires Sold</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-500">4.9</div>
            <div className="text-neutral-400 text-sm">Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-500">200+</div>
            <div className="text-neutral-400 text-sm">Brands</div>
          </div>
        </div>
      </div>
    </section>
  );
}
