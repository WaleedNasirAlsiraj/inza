"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useGlobalStore from "../../../Store/Store";
import Link from "next/link";
import { handleNext, handlePrev } from "../../../utils/SliderUtils";
import { usePathname } from "next/navigation";
import { LayoutGrid, Menu, Presentation, X } from "lucide-react";

const Siderbar = ({ projectsName, swiperRef, project, audioProjects }) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [showAudioProjects, setShowAudioProjects] = useState(false);
  const [show, setShow] = useState(false);

  const [isWideScreen, setIsWideScreen] = useState(true);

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
    <motion.div className=" p-2 md:p-2 lg:p-7 sm:w-screen whitespace-nowrap md:w-screen lg:max-w-[200px]">
      <div className="flex flex-row justify-between  w-full">
        <Link
          href={"/"}
          className="text-base hover-underline-animation whitespace-nowrap cursor-progress"
        >
          <span className="font-semibold">Inzajeano</span> Latif
        </Link>
        <button onClick={() => setOpen(!open)} className="block lg:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence mode="popLayout">
        {open && (
          <motion.div className="flex flex-col h-full py-5 md:py-5 lg:py-20 justify-between ">
            <div className="flex flex-col ">
              <Link
                className={`${
                  pathname === "/"
                    ? "text-[#000000] opacity-100"
                    : "hover:opacity-100 hover:text-[#000000] opacity-60"
                }   duration-500  transition-all text-sm`}
                href="/"
              >
                Portfolio
              </Link>
              <p
                className={`${
                  pathname.includes("/project")
                    ? "text-[#000000] opacity-100"
                    : "hover:opacity-100 hover:text-[#000000] opacity-60"
                }   duration-500  cursor-pointer transition-all text-sm`}
                onClick={() => {
                  setShowProjects(!showProjects);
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
                    className="flex  flex-col pl-5"
                  >
                    {projectsName.map((project, index) => (
                      <Link
                        key={index}
                        className={`${
                          pathname === `/project/${project.slug.current}`
                            ? "text-[#000000] opacity-100"
                            : "hover:opacity-100 hover:text-[#000000] opacity-60"
                        }   duration-500  cursor-pointer transition-all text-sm`}
                        href={`/project/${project.slug.current}`}
                      >
                        <span>/ </span>
                        {project.title}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div className="flex-col flex" layout>
                <Link
                  className={`${
                    pathname === `/pdfmaker`
                      ? "text-[#000000] opacity-100"
                      : "hover:opacity-100 hover:text-[#000000] opacity-60"
                  }   duration-500  cursor-pointer transition-all text-sm`}
                  href="/pdfmaker"
                >
                  PDF Maker
                </Link>

                <a
                  className={`${
                    pathname.includes("/journel")
                      ? "text-[#000000] opacity-100"
                      : "hover:opacity-100 hover:text-[#000000] opacity-60"
                  }   duration-500  cursor-pointer transition-all text-sm`}
                  href="/journel"
                >
                  Journel
                </a>
                <a
                  className={`${
                    pathname === "/contact"
                      ? "text-[#000000] opacity-100"
                      : "hover:opacity-100 hover:text-[#000000] opacity-60"
                  }   duration-500  cursor-pointer transition-all text-sm`}
                  href="/contact"
                >
                  Contact
                </a>
                <a
                  className={`${
                    pathname === "/biography"
                      ? "text-[#000000] opacity-100"
                      : "hover:opacity-100 hover:text-[#000000] opacity-60"
                  }   duration-500  cursor-pointer transition-all text-sm`}
                  href="/biography"
                >
                  Biography
                </a>
              </motion.div>
            </div>
            {show && (
              <div className="flex flex-col w-full">
                <div className=" flex-row justify-between flex ">
                  <p className="hidden sm:hidden lg:inline-block text-sm select-none">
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
                {project && (
                  <div
                    onClick={() => setInfo(!info)}
                    className={`${
                      info ? "opacity-100" : "opacity-60"
                    } text-sm underline transition-all cursor-pointer duration-500 hover:opacity-100 `}
                  >
                    Project info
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
