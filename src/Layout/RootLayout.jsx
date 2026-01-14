import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Shared/Header';
import Footer from '../Shared/Footer';

const RootLayout = () => {
  return (
    <div
      className="
        mx-auto
        px-0
        sm:px-6
        md:px-8
        lg:px-10
        xl:px-12
        2xl:px-16
        3xl:px-20
        4xl:px-24
        5xl:px-32

        max-w-full
        sm:max-w-screen-sm
        md:max-w-3xl
        lg:max-w-5xl
        xl:max-w-7xl
        2xl:max-w-screen-2xl
        3xl:max-w-[1920px]
        4xl:max-w-[2560px]
        5xl:max-w-[3200px]
      "
    >
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default RootLayout;
