import dbConnect from "@/lib/dbConnect";
import { NextResponse } from "next/server"; 


// POST (already there for adding product)
export async function POST(req) {
  try {
    const body = await req.json();
    const productsCollection = dbConnect("products");

    // insert product into MongoDB
    const result = await productsCollection.insertOne(body);

    return NextResponse.json({
      success: true,
      message: "Product added successfully!",
      insertedId: result.insertedId,
    });
  } catch (error) {
    console.error("Error adding product:", error);
    return NextResponse.json(
      { success: false, message: "Failed to add product" },
      { status: 500 }
    );
  }
}

// GET all products
export async function GET() {
  try {
    const productsCollection = dbConnect("products");
    const products = await productsCollection.find().toArray();

    return NextResponse.json({ success: true, products });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

