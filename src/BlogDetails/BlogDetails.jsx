import React, { Children, useEffect } from "react";
import data from "../Data/posts.json";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";

export default function BlogDetails() {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
function top() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}
  const { id } = useParams();
  const currentPost = data.posts.find((item) => {
    return item.id === Number(id);
  });
  

  if (!currentPost) {
    return <Error/>
}
  let currentCatigory = data.posts.filter((item) => {
    return item.category == currentPost.category;
  });
 
  let antherPosts = currentCatigory
    .filter((item) => {
      return item.id !== currentPost.id;
    })
    .slice(0, 3);
 
  const headings = currentPost.content
    .match(/^##\s(.+)$/gm)
    ?.map((heading) => heading.replace("## ", ""));

  return (
    <>
      <section className="">
        <div
          className=" pt-24 md:pt-32 lg:pt-40 relative bg-cover bg-top"
          style={{
            backgroundImage: `url(${currentPost.image})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-[#0a0a0a]/50 to-transparent  "></div>

          <div className="container mx-auto px-3 lg:px-0 flex flex-col items-start relative z-20 ">
            <div className="bg-neutral-600/80  border text-neutral-300  items-center  mb-15 flex gap-2 text-white rounded-full border-neutral-400/20 py-2 px-4">
              <Link to={"/"}>
                <i className="fa-solid fa-house text-neutral-300 hover:text-neutral-100  translate-y-[-1px] z-20"></i>
              </Link>
              <i className="fa-solid text-neutral-400 fa-chevron-left"></i>
              <Link to={"/blog"}>
                <div className="z-20 text-neutral-400 hover:text-neutral-200  translate-y-[-1px]">
                  المدونة
                </div>
              </Link>
              <i className="fa-solid text-neutral-400 fa-chevron-left"></i>
              <div className="text-orange-400 font-semibold translate-y-[-3px]">
                {currentPost.category}
              </div>
            </div>
            <div className="flex text-neutral-300 items-start py-5  flex-col gap-8  container max-w-6xl mx-auto ">
              <div className="flex gap-2 lg:gap-3 items-center">
                <Link to={`/blog?category=${currentPost.category}`}>
                  <div className="bg-orange-500 rounded-full text-white font-semibold py-2 px-4">
                    {currentPost.category}
                  </div>
                </Link>

                <i className="fa-regular fa-calendar"></i>

                <span>{currentPost.date}</span>
                <i className="fa-regular fa-clock "></i>
                <span>{currentPost.readTime}</span>
              </div>
              <div className="text-white font-bold text-3xl sm:text-4xl md:text:5xl px-5 md:px-8 lg:text-6xl max-w-4xl leading-tight">
                {currentPost.title}
              </div>
              <div className="flex  p-4 items-center gap-3 bg-neutral-800/60 rounded-xl border border-neutral-400/20">
                <div className="w-18 h-18">
                  <img
                    className=" border-3 border-orange-800/50 rounded-full"
                    src={currentPost.author.avatar}
                    alt=""
                  />
                </div>
                <div>
                  <p className="text-white font-bold">
                    {currentPost.author.name}
                  </p>
                  <p className="">{currentPost.author.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-neutral-950 px-4  relative pt-10  ">
        <div className="bg-linear-to-b from-black/80 to transparent blur-md absolute inset-0  "></div>
        <div className="container relative border-b pb-20 border-neutral-400/20 z-20 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-6  gap-10 ">
          <div className="col-span-1 lg:col-span-4 order-2 lg:order-1 ">
            <div className="text-white bg-orange-500/5 border border-orange-500/20 rounded-xl  md:text-xl lg:text-xl p-6 ">
              {currentPost.excerpt}
            </div>
            <div className="text-neutral-300 py-8 leading-7 lg:leading-9">
              <ReactMarkdown
                components={{
                  h2: ({ children }) => (
                    <h2
                      id={children}
                      className="text-white pt-18 font-bold text-xl md:text-2xl lg:text-3xl flex items-center gap-2 mb-5 "
                    >
                      <div className="border border-orange-500/20 rounded-xl p-2 bg-orange-500/5">
                        <i className="fa-solid fa-camera text-orange-500 "></i>
                      </div>
                      {children}
                    </h2>
                  ),

                  p: ({ children }) => (
                    <p className=" lg:text-xl">{children}</p>
                  ),
                }}
              >
                {currentPost.content}
              </ReactMarkdown>
            </div>
            <div className="bg-neutral-900/50 border border-neutral-600/20 rounded-xl p-6 flex flex-col gap-6">
              <div className="flex gap-4 items-center">
                <div className="text-orange-500 bg-orange-500/5 p-3 border border-orange-500/20 rounded-xl">
                  <i className="fa-solid fa-tags"></i>
                </div>
                <div className="text-xl font-bold text-white">الوسوم</div>
              </div>
              <div className="flex flex-wrap gap-3">
                {currentPost.tags.map((item, index) => {
                  return (
                    <div
                      key={index}
                      className="bg-neutral-900/80 hover:border-orange-900/80 cursor-pointer hover:text-orange-500 text-neutral-500  py-2 px-4 rounded-full border border-neutral-600/20"
                    >
                      # {item}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="bg-neutral-900/50 border  flex-col md:flex-row border-neutral-600/20 rounded-xl my-10 p-6 flex lg:items-center lg:justify-between  gap-6">
              <div className="flex gap-4 items-center">
                <div className="text-orange-500  bg-orange-500/5 p-3 border border-orange-500/20 rounded-xl">
                  <i className="fa-solid fa-share-nodes"></i>
                </div>
                <div className="text-xl font-bold text-white">شارك المقال</div>
              </div>
              <div className="flex text-lg gap-3">
                <div className="bg-neutral-900 cursor-pointer hover:text-white hover:bg-sky-500 text-neutral-400 px-3 py-2  border border-neutral-600/20 rounded-xl">
                  <i className="fa-brands fa-x-twitter"></i>
                </div>
                <div className="bg-neutral-900  cursor-pointer hover:text-white hover:bg-sky-800 text-neutral-400 px-3 py-2 border border-neutral-600/20 rounded-xl">
                  <i className="fa-brands fa-linkedin-in"></i>
                </div>
                <div className="bg-neutral-900  cursor-pointer hover:text-white hover:bg-green-500 text-neutral-400 px-3 py-2 border border-neutral-600/20 rounded-xl">
                  <i className="fa-brands fa-whatsapp"></i>
                </div>
                <div className="bg-neutral-900  cursor-pointer hover:text-white hover:bg-orange-500 text-neutral-400 px-3 py-2 border border-neutral-600/20 rounded-xl">
                  <i className="fa-solid fa-link"></i>
                </div>
              </div>
            </div>
            <div className="bg-neutral-900 border border-neutral-600/20 rounded-xl p-6 flex  flex-col md:flex-row  items-center gap-6">
              <div>
                <img
                  className=" border-3 border-orange-800/50 rounded-xl"
                  src={currentPost.author.avatar}
                  alt=""
                />
              </div>
              <div className="flex flex-col lg:items-start items-center gap-2">
                <div className="text-orange-500">كاتب المقال</div>
                <div>
                  <p className="text-white font-bold">
                    {currentPost.author.name}
                  </p>
                  <p className="text-neutral-500">{currentPost.author.role}</p>
                </div>
                <div className="text-neutral-400 text-center">
                  مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير
                  الفوتوغرافي.
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-1 lg:col-span-2 order-1 lg:order-2  ">
            <div className="sticky top-20">
              <div className="bg-neutral-900/60 border border-neutral-600/20 rounded-xl p-4 flex flex-col gap-5">
                <div className=" flex  items-center gap-4">
                  <div className="text-orange-500 border border-orange-500/20 rounded-xl bg-orange-500/5 py-2 px-3">
                    <i className="fa-solid fa-list"></i>
                  </div>
                  <div className="text-white font-bold text-lg ">
                    محتويات المقال
                  </div>
                </div>
                <div className="flex  gap-3 flex-col">
                  {headings.map((heading, index) => {
                    return (
                      <a key={index} href={`#${heading}`}>
                        <div className="p-3 group rounded-xl flex items-center  gap-3 text-neutral-400 hover:text-orange-500 cursor-pointer  hover:bg-orange-500/5">
                          <div className="bg-neutral-900 py-1 px-3 group-hover:bg-orange-500/5 rounded-lg">
                            {index + 1}
                          </div>
                          <p className="text-sm lg:text-lg">{heading}</p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
              <div className="bg-neutral-900/60 my-10 border border-neutral-600/20 rounded-xl p-4 lg:p-8 gap-2 grid grid-cols-2 justify-around ">
                <div className="bg-neutral-950 p-3 rounded-xl  flex flex-col justify-center items-center gap-2">
                  <i className="fa-regular text-xl text-orange-500  fa-clock "></i>
                  <span className="text-white">{currentPost.readTime}</span>
                  <div className="text-neutral-400">وقت القراءة</div>
                </div>
                <div className="bg-neutral-950 p-3 rounded-xl  flex flex-col justify-center items-center gap-2">
                  <i className="fa-regular text-xl text-orange-500   fa-calendar "></i>
                  <span className="text-white">{currentPost.date}</span>
                  <div className="text-neutral-400">تاريخ النشر</div>
                </div>
              </div>
              <div className="bg-orange-500/5  border border-orange-600/20 rounded-xl p-8 flex flex-col items-center gap-3 justify-around ">
                <div className="bg-orange-500/20 rounded-xl p-3 text-orange-500 text-3xl">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div className="text-white font-bold text-xl">
                  لا تفوّت جديدنا
                </div>
                <div className="text-neutral-400 text-center">
                  اشترك للحصول على أحدث المقالات تصفح المزيد
                </div>
                <div className="w-full">
                  <Link to={"/blog"} className="w-full sm:w-auto ">
                    <div className="flex w-full group gap-2 justify-center  items-center hover:-translate-y-1 transition duration-400 text-white text-xl bg-orange-500 rounded-xl  py-3 font-semibold">
                      <span> تصفح المزيد</span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-neutral-950 py-20 relative  md:px-5 px-5 lg:px-2 ">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center  justify-between   ">
            <div className="flex  items-center gap-5">
              <div className="text-orange-500 text-xl border border-orange-500/20 rounded-xl p-3 bg-orange-500/5 ">
                <i className="fa-solid fa-images"></i>
              </div>
              <div className="flex flex-col gap-2">
                <div className="text-white text-3xl font-bold">
                  مقالات قد تعجبك
                </div>
                <div className="flex flex-col lg:flex-row gap-3 items-start lg:items-center">
                  <div className="text-neutral-600 ">
                    استكشف المزيد من المحتوى المميز
                  </div>
                </div>
              </div>
            </div>
            <Link to={"/blog"} onClick={top}>
              <div className=" group w-full text-orange-500 flex gap-1  items-center   lg:px-5">
                <div className=" ">عرض الكل</div>
                <i className="group-hover:-translate-x-2 transition duration-500   fa-solid fa-arrow-left-long"></i>
              </div>
            </Link>
          </div>
          <div className="">
            <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5   py-5">
              {antherPosts?.map((item) => {
                return (
                  <Link onClick={top} key={item.id} to={`/details/${item.id}`}>
                    <div
                      key={item.id}
                      className="rounded-2xl h-full cursor-pointer bg-neutral-900 group  "
                    >
                      <div className="rounded-t-2xl  relative overflow-hidden  ">
                        <img
                          className="group-hover:scale-110 w-full  object-cover h-full transition duration-500"
                          src={item.image}
                          alt=""
                        />
                        <div className="absolute top-4 right-4 text-white font-bold py-1 px-3 rounded-full bg-orange-500">
                          {item.category}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-[#0a0a0a]/50 to-transparent  "></div>
                      </div>
                      <div className="p-4 relative w-full">
                        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] to-[#0a0a0a]/50 to-transparent  "></div>

                        <div className="text-xl text-white font-bold py-3 lg:py-4 group-hover:text-orange-500">
                          {item.title}
                        </div>

                        <div className="flex items-center  justify-between pt-3">
                          <div className="flex items-center gap-2 ">
                            <div className="h-10 w-10">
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
                            </div>
                          </div>
                          <div className=" text-neutral-500 text-sm ">
                            {item.readTime}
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
    </>
  );
}
