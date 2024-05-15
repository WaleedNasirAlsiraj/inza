import React from "react";
import Siderbar from "../Sidebar/Siderbar";
import ContactPage from "./ContactPage";

const ContactApp = ({ contactData }) => {
  return (
    <div className="h-[100svh] w-full overflow-hidden flex flex-col lg:flex-row xl:flex-row  lg:gap-5 ">
      <Siderbar />
      <ContactPage contactData={contactData} />
    </div>
  );
};

export default ContactApp;
