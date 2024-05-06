"use client";

import React from "react";
import { urlFor } from "../../../utils/UrlBuilder";
import { PortableText } from "next-sanity";

const ContactPage = ({ contactData }) => {
  return (
    <div className="p-5 lg:p-10 flex flex-col overflow-y-scroll">
      <div className="flex flex-row gap-3 flex-wrap  ">
        {contactData.images &&
          contactData.images.map((img, index) => (
            <img
              key={index}
              className=" lg:h-[200px]"
              src={urlFor(img).url()}
            />
          ))}
      </div>
      <div className="mt-20 prose">
        <PortableText value={contactData.content} />
      </div>
    </div>
  );
};

export default ContactPage;
