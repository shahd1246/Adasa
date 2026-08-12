import React from 'react'
import { Link } from 'react-router-dom';

export default function Error() {
  return (
    <div>
      <div className="relative overflow-hidden  bg-neutral-950 flex flex-col justify-center items-center pt-10">
        <div className="absolute inset-0  bg-grid"></div>
        <div className="max-w-lg  mx-auto flex flex-col justify-center items-center">
          <div className="  text-yellow-600 lg:text-[190px] font-bold md:text-[170px] text-[150px]">
            404
          </div>
          <div className="relative border py-9 px-8 rounded-full border-orange-500 mb-8 bg-orange-500/5">
            <i className="fa-regular fa-face-frown text-orange-500 text-5xl"></i>
            <div className="absolute -top-2 -right-2 w-5 h-5 bg-orange-500 rounded-lg rotate-12 animate-bounce"></div>
            <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-yellow-500 rounded-full rotate-12 animate-pulse"></div>
          </div>
          <div className="font-bold lg:text-3xl text-2xl text-white p-2">
            عفواً! الصفحة غير موجودة
          </div>
          <div className="text-neutral-400 lg:text-xl text:md p-2 text-center">
            الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار
            الصحيح.
          </div>
          <div className="flex flex-col w-3/4 sm:flex-row sm:w-full gap-3 py-5">
            <Link to={"/"} className="z-[20]">
              <div className="flex gap-2 justify-center  items-center hover:-translate-y-1 transition duration-400 text-white text-xl bg-orange-500 rounded-full px-9 py-5 font-semibold">
                <i className="fa-regular fa-house"></i>

                <span>الذهاب للرئيسية</span>
              </div>
            </Link>
            <div>
              <Link to={"/blog"} className="relative z-20 ">
                <div className="flex gap-2 justify-center items-center hover:border-orange-500 hover:text-orange-500 hover:bg-orange-500/5 transition duration-400 text-white  border border-neutral-700  text-xl bg-transparent rounded-full px-9 py-5 font-semibold">
                  <i className="fa-regular fa-file-lines"></i>

                  <span>تصفح المقالات</span>
                </div>
              </Link>
            </div>
          </div>
          <hr className="w-full h-px bg-neutral-400 my-5 sm:my-2" />
          <div className="flex gap-2 flex-col items-center pb-5">
            <div className="text-neutral-400">قد تجد هذه مفيدة:</div>
            <ul className="text-orange-500 flex gap-5  ">
              <Link to={"/blog"} className="z-[20]">
                <li>المدونة</li>
              </Link>
              <span className="text-neutral-400 ">.</span>
              <Link to={"/about"} className="z-[20]">
                <li>من نحن</li>
              </Link>
              <span className="text-neutral-400">.</span>
              <Link to={"/"} className="z-[20]">
                <li>الخصوصية</li>
              </Link>
            </ul>
          </div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl bg-orange-500/5 "></div>
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl bg-orange-500/5 "></div>
        </div>
      </div>
    </div>
  );
}
