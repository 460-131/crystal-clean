import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: {
        customer: true,
        statusHistory: {
          orderBy: {
            changedAt: "asc",
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error(
      "GET ADMIN ORDERS ERROR:",
      error
    );

    return NextResponse.json(
      {
        error: "Failed to load orders.",
      },
      { status: 500 }
    );
  }
}