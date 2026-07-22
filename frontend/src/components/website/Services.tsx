export default function Services() {
  const services = [
    "Personal Loans",
    "Business Loans",
    "Credit Cards",
    "Insurance",
  ];

  return (
    <section id="services" className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center mb-14">
          Our Services
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service) => (
            <div
              key={service}
              className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold text-blue-700">
                {service}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}