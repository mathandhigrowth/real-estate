import { ChevronsRight, UserRound } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'
import { Link as ScrollLink } from 'react-scroll';
import SmoothScrollLink from '../others/SmoothScrollLink';

const Navbar = () => {
  return (
    <nav className="md:max-w-5xl w-[90%]  z-[999] mx-auto h-[72px] mt-5 rounded-[32px] bg-white shadow-[0_12px_30px_rgba(0,0,0,0.12)] ring-1 ring-black/5 px-5 md:px-6 flex items-center justify-between">

      <SmoothScrollLink to="home-hero" className="flex items-center gap-3 cursor-pointer">
        <div className="h-10 w-10 rounded-2xl bg-btn-orange flex items-center justify-center shadow-[0_8px_20px_rgba(255,0,0,0.35)] ring-1 ring-white/40">
          <ChevronsRight className="h-5 w-5 text-white -rotate-12" />
        </div>
        <span className="md:text-[28px] leading-none font-semibold tracking-tight text-primary-blue/80">
          RealEstate
        </span>
      </SmoothScrollLink>

      <ul className="hidden lg:flex items-center gap-10">
        <li className="text-[16px] font-medium text-primary-blue/70">
          <SmoothScrollLink to="home-hero">
            Home
          </SmoothScrollLink>
        </li>
        <li className="text-[16px] font-medium text-primary-blue/70">
          <SmoothScrollLink to="properties">
            Properties
          </SmoothScrollLink>
        </li>
        <li className="text-[16px] font-medium text-primary-blue/70">
          <SmoothScrollLink to="find-agent">
            Find an Agent          </SmoothScrollLink>
        </li>
        <li className="text-[16px] font-medium text-primary-blue/70">
          <SmoothScrollLink to="about-section">
            About
          </SmoothScrollLink>
        </li>

        <li className="text-[16px] font-medium text-primary-blue/70">
          <SmoothScrollLink to="land-finder">
            Land Finder          </SmoothScrollLink>
        </li>
      </ul>


      <div className="flex">
        <div className="relative h-9 md:h-11 rounded-[12px] md:rounded-[14px] bg-white px-3 md:px-5 inline-flex items-center gap-1.5 md:gap-2 text-[14px] md:text-[16px] font-medium text-primary-blue/80 ring-1 ring-black/5 shadow-[0_8px_18px_rgba(0,0,0,0.08)] overflow-hidden">
          <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/90 to-transparent -translate-x-full" />

          <Link to="/contact">Contact Us?</Link>
          <UserRound className="h-4 w-4 md:h-5 md:w-5 text-primary-blue/70" />
        </div>
      </div>
    </nav>
  )
}

export default Navbar
