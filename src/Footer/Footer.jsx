import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  function top(){
    window.scrollTo({
      top:0,
      behavior:"smooth"
    })
  }
  return (
    <div>
      <div className="bg-neutral-950 relative overflow-hidden text-neutral-700  flex flex-col flex-wrap">
        <div className=" border-y border-neutral-800">
          <div className="container mx-auto max-w-7xl grid   grid-cols-1 py-8 md:py-10 lg:py-15 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col lg:gap-8 md:gap-6 gap-5 mr-10">
              <Link to={"/"} onClick={top}>
                <div className="flex lg:gap-5 md:gap-3 gap-2 text-white text-3xl font-extrabold items-center">
                  <div className="border rounded-xl  border-orange-500 py-1 px-3 bg-orange-500 ">
                    ع
                  </div>
                  <div>عدسة</div>
                </div>
              </Link>
              <div>
                مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار
                المحترفين ونصائح عملية لتطوير مهاراتكم.
              </div>
              <div className="flex items-center gap-2 text-2xl">
                <a
                  href="https://x.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="p-1 hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:scale-105 transition duration-400 border text-nutral-800 rounded-xl bg-neutral-900">
                    <i className="fa-brands fa-x-twitter"></i>
                  </div>
                </a>
                <a
                  href="https://github.com/shahd1246"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="p-1 hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:scale-105 transition duration-400  border text-nutral-800 rounded-xl bg-neutral-900">
                    <i className="fa-brands fa-github"></i>
                  </div>
                </a>
                <a
                  href="https://www.linkedin.com/in/shahd-yasser-ab5b88385"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="p-1 hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:scale-105 transition duration-400  border text-nutral-800 rounded-xl bg-neutral-900">
                    <i className="fa-brands fa-square-linkedin"></i>
                  </div>
                </a>
                <a
                  href=" https://www.youtube.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className=" p-1  hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:scale-105 transition duration-400  border text-nutral-800 rounded-xl bg-neutral-900">
                    <i className="fa-brands fa-youtube"></i>
                  </div>
                </a>
              </div>
            </div>
            <div className="flex flex-col lg:gap-8 md:gap-6 gap-5 md:mt-5 lg:mt-0 mt-3 mr-10 ">
              <div className="flex gap-2 items-center">
                <div className="w-8 h-px bg-linear-to-r from-yellow-500 to-orange-500"></div>
                <div className="text-xl font-bold text-white ">استكشف</div>
              </div>
              <div className=" flex w-full z-10 flex-col gap-2 text-md ">
                <Link to={"/"} onClick={top}>
                  <div
                    className="group w-full flex  items-center gap-1 hover:text-orange-400 cursor-pointer translate-x-4 hover:translate-x-0  transition-all
               duration-300"
                  >
                    <i
                      className="fa-solid fa-chevron-left text-orange-400
               opacity-0
               group-hover:opacity-100
               "
                    ></i>
                    <span>الرئيسية</span>
                  </div>
                </Link>
                <Link to={"/blog"} onClick={top}>
                  <div
                    className="group flex items-center gap-1 hover:text-orange-400 cursor-pointer translate-x-4 hover:translate-x-0  transition-all
               duration-300"
                  >
                    <i
                      className="fa-solid fa-chevron-left text-orange-400
               opacity-0
               group-hover:opacity-100
               "
                    ></i>
                    المدونة
                  </div>
                </Link>
                <Link to={"/about"} onClick={top}>
                  <div
                    className="group flex items-center  gap-1 hover:text-orange-400 cursor-pointer translate-x-4 hover:translate-x-0  transition-all
               duration-300"
                  >
                    <div>
                      <i
                        className="fa-solid fa-chevron-left 
               opacity-0
               group-hover:opacity-100
               "
                      ></i>
                    </div>
                    <div> من نحن</div>
                  </div>
                </Link>
              </div>
            </div>
            <div className="flex flex-col lg:gap-8 md:gap-6 gap-5 md:mt-5 lg:mt-0 mt-3 mr-10  ">
              <div className="flex gap-2 items-center">
                <div className="w-8 h-px bg-linear-to-r from-yellow-500 to-orange-500"></div>
                <div className="text-xl font-bold text-white ">التصنيفات</div>
              </div>
              <div className="z-10 flex w-full flex-col gap-2 text-md ">
                <div
                  className="group w-full flex  items-center gap-1 hover:text-orange-400 cursor-pointer translate-x-4 hover:translate-x-0  transition-all
               duration-300"
                >
                  <i
                    className="fa-solid fa-chevron-left text-orange-400
               opacity-0
               group-hover:opacity-100
               "
                  ></i>
                  اضاءة
                </div>
                <div
                  className="group flex items-center gap-1 hover:text-orange-400 cursor-pointer translate-x-4 hover:translate-x-0  transition-all
               duration-300"
                >
                  <i
                    className="fa-solid fa-chevron-left text-orange-400
               opacity-0
               group-hover:opacity-100
               "
                  ></i>
                  بورتريه
                </div>
                <div
                  className="group flex items-center  gap-1 hover:text-orange-400 cursor-pointer translate-x-4 hover:translate-x-0  transition-all
               duration-300"
                >
                  <div>
                    <i
                      className="fa-solid fa-chevron-left 
               opacity-0
               group-hover:opacity-100
               "
                    ></i>
                  </div>
                  مناظر طبيعيه
                </div>
                <div
                  className="group flex items-center  gap-1 hover:text-orange-400 cursor-pointer translate-x-4 hover:translate-x-0  transition-all
               duration-300"
                >
                  <div>
                    <i
                      className="fa-solid fa-chevron-left 
               opacity-0
               group-hover:opacity-100
               "
                    ></i>
                  </div>
                  تقنيات
                </div>
              </div>
            </div>
            <div className="flex flex-col lg:gap-8 md:gap-6 gap-5 md:mt-5 lg:mt-0 mt-3 mr-5 px-3 ">
              <div className="flex gap-2 items-center">
                <div className="w-8 h-px bg-linear-to-r from-yellow-500 to-orange-500"></div>
                <div className="text-xl font-bold text-white ">
                  ابقى على اطلاع
                </div>
              </div>
              <div className="text-neutral-800">
                اشترك للحصول على أحدث المقالات والتحديثات.
              </div>
              <form>
                <input
                  className="border focus:ring-1 focus:ring-orange-500 focus:outline-none rounded-xl border-neutral-800 p-3 bg-neutral-900 w-full text-neutral-600"
                  type="email"
                  name="email"
                  placeholder="ادخل بريدك الإلكتروني"
                  autoComplete="off"
                  required
                />
                <input
                  type="submit"
                  value="اشترك"
                  className="text-white w-full bg-orange-500 py-3 text-center rounded-full my-2 font-bold"
                />
              </form>
            </div>
          </div>
        </div>
        <div className=" container mx-auto max-w-7xl py-5 flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-3 text-neutral-700">
          <div>
            © 2026 عدسة. صنع بكل
            <i className="fa-solid fa-heart text-red-600"></i> جميع الحقوق
            محفوظة .
          </div>
          <div className="flex flex-wrap gap-5">
            <div className="hover:text-orange-400">
              <Link to={"/"}>سياسة الخصوصية</Link>
            </div>
            <div className="hover:text-orange-400">
              <Link to={"/"}>شروط الخدمة</Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl bg-orange-500/5 "></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl bg-orange-500/5 "></div>
      </div>
    </div>
  );
}
