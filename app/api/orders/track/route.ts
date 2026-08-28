import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const orderNumber = String(
      body.orderNumber || ""
    ).trim();

    const mobile = String(
      body.mobile || ""
    ).trim();

    // Validate input
    if (!orderNumber || !mobile) {
      return NextResponse.json(
        {
          error:
            "Order ID and mobile number are required.",
        },
        {
          status: 400,
        }
      );
    }

    // Find order + customer + status history
    const order = await prisma.order.findUnique({
      where: {
        orderNumber,
      },
      include: {
        customer: true,

        statusHistory: {
          orderBy: {
            changedAt: "asc",
          },
        },
      },
    });

    // Order not found
    if (!order) {
      return NextResponse.json(
        {
          error:
            "Order not found. Please check your Order ID.",
        },
        {
          status: 404,
        }
      );
    }

    // Verify mobile number
    if (order.customer.mobile !== mobile) {
      return NextResponse.json(
        {
          error:
            "Order ID or mobile number is incorrect.",
        },
        {
          status: 401,
        }
      );
    }

    // Calculate price per item
    const pricePerItem =
      order.quantity > 0
        ? Math.round(
            Number(order.totalAmount) /
              order.quantity
          )
        : 0;

    return NextResponse.json(
      {
        success: true,

        order: {
          orderNumber:
            order.orderNumber,

          clothesType:
            order.clothesType,

          quantity:
            order.quantity,

          pricePerItem,

          totalAmount:
            Number(order.totalAmount),

          pickupDate:
            order.pickupDate,

          deliveryDate:
            order.deliveryDate,

          specialInstructions:
            order.specialInstructions,

          paymentMethod:
            order.paymentMethod,

          paymentStatus:
            order.paymentStatus,

          status:
            order.status,

          // Customer information
          customer: {
            name:
              order.customer.name,

            mobile:
              order.customer.mobile,

            address:
              order.customer.address,
          },

          // Status timeline
          statusHistory:
            order.statusHistory.map(
              (history) => ({
                status:
                  history.status,

                changedAt:
                  history.changedAt,
              })
            ),
        },
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "TRACK ORDER ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Failed to track order.",
      },
      {
        status: 500,
      }
    );
  }
}