"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useGlobalStore from "../../../Store/Store";
import Link from "next/link";
import { handleNext, handlePrev } from "../../../utils/SliderUtils";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Menu,
  Presentation,
  ReceiptEuroIcon,
  X,
} from "lucide-react";
import { fetchData } from "../../../utils/fetchData";

const Siderbar = ({ swiperRef }) => {
  const {
    showProjects,
    setShowProjects,
    setShowComs,
    showComs,
    links,
    setLinks,
  } = useGlobalStore();

  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // const [showProjects, setShowProjects] = useState(false);
  const [showCom, setShowCom] = useState(false);
  const [show, setShow] = useState(false);
  // const [links, setLinks] = useState([]);

  const [isWideScreen, setIsWideScreen] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const qurey =
        "https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=%7B%0A++%22projects%22%3A+*%5B_type+%3D%3D+%22project%22%5D+%7C+order%28orderRank+asc%29+%7B%0A++++title%2C%0A++++slug%0A++%7D%2C%0A++%22commissions%22%3A+*%5B_type+%3D%3D+%22commission%22%5D+%7C+order%28orderRank+asc%29+%7B%0A++++title%2C%0A++++slug%0A++%7D%0A%7D%0A";

      const data = await fetchData(qurey);

      setLinks(data);
    };

    fetch();
  }, []);

  useEffect(() => {
    setIsWideScreen(window.innerWidth > 1024);
    if (
      pathname === "/" ||
      pathname.includes("/project") ||
      pathname.includes("/audiovisual")
    ) {
      setShow(true);
    } else {
      setShow(false);
    }
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsWideScreen(window.innerWidth > 1024);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    setOpen(isWideScreen);
  }, [isWideScreen]);

  const {
    slider,
    imageNumber,
    totalNumber,
    setImageNumber,
    setSlider,
    info,
    setInfo,
  } = useGlobalStore();

  return (
    <motion.div className=" p-2 md:p-2 lg:p-7 lg:pt-[1.5rem] sm:w-screen whitespace-nowrap md:w-screen lg:max-w-[200px]">
      <div className="flex flex-row justify-between  w-full">
        <Link
          href={"/"}
          className="text-lg hover-underline-animation whitespace-nowrap cursor-progress"
        >
          <span className="font-semibold opacity-80">Inzajeano</span>
          <span className="opacity-80 "> Latif</span>
        </Link>
        <button onClick={() => setOpen(!open)} className="block lg:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence mode="popLayout">
        {open && (
          <motion.div className="flex flex-col h-full py-5 md:py-5 lg:pt-10 lg:pb-6 justify-between ">
            <div className="flex gap-1 flex-col ">
              <Link
                className={`${
                  pathname === "/"
                    ? "text-[#000000] opacity-100"
                    : "hover:opacity-100 hover:text-[#000000] opacity-60"
                }   duration-500  transition-all text-xs`}
                href="/"
              >
                Portfolio
              </Link>
              <p
                className={`${
                  pathname.includes("/project")
                    ? "text-[#000000] opacity-100"
                    : "hover:opacity-100 hover:text-[#000000] opacity-60"
                }   duration-500  cursor-pointer transition-all text-xs`}
                onClick={() => {
                  setShowProjects(!showProjects);
                  setShowComs(false);
                }}
              >
                Projects
              </p>

              <AnimatePresence mode="popLayout">
                {showProjects && (
                  <motion.div
                    initial={{ opacity: 0, transformOrigin: "top" }}
                    animate={{ opacity: 1, transformOrigin: "top" }}
                    exit={{ opacity: 0, transformOrigin: "top" }}
                    transition={{ type: "smooth" }}
                    className="flex  gap-1 flex-col pl-5"
                  >
                    {links.projects &&
                      links.projects.map((project, index) => (
                        <Link
                          key={index}
                          className={`${
                            pathname === `/project/${project.slug.current}`
                              ? "text-[#000000] opacity-100"
                              : "hover:opacity-100 hover:text-[#000000] opacity-60"
                          }   duration-500 whitespace-pre-wrap  cursor-pointer transition-all text-xs`}
                          href={`/project/${project.slug.current}`}
                        >
                          <span>/ </span>
                          {project.title}
                        </Link>
                      ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div className="flex flex-col gap-1" layout>
                <p
                  className={`${
                    pathname.includes("/commission")
                      ? "text-[#000000] opacity-100"
                      : "hover:opacity-100 hover:text-[#000000] opacity-60"
                  }   duration-500  cursor-pointer transition-all text-xs`}
                  onClick={() => {
                    setShowComs(!showComs);
                    setShowProjects(false);
                  }}
                >
                  Commissions
                </p>
              </motion.div>
              <AnimatePresence mode="popLayout">
                {showComs && (
                  <motion.div
                    initial={{ opacity: 0, transformOrigin: "top" }}
                    animate={{ opacity: 1, transformOrigin: "top" }}
                    exit={{ opacity: 0, transformOrigin: "top" }}
                    transition={{ type: "smooth" }}
                    className="flex gap-1 flex-col pl-5"
                  >
                    {links.commissions &&
                      links.commissions.map((project, index) => (
                        <Link
                          key={index}
                          className={`${
                            pathname === `/commission/${project.slug.current}`
                              ? "text-[#000000] opacity-100"
                              : "hover:opacity-100 hover:text-[#000000] opacity-60"
                          }   duration-500 whitespace-pre-wrap  cursor-pointer transition-all text-xs`}
                          href={`/commission/${project.slug.current}`}
                        >
                          <span>/ </span>
                          {project.title}
                        </Link>
                      ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div className="flex-col gap-1 flex" layout>
                <a
                  className={`${
                    pathname.includes("/journel")
                      ? "text-[#000000] opacity-100"
                      : "hover:opacity-100 hover:text-[#000000] opacity-60"
                  }   duration-500  cursor-pointer transition-all text-xs`}
                  href="/journel"
                >
                  Journal
                </a>
                <a
                  className={`${
                    pathname === "/contact"
                      ? "text-[#000000] opacity-100"
                      : "hover:opacity-100 hover:text-[#000000] opacity-60"
                  }   duration-500  cursor-pointer transition-all text-xs`}
                  href="/contact"
                >
                  Contact
                </a>
                <a
                  className={`${
                    pathname === "/biography"
                      ? "text-[#000000] opacity-100"
                      : "hover:opacity-100 hover:text-[#000000] opacity-60"
                  }   duration-500  cursor-pointer transition-all text-xs`}
                  href="/biography"
                >
                  Biography
                </a>
              </motion.div>
            </div>
            {(pathname === "/" ||
              pathname.includes("/commission") ||
              pathname.includes("/project")) && (
              <div className="flex flex-col w-full">
                <div className=" flex-row justify-between flex ">
                  <p className="hidden sm:hidden lg:inline-block text-xs select-none">
                    <span
                      className={`${
                        imageNumber !== 1 ? "cursor-pointer" : "hidden"
                      }`}
                      onClick={() =>
                        slider && swiperRef
                          ? handlePrev(swiperRef, setImageNumber)
                          : ""
                      }
                    >
                      {"<"}
                    </span>
                    {`${imageNumber} of ${totalNumber}`}
                    <span
                      className={`${
                        imageNumber !== totalNumber
                          ? "cursor-pointer"
                          : "hidden"
                      }`}
                      onClick={() =>
                        slider && swiperRef
                          ? handleNext(swiperRef, setImageNumber)
                          : ""
                      }
                    >
                      {">"}
                    </span>
                  </p>
                  <div
                    className="cursor-pointer"
                    onClick={() => setSlider(!slider)}
                  >
                    {slider ? (
                      <LayoutGrid size={15} color="#808080" />
                    ) : (
                      <Presentation size={15} color="#808080" />
                    )}
                  </div>
                </div>
                {pathname.includes("/project") && (
                  <div
                    onClick={() => setInfo(!info)}
                    className={`${
                      info ? "opacity-100" : "opacity-60"
                    } text-xs underline transition-all cursor-pointer duration-500 hover:opacity-100 `}
                  >
                    Project info
                  </div>
                )}
                {pathname.includes("/commission") && (
                  <div
                    onClick={() => setInfo(!info)}
                    className={`${
                      info ? "opacity-100" : "opacity-60"
                    } text-xs underline transition-all cursor-pointer duration-500 hover:opacity-100 `}
                  >
                    Commission info
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Siderbar;
