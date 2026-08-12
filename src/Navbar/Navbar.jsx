import React, { useEffect, useState } from "react";
import adasa from "../assets/img/adasa.png";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";


export default function Navbar() {
  const [open, setOpen] = useState(false);
  function responsive() {
    setOpen(!open);
  }
  function removeResponsiveLinkes() {
    setOpen(false);
  }
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 50) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    }
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div>
      <nav
        className={`fixed top-0 left-0 w-full z-50    ${scroll ? " bg-neutral-950 border-b border-neutral-800 " : " bg-neutral-900"}`}
      >
        <div className="container mx-auto max-w-7xl  text-white p-3 items-center flex justify-between">
          <Link to={"/"}>
            <div className="flex gap-3">
              <img className="w-12" src={adasa} alt="adasa" />
              <div>
                <p className="text-xl font-bold"> عدسة</p>
                <p className="text-sm text-orange-400">
                  عالم التصوير الفوتوغرافي
                </p>
              </div>
            </div>
          </Link>
          <div className="links hidden lg:block">
            <ul className="flex gap-1 text-gray-500 border rounded-full px-[6px] py-[11px] ">
              <li>
                <NavLink className="py-2 px-6" to={"/"}>
                  الرئيسية
                </NavLink>
              </li>
              <li>
                <NavLink className="py-2 px-6" to={"/blog"}>
                  المدونة
                </NavLink>
              </li>
              <li>
                <NavLink className="py-2 px-6" to={"/about"}>
                  من نحن
                </NavLink>
              </li>
            </ul>
          </div>
          <div className="flex gap-2 items-center search hidden lg:flex">
            <div className="text-gray-500">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
            <NavLink to={"/blog"}>
              <div>
                <button className="bg-orange-500  py-3 px-7 rounded-full font-semibold">
                  ابدأ القراءة
                </button>
              </div>
            </NavLink>
          </div>
          <div className="bars lg:hidden hover:border hover:rounded-lg p-2 text-gray-500 text-xl">
            <i
              onClick={responsive}
              className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"}
            ></i>
          </div>
        </div>
        {open ? (
          <div className="lg:hidden responsive-links m-2 text-gray-400 bg-neutral-800 border border-gray-800 rounded-xl p-4">
            <ul className="responsive">
              <li onClick={removeResponsiveLinkes}>
                <NavLink className="responsive-li p-3 w-full block" to={"/"}>
                  الرئيسية
                </NavLink>
              </li>
              <li onClick={removeResponsiveLinkes}>
                <NavLink
                  className="responsive-li my-1 p-3 w-full block"
                  to={"/blog"}
                >
                  المدونه
                </NavLink>
              </li>
              <li onClick={removeResponsiveLinkes}>
                <NavLink
                  className="responsive-li p-3 w-full block"
                  to={"/about"}
                >
                  من نحن
                </NavLink>
              </li>
            </ul>
            <NavLink
              to="/blog"
              onClick={removeResponsiveLinkes}
              className="bg-orange-500 mt-1 text-white py-4 w-full rounded-full font-semibold block text-center"
            >
              ابدأ القراءة
            </NavLink>
          </div>
        ) : (
          ""
        )}
      </nav>
    </div>
  );
}
