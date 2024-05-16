"use client";

import React from "react";
import { urlFor } from "../../../utils/UrlBuilder";
import { PortableText } from "next-sanity";
import { portableTextComponents } from "../../../utils/portableTextConfig";

const ContactPage = ({ contactData }) => {
  return (
    <div className="p-5 sm:p-5 w-screen lg:p-0 lg:pt-3 lg:pl-2 flex flex-col overflow-y-scroll">
      <div className="flex w-full flex-row gap-3 flex-wrap  ">
        {contactData.images &&
          contactData.images.map((img, index) => (
            <img
              key={index}
              className=" lg:h-[200px]"
              src={urlFor(img).url()}
            />
          ))}
      </div>
      <div className="prose min-w-[80vw] mt-20 prose-p:!text-[#101010]">
        <PortableText components={portableTextComponents} value={contactData.content} />
      </div>
    </div>
  );
};

export default ContactPage;
