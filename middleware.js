// // middleware.js
// import { getToken } from "next-auth/jwt";
// import { NextResponse } from "next/server";

// export async function middleware(req) {
//   const url = req.nextUrl.clone();

//   // Protect /add-product page
//   if (url.pathname.startsWith("/add-product")) {
//     // Get the user's token (session)
//     const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

//     // If not logged in, redirect to login page
//     if (!token) {
//       url.pathname = "/login"; // your login page
//       return NextResponse.redirect(url);
//     }

//     // Optional: Only allow admin users
//     // if (token.role !== "admin") {
//     //   url.pathname = "/unauthorized"; // page showing access denied
//     //   return NextResponse.redirect(url);
//     // }
//   }

//   return NextResponse.next();
// }

// // Specify which routes middleware should run on
// export const config = {
//   matcher: ["/add-product/:path*"], // protects /add-product and any subroutes
// };
