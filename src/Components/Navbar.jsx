import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { assets } from "../assets/assets";
import { AlignJustifyIcon, SearchIcon, X } from "lucide-react";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";

const Navbar = () => {
  const [isopen, setIsopen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { user } = useUser();
  const { openSignIn } = useClerk();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10 && window.innerWidth <= 720) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div
      className={`top-0 left-0 fixed z-50 w-full flex justify-around items-center transition-all duration-300
        ${
          scrolled
            ? "bg-black/60 backdrop-blur-md shadow-lg py-4"
            : "bg-transparent py-6"
        }
      `}
      // add a conditional class to add shadow and background on scroll
    >
      {/* Logo */}
      <Link to="/">
        <img
          src={assets.logo}
          alt="Logo"
          className="w-44 bg-transparent cursor-pointer"
        />
      </Link>

      {/* Nav Links */}
      <div
        className={`max-md:absolute max-md:top-0 max-md:left-0 z-50 flex flex-col md:flex-row items-center md:justify-center gap-8
        min-md:px-8 py-3 max-md:py-24 max-md:h-screen min-md:rounded-full
        backdrop-blur bg-black/70 md:bg-white/10 overflow-hidden
        transition-[width] duration-300 md:border border-gray-300/20
        cursor-pointer
        ${isopen ? "max-sm:w-full" : "max-sm:w-0"}`}
      >
        <X
          onClick={() => setIsopen(false)}
          className="sm:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer"
        />

        <Link
          onClick={() => {
            scrollTo(0, 0);
            setIsopen(false);
          }}
          to="/"
        >
          Home
        </Link>
        <Link
          onClick={() => {
            scrollTo(0, 0);
            setIsopen(false);
          }}
          to="/Movies"
        >
          Movies
        </Link>
        <Link
          onClick={() => {
            scrollTo(0, 0);
            setIsopen(false);
          }}
          to="/Theaters"
        >
          Theaters
        </Link>
        <Link
          onClick={() => {
            scrollTo(0, 0);
            setIsopen(false);
          }}
          to="/Favorite"
        >
          Favourite
        </Link>
      </div>

      {/* Right Side */}
      <div className="flex gap-8 max-md:gap-3 text-center">
        <SearchIcon className="m-auto max-md:hidden cursor-pointer" />

        {!user ? (
          <button
            onClick={openSignIn}
            className="bg-[#f74566] px-8 py-2 rounded-full"
          >
            Login
          </button>
        ) : (
          <UserButton />
        )}

        <AlignJustifyIcon
          onClick={() => setIsopen(true)}
          className="md:hidden m-auto cursor-pointer"
        />
      </div>
    </div>
  );
};

export default Navbar;
