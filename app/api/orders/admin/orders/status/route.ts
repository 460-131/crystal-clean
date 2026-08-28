import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { isAdminAuthenticated } from "@/app/lib/admin-auth";

const allowedStatuses = [
  "PENDING",
  "PICKUP",
  "WASHING",
  "READY",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
];

export async function PATCH(request: Request) {
  const authenticated =
    await isAdminAuthenticated();

  if (!authenticated) {
    return NextResponse.json(
      {
        error:
          "Unauthorized. Admin login required.",
      },
      {
        status: 401,
      }
    );
  }

  try {
    const body = await request.json();

    const { orderId, status } = body;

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

    const order = await prisma.order.update({
      where: {
        id: Number(orderId),
      },
      data: {
        status,
      },
    });

    return NextResponse.json({
      success: true,
      order,
    });
  } catch (error) {
    console.error(
      "Failed to update order status:",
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