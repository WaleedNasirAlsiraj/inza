"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useGlobalStore from "../../../Store/Store";
import Link from "next/link";
import { handleNext, handlePrev } from "../../../utils/SliderUtils";
import { usePathname } from "next/navigation";
import { LayoutGrid, Presentation } from "lucide-react";

const Siderbar = ({ projectsName, swiperRef }) => {
  const pathname = usePathname();

  const [showProjects, setShowProjects] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const { slider, imageNumber, totalNumber, setImageNumber, setSlider } =
    useGlobalStore();

  return (
    <div className="h-full p-10 w-full max-w-[300px] min-w-[300px] ">
      <h1 className="text-2xl hover-underline-animation cursor-progress">
        <span className="font-semibold">Inza</span> Jeano
      </h1>
      <div className="flex flex-col h-full py-20 justify-between ">
        <div className="flex flex-col ">
          <Link
            className={`${
              pathname === "/"
                ? "text-[#000000] opacity-100"
                : "hover:opacity-100 hover:text-[#000000] opacity-70"
            }  text-lg duration-500  transition-all`}
            href="/"
          >
            Portfolio
          </Link>
          <p
            className={`${
              pathname.includes("/project")
                ? "text-[#000000] opacity-100"
                : "hover:opacity-100 hover:text-[#000000] opacity-70"
            }  text-lg duration-500  cursor-pointer transition-all`}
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
                    className={`${
                      pathname === `/project/${project.slug.current}`
                        ? "text-[#000000] opacity-100"
                        : "hover:opacity-100 hover:text-[#000000] opacity-70"
                    }  text-lg duration-500  cursor-pointer transition-all`}
                    href={`/project/${project.slug.current}`}
                  >
                    <span>/ </span>
                    {project.title}
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          <motion.div layout className="flex-col flex">
            <Link
              className={`${
                pathname === `/pdfmaker`
                  ? "text-[#000000] opacity-100"
                  : "hover:opacity-100 hover:text-[#000000] opacity-70"
              }  text-lg duration-500  cursor-pointer transition-all`}
              href="/pdfmaker"
            >
              PDF Maker
            </Link>
            <a
              className={`${
                pathname === `/film`
                  ? "text-[#000000] opacity-100"
                  : "hover:opacity-100 hover:text-[#000000] opacity-70"
              }  text-lg duration-500  cursor-pointer transition-all`}
              href="/film"
            >
              Films
            </a>
            <a
              className={`${
                pathname.includes("/news")
                  ? "text-[#000000] opacity-100"
                  : "hover:opacity-100 hover:text-[#000000] opacity-70"
              }  text-lg duration-500  cursor-pointer transition-all`}
              href="/news"
            >
              News
            </a>
            <p
              layout
              className="hover:text-[#000000] hover:opacity-100 text-lg duration-500 opacity-70 transition-all cursor-pointer"
              onClick={() => {
                setShowInfo(!showInfo);
              }}
            >
              Information
            </p>
          </motion.div>
          <AnimatePresence mode="popLayout">
            {showInfo && (
              <motion.div
                initial={{ opacity: 0, transformOrigin: "top" }}
                animate={{ opacity: 1, transformOrigin: "top" }}
                exit={{ opacity: 0, transformOrigin: "top" }}
                transition={{ type: "smooth" }}
                className="flex flex-col pl-5"
              >
                <a
                  className="hover:text-[#000000] hover:opacity-100 text-lg duration-500 opacity-70 transition-all"
                  href="/contact"
                >
                  <span>/ </span>Contact
                </a>
                <a
                  className="hover:text-[#000000] hover:opacity-100 text-lg duration-500 opacity-70 transition-all"
                  href="/biography"
                >
                  <span>/ </span>Biography
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="flex flex-row justify-between">
          <p className="text-xl select-none">
            <span
              className="cursor-pointer"
              onClick={() =>
                slider && swiperRef ? handlePrev(swiperRef, setImageNumber) : ""
              }
            >
              {"<"}
            </span>
            {`${imageNumber} of ${totalNumber}`}
            <span
              className="cursor-pointer"
              onClick={() =>
                slider && swiperRef ? handleNext(swiperRef, setImageNumber) : ""
              }
            >
              {">"}
            </span>
          </p>
          <div className="cursor-pointer" onClick={() => setSlider(!slider)}>
            {slider ? (
              <LayoutGrid color="#808080" />
            ) : (
              <Presentation color="#808080" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Siderbar;
