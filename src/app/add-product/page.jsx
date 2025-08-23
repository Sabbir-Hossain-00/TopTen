"use client";

import AddProductForm from "../components/AddProductForm/AddProductForm";
import { useSession, signIn } from "next-auth/react";
import { useEffect } from "react";

const AddProduct = () => {
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") {
      signIn(); // redirect to login page if not logged in
    }
  }, [status]);

  // if (status === "loading") {
  //   return (
  //     <div className="flex justify-center items-center h-[60vh]">
  //       <p className="text-gray-500">Loading...</p>
  //     </div>
  //   );
  // }

  if (!session) {
    return null; // will auto-redirect
  }

  return (
    <div className="pt-10 container mx-auto px-4">
      <AddProductForm />
    </div>
  );
};

export default AddProduct;
