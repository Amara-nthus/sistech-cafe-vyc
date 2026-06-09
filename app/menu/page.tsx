"use client";

import Image from 'next/image'
import { useState } from 'react'
import Link from 'next/link'


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className=" relative min-h-screen flex flex-col bg-white text-slate-950">

        <nav className="w-full sticky top-0 z-50 bg-white border-b border-slate-200 px-6 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center relative">
              
              {/* LOGO */}
              <div className="flex items-center gap-2">
                <Link href="/">
                <span className="text-xl tracking-wide font-bold text-[#FE75B0]">
                  SISTECH CAFE
                </span>
                </Link>
              </div>

                      <button 
                onClick={() => setIsOpen(!isOpen)} 
                className="block md:hidden text-slate-600 hover:text-[#FE75B0] focus:outline-none"
              >
                {isOpen ? (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>

                  <div className="hidden md:flex items-center gap-6">
              <Link href="/menu" className="font-semibold text-slate-600 hover:text-[#FE75B0] transition">Menu</Link>
              <Link href="/about" className="font-semibold text-slate-600 hover:text-[#FE75B0] transition">About</Link>
              <Link href="/promo" className="font-semibold text-slate-600 hover:text-[#FE75B0] transition">Promo</Link>
              <Link href="/login" className="bg-[#FE75B0] text-white text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90 transition shadow-lg shadow-[#FE75B0]/20">
                Login
              </Link>
            </div>

        </div>

            {isOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-slate-100 flex flex-col gap-4 bg-white">
            <Link href="/menu" className="font-semibold text-slate-600 hover:text-[#FE75B0] py-1 transition">Menu</Link>
            <Link href="/about" className="font-semibold text-slate-600 hover:text-[#FE75B0] py-1 transition">About</Link>
            <Link href="/promo" className="font-semibold text-slate-600 hover:text-[#FE75B0] py-1 transition">Promo</Link>
            <Link href="/login" className="bg-[#FE75B0] text-white text-sm font-medium px-4 py-2 rounded-lg text-center hover:opacity-90 transition">
              Login
            </Link>
          </div>
        )}
      </nav>
      
    {/* HERO SECTION */}
    <main className="flex-1 flex items-center justify-center bg-white">
    <h1 className="mt-6 text-4xl md:text-6xl font-bold text-[#FE75B0] tracking-tight">
        OUR MENU
    </h1>
    </main>

    <section className="py-16 px-6 max-w-7xl mx-auto w-full">
          <h2 className="text-2xl font-bold text-center text-slate-600 mb-8">
            Coffee
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Kartu 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="w-full h-40 overflow-hidden rounded-xl mb-4 bg-slate-50">
                <Image 
                  src="/asset/pink-coffee.jpg" 
                  alt="Signature Pink Latte" 
                  width={400}
                  height={160}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-[#FE75B0] flex items-center justify-center">Signature Pink Latte</h3>
              <p className="text-xs text-slate-500 mt-1 flex items-center justify-center">Espresso dengan susu premium dan sirup sakura.</p>
            </div>
    
            {/* Kartu 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="w-full h-40 overflow-hidden rounded-xl mb-4 bg-slate-50">
                <Image 
                  src="/asset/spring-sakura.jpg" 
                  alt="Spring Sakura Latte" 
                  width={300}
                  height={130}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-[#FE75B0] flex items-center justify-center">Spring Sakura Latte</h3>
              <p className="text-xs text-slate-500 mt-1 flex items-center justify-center">Latte dengan ekstrak sakura.</p>
            </div>
    
            {/* Kartu 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="w-full h-40 overflow-hidden rounded-xl mb-4 bg-slate-50">
                <Image 
                  src="/asset/latte-coffee.jpg" 
                  alt="Latte Coffee" 
                  width={400}
                  height={160}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-[#FE75B0] flex items-center justify-center">Latte Coffee</h3>
              <p className="text-xs text-slate-500 mt-1 flex items-center justify-center">Our signature latte before starting your day.</p>
            </div>
          </div>
        </section>

        <section className="py-16 px-6 max-w-7xl mx-auto w-full">
          <h2 className="text-2xl font-bold text-center text-slate-600 mb-8">
            Non-Coffee
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Kartu 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="w-full h-40 overflow-hidden rounded-xl mb-4 bg-slate-50">
                <Image 
                  src="/asset/pink-choco.jpg" 
                  alt="Pink Hot Choco" 
                  width={400}
                  height={160}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-[#FE75B0] flex items-center justify-center">Pink Hot Choco</h3>
              <p className="text-xs text-slate-500 mt-1 flex items-center justify-center">Freshly brewed hot choco.</p>
            </div>
    
            {/* Kartu 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="w-full h-40 overflow-hidden rounded-xl mb-4 bg-slate-50">
                <Image 
                  src="/asset/matcha-berry.jpg" 
                  alt="Matcha Berry" 
                  width={400}
                  height={160}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-[#FE75B0] flex items-center justify-center">Matcha Berry</h3>
              <p className="text-xs text-slate-500 mt-1 flex items-center justify-center">Matcha with strawberry milk.</p>
            </div>
    
            {/* Kartu 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="w-full h-40 overflow-hidden rounded-xl mb-4 bg-slate-50">
                <Image 
                  src="/asset/milk-tea.jpg" 
                  alt="Milk Tea" 
                  width={400}
                  height={160}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-[#FE75B0] flex items-center justify-center">Milk Tea</h3>
              <p className="text-xs text-slate-500 mt-1 flex items-center justify-center">Sweet and bitter milk tea.</p>
            </div>
          </div>
        </section>

        <section className="py-16 px-6 max-w-7xl mx-auto w-full">
          <h2 className="text-2xl font-bold text-center text-slate-600 mb-8">
            Pastry
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Kartu 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="w-full h-40 overflow-hidden rounded-xl mb-4 bg-slate-50">
                <Image 
                  src="/asset/macarons.jpg" 
                  alt="Macarons" 
                  width={400}
                  height={160}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div> 
              <h3 className="font-bold text-[#FE75B0] flex items-center justify-center">Macarons</h3>
              <p className="text-xs text-slate-500 mt-1 flex items-center justify-center">Sweet treats for sweet tooth.</p>
            </div>
    
            {/* Kartu 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="w-full h-40 overflow-hidden rounded-xl mb-4 bg-slate-50">
                <Image 
                  src="/asset/pink-crepes.jpg" 
                  alt="Mille Crepes Signature" 
                  width={400}
                  height={160}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-[#FE75B0] flex items-center justify-center">Mille Crepes Signature</h3>
              <p className="text-xs text-slate-500 mt-1 flex items-center justify-center">25 lapisan krim lembut yang lumer di mulut.</p>
            </div>
    
            {/* Kartu 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="w-full h-40 overflow-hidden rounded-xl mb-4 bg-slate-50">
                <Image 
                  src="/asset/almond-croissant.jpg" 
                  alt="Almond Croissant" 
                  width={400}
                  height={160}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-[#FE75B0] flex items-center justify-center">Almond Croissant</h3>
              <p className="text-xs text-slate-500 mt-1 flex items-center justify-center">Croissant renyah dengan taburan almond melimpah.</p>
            </div>
          </div>
        </section>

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