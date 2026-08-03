import React from "react";
import { assets } from "../assets/assets";

const Navbar = () => {
    const {aTocken} = useContext(AdminContext)
  return (
    <div className="flex justify-between items-center px-4 sm:px-10 border-b bg-white">
      <div className="flex items-center gap-2">
        <img src={assets.admin_logo} alt="" />
        <p>{aTocken ? 'Admin' : 'Doctor'}</p>
      </div>
      <button>Logout</button>
    </div>
  );
};

export default Navbar;