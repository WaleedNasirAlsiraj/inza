// portableTextConfig.js
import React from "react";

// Custom link component
const CustomLink = ({ value, children }) => {
  return (
    <a href={value.href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
};

// Define the components object for PortableText
export const portableTextComponents = {
  marks: {
    link: CustomLink, // Use CustomLink for all link marks
  },
};
