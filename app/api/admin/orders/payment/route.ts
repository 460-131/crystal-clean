import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { isAdminAuthenticated } from "@/app/lib/admin-auth";

const allowedPaymentStatuses = [
  "PENDING",
  "PAID",
  "FAILED",
  "REFUNDED",
];

export async function PATCH(request: Request) {
  try {
    // Check admin authentication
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

    // Read request body
    const body = await request.json();

    const orderId = Number(body.orderId);

    const paymentStatus = String(
      body.paymentStatus || ""
    ).trim();

    // Validate order ID
    if (!orderId || Number.isNaN(orderId)) {
      return NextResponse.json(
        {
          error: "Valid Order ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    // Validate payment status
    if (!paymentStatus) {
      return NextResponse.json(
        {
          error:
            "Payment status is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !allowedPaymentStatuses.includes(
        paymentStatus
      )
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid payment status.",
        },
        {
          status: 400,
        }
      );
    }

    // Check that the order exists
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

    // Update payment status
    const order =
      await prisma.order.update({
        where: {
          id: orderId,
        },
        data: {
          paymentStatus,
        },
        include: {
          customer: true,
        },
      });

    return NextResponse.json({
      success: true,
      message:
        "Payment status updated successfully.",
      order,
    });
  } catch (error) {
    console.error(
      "FAILED TO UPDATE PAYMENT STATUS:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Failed to update payment status.",
      },
      {
        status: 500,
      }
    );
  }
}