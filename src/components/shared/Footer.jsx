import { BadgeX, Gamepad2, Instagram, Send } from 'lucide-react'
import React from 'react'

const Footer = () => {
  return (
    <div className="bg-bg-green">
      <footer className="w-full px-6 sm:px-8 max-w-7xl mx-auto py-10 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 items-start gap-8">

          {/* Logo */}
          <div className="md:col-span-3 flex items-start justify-center md:justify-start">
            <img
              src="https://placehold.co/160x48/png?text=REAL ESTATE"
              alt="logo"
              className="h-12 w-auto"
            />
          </div>

          {/* Links */}
          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 text-center sm:text-left">
            <ul className="space-y-4">
              <li className="text-white/90 text-[18px] leading-none">About Us</li>
              <li className="text-white/80 text-[18px] leading-none">FAQ</li>
              <li className="text-white/80 text-[18px] leading-none">Games</li>
              <li className="text-white/80 text-[18px] leading-none">Whitepaper</li>
            </ul>
            <ul className="space-y-4">
              <li className="text-white/90 text-[18px] leading-none">Privacy Policy</li>
              <li className="text-white/80 text-[18px] leading-none">Terms &amp; Conditions</li>
              <li className="text-white/80 text-[18px] leading-none">Contact Us</li>
            </ul>
          </div>

          {/* Social Icons */}
          <div className="md:col-span-3 flex flex-col items-center sm:items-start md:items-end">
            <div className="text-white/90 text-[18px] mb-3">Join With Us Now :</div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/5 ring-1 ring-white/10">
                <BadgeX className="h-5 w-5 text-white/90" />
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/5 ring-1 ring-white/10">
                <Instagram className="h-5 w-5 text-white/90" />
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/5 ring-1 ring-white/10">
                <Send className="h-5 w-5 text-white/90" />
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/5 ring-1 ring-white/10">
                <Gamepad2 className="h-5 w-5 text-white/90" />
              </span>
            </div>
          </div>

        </div>
      </footer>
    </div>
  )
}

export default Footer
