import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function PATCH(request: Request) {
  try {
    const body = await request.json();

    const orderNumber = String(
      body.orderNumber || ""
    ).trim();

    if (!orderNumber) {
      return NextResponse.json(
        {
          error: "Order number is required.",
        },
        { status: 400 }
      );
    }

    const order = await prisma.order.findUnique({
      where: {
        orderNumber,
      },
    });

    if (!order) {
      return NextResponse.json(
        {
          error: "Order not found.",
        },
        { status: 404 }
      );
    }

    if (order.status === "CANCELLED") {
      return NextResponse.json({
        success: true,
        message: "Order is already cancelled.",
        order,
      });
    }

    const updatedOrder = await prisma.$transaction(
      async (tx) => {
        const updated = await tx.order.update({
          where: {
            orderNumber,
          },
          data: {
            status: "CANCELLED",
          },
        });

        await tx.orderStatusHistory.create({
          data: {
            orderId: order.id,
            status: "CANCELLED",
          },
        });

        return updated;
      }
    );

    return NextResponse.json({
      success: true,
      message: "Order cancelled successfully.",
      order: updatedOrder,
    });
  } catch (error) {
    console.error(
      "CANCEL ORDER ERROR:",
      error
    );

    return NextResponse.json(
      {
        error: "Failed to cancel order.",
      },
      { status: 500 }
    );
  }
}