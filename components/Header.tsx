
export default function Header() {
    return (
      <header className="flex items-center justify-between px-8 py-6">
  
        {/* Museum Logo */}
        <div className="text-xl font-bold tracking-wider">
          HUMANITY<span className="text-cyan-400">.</span>
        </div>
  
        {/* Navigation Links */}
        <nav className="flex items-center gap-4 text-sm text-gray-300 flex-wrap">
          <a href="/" className="text-cyan-400">
            Accueil
          </a>
  
          <a href="/salles" className="hover:text-cyan-400">
            Salles
          </a>
  
          <a href="/frise" className="hover:text-cyan-400">
            Frise
          </a>
  
          <a href="/visite/1" className="hover:text-cyan-400">
            Visite
          </a>
        </nav>
  
        {/* Explore Button */}
        <a
          href="/salles"
          className="rounded-full border border-cyan-400 px-5 py-2 text-sm text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
        >
          Explorer
        </a>
  
      </header>
    );
  }
  