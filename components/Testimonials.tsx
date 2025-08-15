const testimonials = [
  {
    name: "Amit Sharma",
    role: "Startup Founder",
    quote:
      "Rcrypt has transformed the way we manage sensitive data. The security and ease of use are unmatched!",
  },
  {
    name: "Priya Patel",
    role: "Product Manager",
    quote:
      "The cloud backup and privacy features give us peace of mind. Highly recommended for any business.",
  },
  {
    name: "Rahul Verma",
    role: "IT Consultant",
    quote:
      "Team collaboration tools are fantastic. Sharing and permissions are simple and secure.",
  },
];

const Testimonials = () => (
  <section className="py-12 px-4 md:px-12 bg-[#F8F9FA]">
    <h2 className="text-2xl md:text-4xl font-semibold text-center mb-8 text-black">
      What Our Customers Say
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
      {testimonials.map((t, idx) => (
        <div
          key={idx}
          className="bg-white rounded-lg shadow p-6 flex flex-col items-center"
        >
          <p className="italic text-gray-700 mb-4 text-center">"{t.quote}"</p>
          <div className="mt-auto text-center">
            <span className="font-bold text-black">{t.name}</span>
            <br />
            <span className="text-sm text-gray-500">{t.role}</span>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;
