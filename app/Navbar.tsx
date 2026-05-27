export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">

      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
          ShivaOS
        </h1>

        {/* MENU */}
        <div className="flex gap-10 text-lg font-semibold">

          <a
            href="#home"
            className="hover:text-cyan-400 transition-all duration-300 hover:drop-shadow-[0_0_8px_cyan]"
          >
            Home
          </a>

          <a
            href="#about"
            className="hover:text-cyan-400 transition-all duration-300 hover:drop-shadow-[0_0_8px_cyan]"
          >
            About
          </a>

          <a
            href="#projects"
            className="hover:text-cyan-400 transition-all duration-300 hover:drop-shadow-[0_0_8px_cyan]"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="hover:text-cyan-400 transition-all duration-300 hover:drop-shadow-[0_0_8px_cyan]"
          >
            Contact
          </a>

        </div>

      </div>

    </nav>
  );
}