"use client"
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";

export const Navbar = () => {
  const session = useSession();
  const links = (
    <>
      <li>
        <Link href="/">Home</Link>
      </li>
      <li>
        <Link href="/all-products">Products</Link>
      </li>
      <li>
        <Link href="/add-product">Add Product</Link>
      </li>
    </>
  );
  // if(session.status === "loading"){
  //   return <p>Loading...</p>
  // }
  return (
    <nav className="bg-base-100 shadow-sm">
      <div className="navbar container mx-auto px-3 ">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <Link href="/" className=" text-2xl font-bold">TopTen</Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          {
            session.status === "authenticated" ? <button onClick={()=>signOut()} className="btn border-none bg-amber-500 rounded-lg ">Logout</button> : <Link href="/login" className="btn border-none bg-amber-500 rounded-lg">Login</Link>
          }
        </div>
      </div>
    </nav>
  );
};
