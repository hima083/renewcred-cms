export default function Features() {
  const features = [
    {
      title: "Secure",
      description:
        "We use industry-standard security practices to keep your personal and financial information safe.",
    },
    {
      title: "Fast Approvals",
      description:
        "Our streamlined process ensures quicker approvals and a smooth digital experience.",
    },
    {
      title: "Trusted",
      description:
        "RenewCred is committed to providing transparent, reliable, and customer-focused financial solutions.",
    },
  ];

  return (
    <section id="about" className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-blue-600 font-semibold uppercase tracking-wide">
            Why Choose RenewCred
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Financial Services You Can Trust
          </h2>

          <p className="mt-5 text-lg text-gray-600 leading-8">
            We combine technology, transparency, and customer-first service to
            provide secure and reliable financial solutions for individuals and
            businesses.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-2xl font-semibold text-blue-700 mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}