import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const FindUs = () => {
  return (
    <div>
      <h3 className="font-bold">Find Us On</h3>
      <div>
        <div className="join join-vertical w-full">
          <button className="btn bg-base-100 join-item justify-start"><FaFacebook></FaFacebook> Facebook</button>
          <button className="btn bg-base-100 join-item justify-start"><FaTwitter></FaTwitter>X</button>
          <button className="btn bg-base-100 join-item justify-start"><FaInstagram> justify-start</FaInstagram>Instragram</button>
        </div>
      </div>
    </div>
  );
};

export default FindUs;
