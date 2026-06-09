import Link from 'next/link'


export default function Navbar() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-950">
      <nav className="w-full sticky top-0 z-50 bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* LOGO */}
          <div className="flex items-center gap-2">
            <Link href="/">
            <span className="text-xl tracking-wide font-bold text-[#FE75B0]">
              SISTECH CAFE
            </span>
            </Link>
          </div>

          {/* MENU */}
          <div className="flex items-center gap-6">
            <Link 
              href="/menu" 
              className="font-semibold text-slate-600 hover:text-[#FE75B0] transition"
            >
              Menu
            </Link>

            <Link 
              href="/about" 
              className="font-semibold text-slate-600 hover:text-[#FE75B0] transition"
            >
              About
            </Link>
            
            <Link 
              href="/promo" 
              className="font-semibold text-slate-600 hover:text-[#FE75B0] transition"
            >
              Promo
            </Link>

            {/* Login Button */}
            <Link 
              href="/login" 
                className="bg-[#FE75B0] text-white text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90 transition shadow-lg shadow-[#FE75B0]/20"
            >
              Login
            </Link>

          </div>

        </div>
      </nav>
      
    {/* HERO SECTION */}
    <main className="flex-1 flex items-center justify-center bg-white">
    <h1 className="text-4xl md:text-6xl font-bold text-[#FE75B0] tracking-tight">
        Login Page
    </h1>
    </main>

        {/* FOOTER */}
        <footer className="w-full bg-[#FE75B0] py-10 px-6">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
            
            <div className="flex items-center gap-6 mb-6 text-white">
      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
      </a>
      
      <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
      </a>
      
      <a href="https://wa.me/6285776162948" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
      </a>
    </div>

          <p className="text-sm text-white tracking-wide">
            Made with Love, by Devycha.
          </p>

          </div>
        </footer>


      
    </div>
  )
}