import {React , useState }from "react";
import { HashLink } from 'react-router-hash-link';
import { NavLink } from "react-router-dom";

const Nav = () => {
  const [open, setOpen] = useState(false);
  const linkClass = ({ isActive }) =>
    `text-2xl font-medium transition ${isActive ? "text-red-500" : "text-white hover:text-red-500"
    }`;

  return (

    <nav className="absolute w-full z-20 justify-center flex items-center h-20 px-4 md:px-12 fixed">
       
       <NavLink to="/" className={linkClass}>
               <img src="Nav.png" alt="Logo" className="h-12"  />
       </NavLink>
      


      <div className="hidden absolute md:flex items-center gap-8">
        
          <HashLink smooth to="/home2#review" className="text-white {linkClass} text-2xl font-bold" >Leave a Review</HashLink>
          <NavLink to="/menu" className={linkClass}>View Menu</NavLink>
          <NavLink to="/reserve" className={linkClass}>Reserve a seat</NavLink>              
      </div>

      
      <button className="ml-auto  z-50 text-white text-2xl" onClick={() => setOpen(!open)}>
       {open ? "✕" : "☰"}
      </button>
       <div  className={`fixed top-0 right-0 h-full w-72 bg-[#4A1600] shadow-lg z-50
             transform transition-transform duration-300 ease-in-out
            ${open ? "translate-x-0" : "translate-x-full"}`}>
              <button className="absolute top-4 right-4 text-white text-3xl"
                 onClick={() => setOpen(false)} >
                      ✕
              </button>
        <div className="flex flex-col mt-10 font-ital lg:text-3xl text-2xl ">
          <NavLink
            to="/menu"
            className="px-6 py-4 text-white {linkClass}  hover:bg-white/10"
          >
            Menu
          </NavLink>

          <HashLink
            smooth
            to="/#about"
            className="{linkClass} px-6 py-4 text-white hover:bg-white/10"
          >
            About Us
          </HashLink>

          <HashLink
            smooth
            to="/home2#contact"
            className="px-6 py-4 text-white {linkClass} hover:bg-white/10"
          >
            Contact Us
          </HashLink>

          <HashLink
            smooth
            to="/home2#review"
            className="px-6 py-4 text-white {linkClass} hover:bg-white/10"
          >
            Leave a Review
          </HashLink>

          <NavLink
            smooth
            to="/#reservation"
            className="px-6 py-4 text-white hover:bg-white/10"
          >
            Book a Reservation
          </NavLink>

          <NavLink
            href="#survey"
            className="px-6 py-4 text-white hover:bg-white/10"
          >
            Fill an Online Survey
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Nav;