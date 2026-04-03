const testimonials = [
  {
    id: 1,
    name: "David Chen",
    role: "Tesla Model 3 Owner",
    content: "Found the perfect all-season tires for my Model 3. The installation was quick and the price was unbeatable. Highly recommend!",
    rating: 5,
    avatar: "DC",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Honda CR-V Owner",
    content: "The tire finder tool made it so easy to find the right size. Customer service helped me choose between two options and I am very happy with my choice.",
    rating: 5,
    avatar: "SJ",
  },
  {
    id: 3,
    name: "Mike Torres",
    role: "Ford F-150 Owner",
    content: "Best prices I could find on truck tires. The warranty and free rotation for life sealed the deal. Will definitely buy here again.",
    rating: 5,
    avatar: "MT",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">What Our Customers Say</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Join thousands of satisfied drivers who trust TirePro
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-neutral-800 rounded-xl p-6 border border-neutral-700"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-neutral-300 mb-6">{testimonial.content}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="text-white font-medium">{testimonial.name}</div>
                  <div className="text-neutral-500 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
