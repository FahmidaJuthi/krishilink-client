export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6">
        <div>
          <h2 className="text-xl font-bold text-white">KrishiLink</h2>
          <p className="text-sm mt-2 text-gray-400">
            A social agro network connecting farmers, traders and consumers in one
            digital platform.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-2">Quick Links</h3>
          <ul className="space-y-1 text-sm text-gray-400">
            <li>Home</li>
            <li>All Crops</li>
            <li>Login</li>
            <li>Register</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-2">Contact</h3>
          <p className="text-sm text-gray-400">Email: support@krishilink.com</p>
          <p className="text-sm text-gray-400">Bangladesh</p>
        </div>
      </div>

      <div className="border-t border-gray-800 text-center py-4 text-xs text-gray-500">
        © {new Date().getFullYear()} KrishiLink — All rights reserved.
      </div>
    </footer>
  );
}
