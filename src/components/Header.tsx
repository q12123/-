export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-neutral-900/95 backdrop-blur-sm border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
                <circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="2"/>
                <circle cx="12" cy="12" r="2" fill="currentColor"/>
              </svg>
            </div>
            <span className="text-xl font-bold text-white">Tire<span className="text-orange-500">Pro</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#finder" className="text-neutral-300 hover:text-orange-500 transition-colors">Find Tires</a>
            <a href="#products" className="text-neutral-300 hover:text-orange-500 transition-colors">Products</a>
            <a href="#features" className="text-neutral-300 hover:text-orange-500 transition-colors">Why Us</a>
            <a href="#testimonials" className="text-neutral-300 hover:text-orange-500 transition-colors">Reviews</a>
          </nav>
          <a href="#finder" className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg font-medium transition-colors">
            Shop Now
          </a>
        </div>
      </div>
    </header>
  );
}
