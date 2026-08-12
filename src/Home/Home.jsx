import React, { useState } from "react";
import adasa from "../assets/img/adasa.png";
import { Link, Links } from "react-router-dom";
import data from "../Data/posts.json";

export default function Home() {
  const featuredPosts = data.posts.filter((item) => item.featured == true);
  let veiw = false;
  let gridVeiw = true;
  function top() {
    window.scrollTo({
      top: 400,
      behavior: "smooth",
    });
  }
  const latestPosts = data.posts.slice(3, 6);

  const categoryIcons = {
    إضاءة: "fa-solid fa-sun",
    بورتريه: "fa-solid fa-user",
    "مناظر طبيعية": "fa-solid fa-mountain-sun",
    تقنيات: "fa-solid fa-sliders",
    معدات: "fa-solid fa-sun",
  };
  

  return (
    <div>
      <section>
        <div className="relative overflow-hidden pt-35 md:pt-40 lg:pt-45 pb-13 md:pb-15 lg:pb-20  bg-neutral-950  ">
          <div className="flex flex-col  gap-8 justify-center items-center  container mx-auto max-w-7xl text-center p-3">
            <div className="absolute inset-0  bg-grid"></div>
            <div className="text-orange-500 py-2 px-4 justify-center items-center rounded-full flex gap-2 relative border border-orange-500/20 bg-orange-500/5 ">
              <div className="relative   w-2 h-2 bg-transparent rounded-full">
                <div className="absolute top-0 right-0 w-2 h-2 bg-orange-500 rounded-full  animate-pulse"></div>
              </div>

              <div className="relative  h-2 w-2 bg-orange-500 rounded-full">
                <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-orange-500  animate-ping"></div>
              </div>
              <div className="text-white">مرحباً بك في عدسة</div>
            </div>
            <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-bold leading-[1.5]">
              اكتشف <span className="text-yellow-600"> فن </span>
              <div>التصوير الفوتوغرافي</div>
            </div>
            <div className="text-neutral-400 md:text-xl lg:text-2xl max-w-2xl px-5 leading-8 text-center">
              انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
            </div>
            <div className="absolute bottom-0 right-1/4 w-48 h-48 md:w-72 md:h-72 lg:w-96 lg:h-96 rounded-full blur-3xl bg-orange-500/5 "></div>
            <div className="absolute top-0 left-1/4 w-48 h-48 md:w-72 md:h-72 lg:w-96 lg:h-96 rounded-full blur-3xl bg-orange-500/5 "></div>
            <div className="flex flex-col justify-center   sm:flex-row w-full gap-3 py-5">
              <Link to={"/blog"} className="w-full sm:w-auto z-20 ">
                <div className="flex w-full group gap-2 justify-center  items-center hover:-translate-y-1 transition duration-400 text-white text-xl bg-orange-500 rounded-full px-9 py-5 font-semibold">
                  <span>استكشف المقالات</span>
                  <i className="fa-solid fa-arrow-left-long group-hover:-translate-x-2 transition duration-400"></i>
                </div>
              </Link>
              <div>
                <Link to={"/about"} className="w-full sm:w-auto relative z-20 ">
                  <div className="flex  w-full gap-2 justify-center items-center hover:border-orange-500 hover:text-orange-500 hover:bg-orange-500/5 transition duration-400 text-white  border border-neutral-700  text-xl bg-transparent rounded-full px-9 py-5 font-semibold">
                    <i className="fa-solid fa-circle-info"></i>

                    <span> اعرف المزيد </span>
                  </div>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2  px-4 lg:grid-cols-4 gap-5 w-full max-w-2xl lg:max-w-4xl  z-20">
              <div className="flex flex-col  items-center  hover:scale-105 transition duration-300 gap-2 justify-center p-5 rounded-3xl border border-neutral-400/20 bg-neutral-900">
                <i className="fa-regular fa-file-lines text-3xl text-orange-500"></i>
                <div className="text-yellow-600 font-bold text-2xl md:text-3xl lg:text-4xl ">
                  {" "}
                  +50{" "}
                </div>
                <div className="text-neutral-600"> مقاله </div>
              </div>
              <div className="flex flex-col items-center hover:scale-105 transition duration-300 gap-2 justify-center p-5 rounded-3xl border border-neutral-400/20 bg-neutral-900">
                <i className="fa-solid fa-people-group text-3xl text-orange-500"></i>
                <div className="text-yellow-600 font-bold text-2xl md:text-3xl lg:text-4xl ">
                  +10ألف
                </div>
                <div className="text-neutral-600"> قارئ</div>
              </div>
              <div className="flex flex-col items-center hover:scale-105 transition duration-300 gap-2 justify-center p-5 rounded-3xl border border-neutral-400/20 bg-neutral-900">
                <i className="fa-solid fa-folder-open text-3xl text-orange-500"></i>
                <div className="text-yellow-600 font-bold text-2xl md:text-3xl lg:text-4xl ">
                  4
                </div>
                <div className="text-neutral-600">تصنيفات</div>
              </div>
              <div className="flex flex-col items-center hover:scale-105 transition duration-300  gap-2 justify-center p-5 rounded-3xl border border-neutral-400/20 bg-neutral-900">
                <i className="fa-solid fa-pen-nib text-3xl text-orange-500"></i>
                <div className="text-yellow-600 font-bold  text-2xl md:text-3xl lg:text-4xl ">
                  6
                </div>
                <div className="text-neutral-600">كاتب</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-neutral-950 py-20 relative  md:px-5 px-5 lg:px-1 ">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col gap-4  ">
            <div className="text-orange-500 self-start py-2 px-6  items-center rounded-full flex gap-2  border border-orange-500/20 bg-orange-500/5 ">
              <div className="relative   w-2 h-2 bg-transparent rounded-full">
                <div className="absolute top-0 right-0 w-2 h-2 bg-orange-500 rounded-full  animate-pulse"></div>
              </div>

              <div className="relative  h-2 w-2 bg-orange-500 rounded-full">
                <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-orange-500  animate-ping"></div>
              </div>
              <span className=" font-medium -translate-y-[3px]">مميز</span>
            </div>
            <div className="flex flex-col gap-3 lg:gap-8 md:gap-6  ">
              <div className="text-white text-3xl md:text-5xl lg:text-7xl font-bold">
                مقالات مختارة
              </div>
              <div className="flex flex-col lg:flex-row gap-3 items-start lg:items-center justify-between">
                <div className="text-neutral-400 text-xl">
                  محتوى منتقى لبدء رحلة تعلمك
                </div>
                <Link to={"/blog"} onClick={top}>
                  <div className="flex  group gap-2 justify-center  items-center hover:-translate-y-1 transition duration-400 text-white  bg-orange-500 rounded-xl px-4 py-2 font-semibold">
                    <span>عرض الكل</span>

                    <i className="fa-solid  fa-chevron-left group-hover:-translate-x-1 transition duration-400"></i>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div>
            <div className="flex flex-col gap-5  py-5">
              {featuredPosts?.map((item) => {
                return (
                  <Link key={item.id} to={`/details/${item.id}`}>
                    <div
                      key={item.id}
                      className={` ${veiw == false ? " flex lg:flex-row flex-col gap-1 hover:border hover:border-orange-500/20 " : ""}rounded-4xl cursor-pointer bg-neutral-900 group hover:-translate-y-2 transition duration-500`}
                    >
                      <div
                        className={`${veiw ? "rounded-t-4xl" : "lg:rounded-r-4xl h-56 sm:h-64 md:h-80  w-full lg:rounded-t-none rounded-t-4xl"} relative overflow-hidden  `}
                      >
                        <img
                          className="group-hover:scale-110 w-full h-full object-cover  transition duration-500"
                          src={item.image}
                          alt=""
                        />
                        <div
                          className={`${veiw == false ? "absolute flex items-center gap-1 top-4 right-4 text-white font-bold py-1 px-3 rounded-full bg-linear-to-r from-orange-500 to-yellow-600" : "hidden"}  `}
                        >
                          <i className="fa-solid fa-star text-sm"></i>
                          <div className="-translate-y-1">مميز</div>
                        </div>
                        <div className="bg-linear-to-t from-black/60 to transparent absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"></div>
                      </div>
                      <div
                        className={`${veiw ? "p-6 w-full" : " lg:p-4 w-full p-5 md:p-8 justify-around flex flex-col gap-3 md:gap-10 lg:gap-5"}`}
                      >
                        <div
                          className={`${veiw ? "border-b border-neutral-800" : ""}`}
                        >
                          <div className="flex items-center  lg:text-md text-sm  gap-3 text-neutral-500">
                            <div
                              className={`${veiw == false ? " text-orange-500 font-bold py-1 px-2 lg:px-3 border border-orange-500/20 rounded-full bg-orange-500/5" : "hidden"}  `}
                            >
                              {item.category}
                            </div>
                            <i className="fa-regular fa-clock "></i>
                            <span>{item.readTime}</span>
                          </div>
                          <div className="text-2xl text-white font-bold py-2 lg:py-4 group-hover:text-orange-500">
                            {item.title}
                          </div>
                          <div
                            className={`text-neutral-400 text-lg ${veiw ? "pb-6" : ""} `}
                          >
                            {item.excerpt}
                          </div>
                        </div>

                        <div className="flex items-center  justify-between pt-2">
                          <div className="flex items-center gap-2 ">
                            <div className="w-12 h-12 flex-shrink-0 relative">
                              <img
                                className=" rounded-full"
                                src={item.author.avatar}
                                alt=""
                              />
                              <div className="absolute w-3 h-3 bg-orange-500 rounded-full bottom-0 left-0"></div>
                            </div>

                            <div>
                              <p className="text-white font-bold">
                                {item.author.name}
                              </p>
                              <p className="text-neutral-600">
                                <span>{item.date}</span>
                              </p>
                            </div>
                          </div>
                          <div
                            className={`${veiw ? "bg-orange-500/5 border border-orange-500/20 text-orange-500 py-[5px] px-[7px] rounded-full group-hover:bg-orange-500 group-hover:text-white" : "hidden"}`}
                          >
                            <i className="fa-solid fa-chevron-left"></i>
                          </div>
                          <div
                            className={`${veiw == false ? " text-orange-500 flex gap-1  items-center  px-1 lg:px-5" : "hidden"}`}
                          >
                            <div className="group-hover:translate-x-2 transition duration-500 ">
                              اقرأ المقال
                            </div>
                            <i className="fa-solid fa-arrow-left-long"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#111111] py-20 md:px-5 px-5 lg:px-1 border-y border-neutral-600 ">
        <div className="flex flex-col items-center">
          <div className="text-orange-500 py-2 px-4 justify-center items-center rounded-full flex gap-2 relative border border-orange-500/20 bg-orange-500/5 ">
            <div className="relative   w-2 h-2 bg-transparent rounded-full">
              <div className="absolute top-0 right-0 w-2 h-2 bg-orange-500 rounded-full  animate-pulse"></div>
            </div>

            <div className="relative  h-2 w-2 bg-orange-500 rounded-full">
              <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-orange-500  animate-ping"></div>
            </div>
            <div>التصنيفات</div>
          </div>
          <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-bold leading-[1.5]">
            استكشف حسب الموضوع
          </div>
          <div className="text-neutral-400 md:text-xl lg:text-xl max-w-2xl px-5 leading-8 text-center">
            اعثر على محتوى مصمم حسب اهتماماتك
          </div>
        </div>
        <div className="grid py-8  lg:grid-cols-4 grid-cols-2 gap-5 container mx-auto max-w-7xl">
          {data.categories.map((item) => {
            return (
              <Link
                to={`/blog/?category=${item.name}`}
                key={item.name}
                onClick={top}
              >
                <div className=" p-5 transition-hover duration-500 cursor-pointer hover:-translate-y-1 hover:bg-linear-to-tl group to-orange-500 from-yellow-600  bg-neutral-900 border  border-neutral-400/20 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-4 items-start">
                      <div className="text-orange-500 group-hover:bg-orange-50/20  group-hover:text-white group-hover:border-orange-50/20  bg-orange-900/20 p-3 border border-orange-900/50 rounded-xl">
                        <i className={categoryIcons[item.name]}></i>
                      </div>
                      <div className="font-bold text-white text-xl">
                        {item.name}
                      </div>
                      <div className="text-neutral-400 group-hover:text-neutral-200">
                        {item.count} مقالة
                      </div>
                    </div>
                    <div className="bg-orange-50/20  text-white py-[5px] px-[7px] rounded-full group-hover:block  hidden">
                      <i className="fa-solid fa-chevron-left"></i>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="bg-neutral-950 py-20 relative  md:px-5 px-5 lg:px-1 ">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 ">
            <div className="text-orange-500 self-start py-2 px-6  items-center rounded-full flex gap-2  border border-orange-500/20 bg-orange-500/5 ">
              <div className="relative   w-2 h-2 bg-transparent rounded-full">
                <div className="absolute top-0 right-0 w-2 h-2 bg-orange-500 rounded-full  animate-pulse"></div>
              </div>

              <div className="relative  h-2 w-2 bg-orange-500 rounded-full">
                <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-orange-500  animate-ping"></div>
              </div>
              <span className=" font-medium -translate-y-[3px]">الأحدث</span>
            </div>
            <div className="flex flex-col gap-3 lg:gap-8 md:gap-6  ">
              <div className="text-white text-3xl md:text-5xl lg:text-7xl font-bold">
                أحدث المقالات
              </div>
              <div className="flex flex-col lg:flex-row gap-3 items-start lg:items-center justify-between">
                <div className="text-neutral-400 text-xl">
                  محتوى جديد طازج من المطبعة
                </div>
                <Link to={"/blog"} onClick={top}>
                  <div className=" text-orange-500 flex gap-1  items-center  px-1 lg:px-5">
                    <div className="group-hover:translate-x-2 transition duration-500 ">
                      عرض جميع المقالات
                    </div>
                    <i className="fa-solid fa-arrow-left-long"></i>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div>
            <div
              className={` ${gridVeiw ? "grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5" : "flex flex-col gap-5 "}  py-5`}
            >
              {latestPosts?.map((item) => {
                return (
                  <Link key={item.id} to={`/details/${item.id}`}>
                    <div
                      key={item.id}
                      className={` ${gridVeiw == false ? " flex lg:flex-row flex-col gap-1 hover:border hover:border-orange-500/20 " : ""}rounded-4xl cursor-pointer bg-neutral-900 group hover:-translate-y-2 transition duration-500`}
                    >
                      <div
                        className={`${gridVeiw ? "rounded-t-4xl" : "lg:rounded-r-4xl lg:w-1/2 w-full h-64 lg:rounded-t-none rounded-t-4xl"} relative overflow-hidden  `}
                      >
                        <img
                          className="group-hover:scale-110 w-full  object-cover h-full transition duration-500"
                          src={item.image}
                          alt=""
                        />
                        <div
                          className={`${gridVeiw ? "absolute top-4 right-4 text-white font-bold py-1 px-3 rounded-full bg-neutral-800" : "hidden"}  `}
                        >
                          {item.category}
                        </div>
                        <div className="bg-linear-to-t from-black/60 to transparent absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"></div>
                      </div>
                      <div
                        className={`${gridVeiw ? "p-6 w-full" : " lg:p-4 w-full p-3 "}`}
                      >
                        <div
                          className={`${gridVeiw ? "border-b border-neutral-800" : ""}`}
                        >
                          <div className="flex items-center lg:text-md text-sm  gap-1 text-neutral-500">
                            <div
                              className={`${gridVeiw == false ? " text-orange-500 font-bold py-1 px-2 lg:px-3 border border-orange-500/20 rounded-full bg-orange-500/5" : "hidden"}  `}
                            >
                              {item.category}
                            </div>
                            <i className="fa-regular fa-clock "></i>
                            <span>{item.readTime}</span>
                            <span
                              className={`${gridVeiw ? "h-1 w-1 bg-neutral-600 rounded-full mx-1" : "hidden"}`}
                            ></span>
                            <span
                              className={`${gridVeiw == false ? " text-neutral-600 mx-1" : "hidden"}`}
                            >
                              <i className="fa-regular fa-calendar"></i>
                            </span>
                            <span>{item.date}</span>
                          </div>
                          <div className="text-2xl text-white font-bold py-2 lg:py-4 group-hover:text-orange-500">
                            {item.title}
                          </div>
                          <div
                            className={`text-neutral-400 ${gridVeiw ? "pb-6" : ""} `}
                          >
                            {item.excerpt}
                          </div>
                        </div>

                        <div className="flex items-center  justify-between pt-5">
                          <div className="flex items-center gap-2 ">
                            <div className="w-1/4">
                              <img
                                className=" rounded-full"
                                src={item.author.avatar}
                                alt=""
                              />
                            </div>

                            <div>
                              <p className="text-white font-bold">
                                {item.author.name}
                              </p>
                              <p className="text-neutral-600">
                                {item.author.role}
                              </p>
                            </div>
                          </div>
                          <div
                            className={`${gridVeiw ? "bg-orange-500/5 border border-orange-500/20 text-orange-500 py-[5px] px-[7px] rounded-full group-hover:bg-orange-500 group-hover:text-white" : "hidden"}`}
                          >
                            <i className="fa-solid fa-chevron-left"></i>
                          </div>
                          <div
                            className={`${gridVeiw == false ? " text-orange-500 lg:flex md:flex gap-2 hidden items-end  px-2 lg:px-5" : "hidden"}`}
                          >
                            <div className="group-hover:translate-x-2 transition duration-500 ">
                              اقرأ المقال
                            </div>
                            <i className="fa-solid fa-arrow-left-long"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-neutral-950 py-20 relative overflow-hidden md:px-5 px-5 lg:px-1">
        <div className="absolute top-0 right-1/2 w-96 h-96 rounded-full blur-3xl bg-orange-500/5 "></div>
        <div className="bg-neutral-900 z-20 border max-w-4xl mx-auto  border-neutral-800/20 rounded-xl p-8 md:p-14 lg:p-16 flex flex-col gap-4 items-center justify-center">
          <div className="bg-orange-500 rounded-xl p-3 text-white text-3xl">
            <i className="fa-regular fa-envelope"></i>
          </div>
          <div className="text-3xl text-center md:text-3xl lg:text-4xl text-white font-bold">
            اشترك في <span className="text-yellow-600">نشرتنا الإخبارية</span>
          </div>
          <div className="text-neutral-400 text-center  text-xl">
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك
            الإلكتروني
          </div>
          <div className="w-full">
            <form className="flex flex-col lg:flex-row items-center gap-3 lg:gap-6">
              <input
                className="border z-20 w-full lg:w-3/4 focus:ring-1 focus:ring-orange-500 focus:outline-none rounded-xl border-neutral-800 p-4 bg-neutral-950  text-neutral-400"
                type="email"
                name="email"
                placeholder="ادخل بريدك الإلكتروني"
                autoComplete="off"
                required
              />
              <input
                type="submit"
                value="اشترك"
                className="text-white z-20 w-full lg:w-1/4 bg-orange-500 py-3 text-center rounded-xl font-bold"
              />
            </form>
          </div>
          <div className="flex flex-wrap gap-3 lg:gap-5 items-center text-neutral-400">
            <div className="flex ">
              {featuredPosts?.map((item) => {
                return (
                  <img
                    key={item.id}
                    className="rounded-full w-8 h-8 "
                    src={item.author.avatar}
                    alt=""
                  />
                );
              })}
            </div>
            <div className="text-sm">
              انضم لـ <span className="text-white font-blod">+10,000</span> مصور
            </div>
            <span className="hidden lg:inline">•</span>
            <div className="text-sm">بدون إزعاج </div>
            <span className="hidden lg:inline">•</span>
            <div className="text-sm">إلغاء الاشتراك في أي وقت</div>
          </div>
        </div>
      </section>
    </div>
  );
}
