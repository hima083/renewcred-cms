type HeroProps = {
  title: string;
  subtitle: string;
  description?: string;
  buttonText: string;
  image?: string;
};

export default function Hero({
  title,
  subtitle,
  description,
  buttonText,
  image,
}: HeroProps) {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-white py-24">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <div>

          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            Trusted Financial Partner
          </span>

          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            {title}
          </h1>

          <p className="mt-6 text-xl text-gray-600">
            {subtitle}
          </p>

          {description && (
            <p className="mt-5 text-gray-500 leading-8">
              {description}
            </p>
          )}

          <button className="mt-10 px-8 py-4 bg-blue-600 hover:bg-blue-700 transition rounded-xl text-white font-semibold shadow-lg">
            {buttonText}
          </button>

        </div>

        {/* Right */}
        <div className="flex justify-center">

          {image ? (
            <img
              src={image}
              alt="Hero"
              className="rounded-3xl shadow-2xl w-full max-w-lg object-cover"
            />
          ) : (
            <div className="w-full max-w-lg h-[380px] bg-gray-100 rounded-3xl flex flex-col items-center justify-center shadow-xl">

              <div className="text-7xl mb-4">
                💳
              </div>

              <h3 className="text-2xl font-semibold text-gray-700">
                Financial Solutions
              </h3>

              <p className="text-gray-500 mt-2">
                Image can be managed from CMS
              </p>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}