import dbConnect from "@/lib/dbConnect";
import { NextResponse } from "next/server";

// GET single  product details
export async function GET(id) {
  try {
    const productsCollection = dbConnect("products");
    const product = await productsCollection.findOne({id});

    return NextResponse.json({ success: true, product });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch products" },
      { status: 500 }
    );
  }
}