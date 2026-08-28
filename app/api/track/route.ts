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

/*
|--------------------------------------------------------------------------
| POST /api/track
|--------------------------------------------------------------------------
| Customer order tracking
| Requires:
| {
|   orderNumber: string,
|   mobile: string
| }
*/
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

    // Verify customer's mobile number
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

          customer: {
            name:
              order.customer.name,

            mobile:
              order.customer.mobile,

            address:
              order.customer.address,
          },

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


/*
|--------------------------------------------------------------------------
| PATCH /api/track
|--------------------------------------------------------------------------
| Admin/order status update
| Requires:
| {
|   orderNumber: string,
|   status: string
| }
*/
export async function PATCH(request: Request) {
  try {
    const body = await request.json();

    const orderNumber = String(
      body.orderNumber || ""
    ).trim();

    const status = String(
      body.status || ""
    ).trim();

    // Validate input
    if (!orderNumber || !status) {
      return NextResponse.json(
        {
          error:
            "Order number and status are required.",
        },
        {
          status: 400,
        }
      );
    }

    // Validate status
    if (!allowedStatuses.includes(status)) {
      return NextResponse.json(
        {
          error:
            "Invalid order status.",
        },
        {
          status: 400,
        }
      );
    }

    // Find order
    const order = await prisma.order.findUnique({
      where: {
        orderNumber,
      },
    });

    if (!order) {
      return NextResponse.json(
        {
          error:
            "Order not found.",
        },
        {
          status: 404,
        }
      );
    }

    // Nothing to change
    if (order.status === status) {
      return NextResponse.json({
        success: true,

        message:
          "Order is already in this status.",

        order,
      });
    }

    // Update order + create history
    const updatedOrder =
      await prisma.$transaction(
        async (tx) => {
          const updated =
            await tx.order.update({
              where: {
                orderNumber,
              },

              data: {
                status,
              },
            });

          await tx.orderStatusHistory.create({
            data: {
              orderId:
                order.id,

              status,
            },
          });

          return updated;
        }
      );

    return NextResponse.json({
      success: true,

      message:
        "Order status updated successfully.",

      order: updatedOrder,
    });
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