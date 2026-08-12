import React, { useEffect, useState } from "react";
import data from "../Data/posts.json";
import { Link, Links, useSearchParams } from "react-router-dom";

export default function Blog() {
  const [active, setActive] = useState("جميع المقالات");

  const [blogData, setBlogData] = useState({
    posts: [],
    categories: [],
    siteInfo: {},
  });

  const [searchParams] = useSearchParams();
  useEffect(() => {
  const category = searchParams.get("category");

  if (category) {
    setActive(category);
  }
}, [searchParams]);


  const [search, setSearch] = useState("");

  const [veiw, setVeiw] = useState(true);

  function handleData() {
    try {
      setBlogData(data);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(function () {
    handleData();
  }, []);

  const filteredPosts =
    active === "جميع المقالات"
      ? blogData.posts
      : blogData.posts.filter((post) => post.category === active);

  const searchedPosts = filteredPosts.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(search.toLowerCase()),
  );

  function deleteFilter() {
    setActive("جميع المقالات");
    setSearch("");
  }
  useEffect(() => {
    setMoving(1);
  }, [search, active]);
  const [moving, setMoving] = useState(1);
  const postPerPage = 6;

  const numbers = Math.ceil(searchedPosts.length / postPerPage);

  const arrOfNumbers = [];
  for (let i = 0; i < numbers; i++) {
    arrOfNumbers.push(i + 1);
  }
 
  let startIndex = (moving - 1) * postPerPage;
  let endIndex = startIndex + postPerPage;
  let currentPosts = searchedPosts.slice(startIndex, endIndex);

  function top() {
    window.scrollTo({
      top: 400,
      behavior: "smooth",
    });
  }
  function moveRight(){
    if(moving>1){
      setMoving(moving-1)
    }
  }
  function moveLeft(){
    if (moving < numbers) {
      setMoving(moving + 1);
    }
  }

  return (
    <div>
      <div className="">
        <div className="relative overflow-hidden pt-35 md:pt-40 lg:pt-45 pb-13 md:pb-15 lg:pb-20  bg-neutral-950 flex flex-col gap-8 justify-center items-center ">
          <div className="absolute inset-0  bg-grid"></div>
          <div className="text-orange-500 py-2 px-8 justify-center items-center rounded-full flex gap-1 relative border border-orange-500/20 bg-orange-500/5  ">
            <div className="absolute top-[40%] right-4 w-2 h-2 bg-orange-500 rounded-full rotate-12 animate-pulse"></div>
            <div className="">
              <i className="fa-regular fa-file-lines"></i>
            </div>
            <div>مدونتنا</div>
          </div>
          <div className="lg:text-6xl md:text-5xl text-4xl text-white font-bold ">
            استكشف <span className="text-yellow-600">مقالاتنا</span>
          </div>
          <div className="text-neutral-400 text-xl text-center">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl bg-orange-500/5 "></div>
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl bg-orange-500/5 "></div>
        </div>
        <div className="sticky top-18 z-40 bg-neutral-950 py-6 border-b border-neutral-400/20">
          <div className="container mx-auto max-w-7xl gap-5 items-center flex flex-col lg:flex-row lg:justify-between">
            <div className="relative w-full px-5 lg:w-1/4 ">
              <input
                className=" border focus:ring-1 w-full focus:ring-orange-500 text-md focus:outline-none rounded-xl border-neutral-800 py-3 px-5 bg-neutral-900  text-neutral-400"
                type="text"
                name="seach"
                value={search}
                placeholder="ابحث في المقالات..."
                onChange={(e) => {
                  setSearch(e.target.value);
                }}
              />
              <div className="absolute left-[10%] top-[25%]">
                <i className="fa-solid fa-magnifying-glass text-neutral-400"></i>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 items-center justify-center">
              <div
                key={"جميع المقالات"}
                onClick={() => setActive("جميع المقالات")}
                className={` cursor-pointer  py-2 font-semibold  px-4 rounded-xl border border-neutral-400/20  ${active === "جميع المقالات" ? " bg-orange-500 text-white " : "bg-neutral-800  text-neutral-400 "}`}
              >
                جميع المقالات
              </div>

              {blogData.categories?.map((item) => (
                <div
                  key={item.name}
                  onClick={() => setActive(item.name)}
                  className={` cursor-pointer  py-2 font-semibold  px-4 rounded-xl border border-neutral-400/20  ${active === item.name ? " bg-orange-500 text-white " : "bg-neutral-800  text-neutral-400 "}`}
                >
                  {item.name}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-neutral-950 py-10 lg:px-0 px-3 ">
          <div className="container text-lg mx-auto max-w-7xl flex justify-between items-center">
            <div className="text-neutral-400">
              <span> عرض </span>
              <span className="text-white font-bold">
                {searchedPosts.length}
              </span>
              <span> مقالات </span>
              <span
                className={`${active == "جميع المقالات" ? "hidden" : "inline-block"}`}
              >
                في <span className="text-orange-500 font-bold">{active}</span>
              </span>
            </div>
            <div className="flex gap-2 items-center">
              <div className="cursor-pointer text-neutral-600 text-xl flex gap-2 border p-1  bg-neutral-900  rounded-xl border-neutral-600/20">
                <div
                  onClick={() => setVeiw(true)}
                  className={`  p-1  ${veiw ? "text-white bg-orange-500 rounded-md" : ""}`}
                >
                  <i className="fa-solid fa-grip "></i>
                </div>
                <div
                  onClick={() => setVeiw(false)}
                  className={`  p-1  ${veiw == false ? "text-white bg-orange-500 rounded-md" : ""}`}
                >
                  <i className="fa-solid fa-bars"></i>
                </div>
              </div>
              <div
                onClick={deleteFilter}
                className={`${active !== "جميع المقالات" || search !== "" ? "flex" : "hidden"} text-neutral-500 items-center gap-1 text-sm hover:text-orange-400  cursor-pointer`}
              >
                <span>
                  <i className="fa-solid fa-xmark"></i>
                </span>
                <span>مسح الفلاتر</span>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-neutral-950">
          <div className="container mx-auto max-w-7xl">
            {currentPosts.length == 0 ? (
              <div className="flex flex-col justify-center items-center py-8">
                <div className=" border py-7 px-6 rounded-full border-neutral-500 mb-8 bg-neutral-600/20">
                  <i className="fa-regular fa-face-frown text-neutral-500 text-5xl"></i>
                </div>
                <div className="text-white font-bold text-3xl">
                  لا توجد مقالات
                </div>
                <div className="text-neutral-400 py-8">
                  حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.
                </div>

                <div
                  onClick={deleteFilter}
                  className="flex gap-2 justify-center  items-center hover:-translate-y-1 transition duration-400 text-white  bg-orange-500 rounded-full px-9 py-5 font-semibold"
                >
                  <i className="fa-solid fa-arrows-rotate"></i>

                  <span>اعادة تعيين الفلاتر</span>
                </div>
              </div>
            ) : (
              <div
                className={` ${veiw ? "grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5" : "flex flex-col gap-5 "} md:px-5 px-5 lg:px-1 py-5`}
              >
                {currentPosts?.map((item) => {
                  return (
                    <Link key={item.id} to={`/details/${item.id}`}>
                      <div
                        key={item.id}
                        className={` ${veiw == false ? " flex lg:flex-row flex-col gap-1 hover:border hover:border-orange-500/20 " : ""}rounded-4xl cursor-pointer bg-neutral-900 group hover:-translate-y-2 transition duration-500`}
                      >
                        <div
                          className={`${veiw ? "rounded-t-4xl" : "lg:rounded-r-4xl lg:w-1/2 w-full h-64 lg:rounded-t-none rounded-t-4xl"} relative overflow-hidden  `}
                        >
                          <img
                            className="group-hover:scale-110 w-full  object-cover h-full transition duration-500"
                            src={item.image}
                            alt=""
                          />
                          <div
                            className={`${veiw ? "absolute top-4 right-4 text-white font-bold py-1 px-3 rounded-full bg-neutral-800" : "hidden"}  `}
                          >
                            {item.category}
                          </div>
                          <div className="bg-linear-to-t from-black/60 to transparent absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"></div>
                        </div>
                        <div
                          className={`${veiw ? "p-6 w-full" : " lg:p-4 w-full p-3 "}`}
                        >
                          <div
                            className={`${veiw ? "border-b border-neutral-800" : ""}`}
                          >
                            <div className="flex items-center lg:text-md text-sm  gap-1 text-neutral-500">
                              <div
                                className={`${veiw == false ? " text-orange-500 font-bold py-1 px-2 lg:px-3 border border-orange-500/20 rounded-full bg-orange-500/5" : "hidden"}  `}
                              >
                                {item.category}
                              </div>
                              <i className="fa-regular fa-clock "></i>
                              <span>{item.readTime}</span>
                              <span
                                className={`${veiw ? "h-1 w-1 bg-neutral-600 rounded-full mx-1" : "hidden"}`}
                              ></span>
                              <span
                                className={`${veiw == false ? " text-neutral-600 mx-1" : "hidden"}`}
                              >
                                <i className="fa-regular fa-calendar"></i>
                              </span>
                              <span>{item.date}</span>
                            </div>
                            <div className="text-2xl text-white font-bold py-2 lg:py-4 group-hover:text-orange-500">
                              {item.title}
                            </div>
                            <div
                              className={`text-neutral-400 ${veiw ? "pb-6" : ""} `}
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
                              className={`${veiw ? "bg-orange-500/5 border border-orange-500/20 text-orange-500 py-[5px] px-[7px] rounded-full group-hover:bg-orange-500 group-hover:text-white" : "hidden"}`}
                            >
                              <i className="fa-solid fa-chevron-left"></i>
                            </div>
                            <div
                              className={`${veiw == false ? " text-orange-500 lg:flex md:flex gap-2 hidden items-end  px-2 lg:px-5" : "hidden"}`}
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
            )}
          </div>
        </div>
      </div>
      {arrOfNumbers.length > 1 ? (
        <div className="bg-neutral-950 flex flex-col items-center pb-3 ">
          <div className="py-5 flex gap-1 md:gap-3 lg:gap-3 justify-center  font-bold">
            <div
              onClick={() => (moveRight(), top())}
              className={`${moving == 1 ? "bg-neutral-950 text-neutral-800" : "bg-neutral-800 text-neutral-400"} bg-neutral-800 text-neutral-400 p-3 rounded-xl border border-neutral-200/20`}
            >
              <i className="fa-solid fa-chevron-right"></i>
            </div>
            <div className="text-neutral-400 flex gap-1 md:gap-2 lg:gap-2">
              {arrOfNumbers?.map((item) => (
                <div
                  key={item}
                  onClick={() => (setMoving(item), top())}
                  className={`${moving == item ? "bg-orange-500 text-white " : "bg-neutral-800"}  lg:py-3 md:px-5  lg:py-3 md:px-5 py-3  px-4 rounded-xl border border-neutral-200/20  cursor-pointer`}
                >
                  {item}
                </div>
              ))}
            </div>

            <div
              onClick={() => (moveLeft(), top())}
              className={`${moving == numbers ? "bg-neutral-950 text-neutral-800" : "bg-neutral-800 text-neutral-400"} bg-neutral-800 text-neutral-400 p-3 rounded-xl border border-neutral-200/20`}
            >
              <i className="fa-solid fa-chevron-left"></i>
            </div>
          </div>
          <div className="py-3 text-neutral-800 ">
            صفحة {moving} من {numbers}
          </div>
        </div>
      ) : (
        ""
      )}
    </div>
  );
}
