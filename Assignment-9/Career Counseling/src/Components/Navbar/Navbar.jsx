// import React, { useContext } from "react";
// import { AuthContext } from "../AuthProvider/AuthProvider";
// import { NavLink, useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

// const Navbar = () => {
//   const { user, logOut } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const handlelogOut = () => {
//     toast.success('logout Sucessfully!',{
//       position:'top-center',
//       autoClose:1200
//     })
//     logOut();
//     navigate("/login");
//   };
//   return (
//     <>
//       <div className="navbar  backdrop-blur-lg  sticky top-0 z-50 shadow-md">
//         <div className="navbar-start">
//           <div className="dropdown">
//             <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-5 w-5"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M4 6h16M4 12h8m-8 6h16"
//                 />
//               </svg>
//             </div>
//             <ul
//               tabIndex={0}
//               className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-35 p-2 shadow"
//             >
//               {/* for responsive */}
//               <NavLink to={"/"} className="font-bold ">
//                 Home
//               </NavLink>
//               <NavLink to={"/service"} className="font-bold ">
//                 Service
//               </NavLink>
//               <NavLink to={"/contract"} className="font-bold ">
//                 ContractUs
//               </NavLink>
//               {user && (
//                 <NavLink to={"/profile"} className="font-bold ">
//                   Profile
//                 </NavLink>
//               )}
//             </ul>
//           </div>
//           <a className="btn font-serif btn-ghost font-bold text-xl hidden md:block">
//             Career Counseling
//           </a>
//         </div>
//         <div className="navbar-center hidden lg:flex">
//           <ul className="menu menu-horizontal px-4">
//             <NavLink to={"/"} className="font-bold mr-3">
//               Home
//             </NavLink>
//             <NavLink to={"/service"} className="font-bold mr-3">
//               Service
//             </NavLink>
//             <NavLink to={"/contract"} className="font-bold mr-3">
//                 ContractUs
//               </NavLink>
//             {user && (
//               <NavLink to={"/profile"} className="font-bold ">
//                 Profile
//               </NavLink>
//             )}
//           </ul>
//         </div>
//         <div className="navbar-end">
//           <div className="flex items-center gap-2">
//             <div>
//               {user && user.email ? (
//                 <>
//                   <div className="relative group">
//                     <img
//                       className="w-[60px] rounded-full"
//                       src={user.photoURL}
//                       alt={user.displayName}
//                     />
//                     <div className="absolute w-[100px] text-center bottom-[-40px] left-1/2 transform -translate-x-1/2  bg-gray-800 text-white text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
//                       <span className="w-[100px]"> {user.displayName} </span>
//                     </div>
//                   </div>
//                 </>
//               ) : (
//                 <img src={user} alt="" />
//               )}
//             </div>
//             {user && user.email ? (
//               <button
//                 onClick={handlelogOut}
//                 className="btn border-none"
//               >
//                 {" "}
//                 Log Out
//               </button>
//             ) : (
//               <NavLink to={"/login"} className="btn border-none">
//                 Login
//               </NavLink>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Navbar;
import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import "react-tooltip/dist/react-tooltip.css";
import { Tooltip } from "react-tooltip";
import logo from "../../assets/logo.png";
import AuthContext from "../../context/AuthContext/AuthContext";

// import AuthContext from '../../context/AuthContext/AuthProvider'

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        console.log("sucessfully  sign  out");
      })

      .catch((error) => {
        console.log("failed sign  out");
      });
  };

  const links = (
    <>
      <li className="p-3">
        <NavLink to="/">Home</NavLink>
      </li>
      <li className="p-3">
        <NavLink to="/allVolunteer">All volunteer Need posts</NavLink>
      </li>
      <li className="p-3">
        <NavLink to="/profile">My Profile </NavLink>
      </li>
    </>
  );
  return (
    <div className="navbar bg-base-100">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="⁦http://www.w3.org/2000/svg⁩"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">
          <img className="w-12" src={logo} alt="" />
          <h3 className="text-3xl">volunteer management</h3>
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      <div className="navbar-end">
        {user?.email ? (
          <>
            <div className="relative group">
              <a>
                <img
                  className="w-[50px] rounded-full cursor-pointer"
                  src={user.photoURL}
                  alt=""
                />
              </a>
              <div className="absolute hidden group-hover:flex flex-col items-center gap-2 top-full mt-2 bg-white p-2 rounded shadow-lg border w-[200px]">
  <span className="text-sm text-gray-700 text-center">
    {user.displayName}
  </span>
  <button
    onClick={handleSignOut}
    className="btn btn-sm btn-error"
  >
    Sign out
  </button>
</div>
            </div>
          </>
        ) : (
          <>
            <Link to="/signin">
              <button className="btn p-3">Signin</button>
            </Link>
          </>
        )}
      </div>

      <Tooltip id="my-tooltip" />
    </div>
  );
};

export default Navbar;
