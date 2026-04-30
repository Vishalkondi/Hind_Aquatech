import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, phone, message } = body;

    // ✅ Validation
    if (!name || !phone || !message) {
      return NextResponse.json(
        { success: false, error: "All fields are required" },
        { status: 400 }
      );
    }

    // ✅ Save to database
    const inquiry = await prisma.inquiry.create({
      data: {
        name,
        phone,
        message,
      },
    });

    // ✅ Optional: log for debugging
    console.log("New Inquiry:", inquiry);

    return NextResponse.json(
      {
        success: true,
        message: "Inquiry submitted successfully",
        data: inquiry,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong",
      },
      { status: 500 }
    );
  }
}