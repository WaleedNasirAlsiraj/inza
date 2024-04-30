"use client";

import {PageTransition} from "next-page-transitions";
import React from "react";

const Template = ({ children }) => {
  return (
    <PageTransition timeout={1000} classNames="page-transition">
      <div>{children}</div>
    </PageTransition>
  );
};

export default Template;
