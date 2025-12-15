import React from "react";
import CtfCard from "../components/CtfCard";

const CtfPage = () => {
  const handleClick = () => {
    console.log("Register button clicked");
  };
  return (
    <div>
      <h1 class="font-bold p-2">Aurora CTF</h1>
      <div class="flex p-1">
        <CtfCard
          topic="Web"
          difficulty="Easy"
          title="Aurora Login Bypass"
          solves={342}
          success={92}
        />
        <CtfCard
          topic="Crypto"
          difficulty="Medium"
          title="Aurora Cipher"
          solves={210}
          success={75}
        />
        <CtfCard
          topic="Forensics"
          difficulty="Hard"
          title="Aurora Memory Analysis"
          solves={98}
          success={60}
        />
        
      </div>

      <div className="flex items-center justify-between p-3">
        <h2 className="text-lg font-semibold ">Prize Pool: xxxxx</h2>

        <button
          onClick={handleClick}
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 transition"
        >
          Register
        </button>
      </div>
    </div>
  );
};

export default CtfPage;
