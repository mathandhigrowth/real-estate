import { FooterComponent } from '@/components/footer-taped-design';
import Footer from '@/components/shared/Footer';
import Navbar from '@/components/shared/Navbar';
import React from 'react';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className='flex flex-col min-h-screen relative'>
      <header className='sticky top-5 md:top-0 z-50'>
        <Navbar />
      </header>

      <main className='flex-1 bg-main-background relative'>
        <Outlet />
      </main>

      <div
        className="fixed bottom-0 left-0 w-full h-10
             backdrop-blur-xs
             bg-gradient-to-t from-white/15 via-white/5 to-transparent
             z-40 pointer-events-none"
      />

      <footer>
        <FooterComponent />
      </footer>
    </div>
  );
};

export default MainLayout;
