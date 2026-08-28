import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

const allowedStatuses = [
  "PENDING",
  "PICKUP",
  "CLEANING",
  "READY",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
];

export async function PATCH(
  request: Request
) {
  try {
    const body = await request.json();

    const orderId = Number(body.orderId);
    const status = String(
      body.status || ""
    ).trim();

    if (!orderId || !status) {
      return NextResponse.json(
        {
          error:
            "Order ID and status are required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!allowedStatuses.includes(status)) {
      return NextResponse.json(
        {
          error: "Invalid order status.",
        },
        {
          status: 400,
        }
      );
    }

    const existingOrder =
      await prisma.order.findUnique({
        where: {
          id: orderId,
        },
      });

    if (!existingOrder) {
      return NextResponse.json(
        {
          error: "Order not found.",
        },
        {
          status: 404,
        }
      );
    }

    if (existingOrder.status === status) {
      return NextResponse.json({
        success: true,
        message: "Order is already at this status.",
        order: existingOrder,
      });
    }

    const result =
      await prisma.$transaction(
        async (tx) => {
          const order =
            await tx.order.update({
              where: {
                id: orderId,
              },
              data: {
                status,
              },
            });

          const history =
            await tx.orderStatusHistory.create({
              data: {
                orderId,
                status,
              },
            });

          return {
            order,
            history,
          };
        }
      );

    return NextResponse.json(
      {
        success: true,
        message:
          "Order status updated successfully.",
        order: result.order,
        history: result.history,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "UPDATE ORDER STATUS ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Failed to update order status.",
      },
      {
        status: 500,
      }
    );
  }
}