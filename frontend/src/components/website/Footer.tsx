export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">

        <div className="grid gap-10 md:grid-cols-3">

          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              RenewCred
            </h2>

            <p className="mt-4 leading-7 text-gray-400">
              Empowering individuals and businesses with secure,
              transparent, and reliable financial solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <a href="/" className="hover:text-white transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-white transition">
                  About
                </a>
              </li>

              <li>
                <a href="#services" className="hover:text-white transition">
                  Services
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact
            </h3>

            <p>support@renewcred.com</p>
            <p className="mt-2">+91 98765 43210</p>
            <p className="mt-2">Hyderabad, Telangana, India</p>
          </div>

        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
          © 2026 RenewCred. All rights reserved.
        </div>

      </div>
    </footer>
  );
}