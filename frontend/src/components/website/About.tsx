type AboutProps = {
  title?: string;
  description?: string;
};

export default function About({
  title = "About RenewCred",
  description = "RenewCred is committed to making financial services more accessible through secure, transparent, and customer-focused solutions. We help individuals and businesses make informed financial decisions with confidence.",
}: AboutProps) {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <p className="text-blue-600 font-semibold uppercase tracking-wide">
              About Us
            </p>

            <h2 className="mt-3 text-4xl font-bold text-gray-900">
              {title}
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              {description}
            </p>

            <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Learn More
            </button>
          </div>

          {/* Right */}
          <div className="bg-gray-100 rounded-2xl p-10 shadow-sm border border-gray-200">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Our Mission
            </h3>

            <p className="text-gray-600 leading-8">
              To simplify financial services by providing secure, reliable, and
              technology-driven solutions that empower customers to achieve
              their financial goals.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6">

              <div>
                <h4 className="text-3xl font-bold text-blue-600">10K+</h4>
                <p className="text-gray-600 mt-2">
                  Customers Served
                </p>
              </div>

              <div>
                <h4 className="text-3xl font-bold text-blue-600">99%</h4>
                <p className="text-gray-600 mt-2">
                  Customer Satisfaction
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}