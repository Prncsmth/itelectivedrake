export  function Footer() {
  return (
    <footer className="bg-[#0a0f2c] py-10 px-6 text-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-sm">

        {/* INFO */}
        <div>
          <h3 className="font-bold mb-2">Smith Degamo</h3>
          <p className="text-gray-300">
            📍 Cordova, Cebu, Philippines
          </p>
        </div>

        {/* PAGES */}
        <div>
          <h3 className="font-bold mb-2">Pages</h3>
          <ul className="space-y-1 text-gray-300">
            <li>Home</li>
            <li>About</li>
            <li>Projects</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-bold mb-2">Contact</h3>
          <p className="text-gray-300">📞 +63 954 277 1125</p>
          <p className="text-gray-300">✉️ smithdegamo@gmail.com</p>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="font-bold mb-2">Social</h3>
          <div className="flex gap-3">
            <span className="bg-white/20 p-2 rounded">FB</span>
            <span className="bg-white/20 p-2 rounded">IG</span>
            <span className="bg-white/20 p-2 rounded">IN</span>
          </div>
        </div>
      </div>

      <p className="text-center text-gray-400 mt-8 text-xs">
        © 2026 SmithDegamo. All rights reserved.
      </p>
    </footer>
  );
}