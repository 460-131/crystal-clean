import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { isAdminAuthenticated } from "@/app/lib/admin-auth";

export async function PATCH(request: Request) {
  try {
    // Check admin authentication
    const authenticated = await isAdminAuthenticated();

    if (!authenticated) {
      return NextResponse.json(
        {
          error: "Unauthorized. Admin login required.",
        },
        {
          status: 401,
        }
      );
    }

    const body = await request.json();

    const orderId = Number(body.orderId);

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

    const existingOrder = await prisma.order.findUnique({
      where: {
        id: orderId,
      },
      include: {
        customer: true,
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

    const customerName = String(body.customerName || "").trim();
    const mobile = String(body.mobile || "").trim();
    const address = String(body.address || "").trim();

    const clothesType = String(body.clothesType || "").trim();

    const quantity = Number(body.quantity);

    const pickupDate = new Date(body.pickupDate);
    const deliveryDate = new Date(body.deliveryDate);

    const specialInstructions =
      body.specialInstructions
        ? String(body.specialInstructions).trim()
        : null;

    if (!customerName || !mobile || !address) {
      return NextResponse.json(
        {
          error: "Customer name, mobile and address are required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!clothesType) {
      return NextResponse.json(
        {
          error: "Clothes type is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
      return NextResponse.json(
        {
          error: "Quantity must be a positive number.",
        },
        {
          status: 400,
        }
      );
    }

    if (Number.isNaN(pickupDate.getTime())) {
      return NextResponse.json(
        {
          error: "Invalid pickup date.",
        },
        {
          status: 400,
        }
      );
    }

    if (Number.isNaN(deliveryDate.getTime())) {
      return NextResponse.json(
        {
          error: "Invalid delivery date.",
        },
        {
          status: 400,
        }
      );
    }

    const updatedOrder = await prisma.order.update({
      where: {
        id: orderId,
      },
      data: {
        clothesType,
        quantity,
        pickupDate,
        deliveryDate,
        specialInstructions,

        customer: {
          update: {
            name: customerName,
            mobile,
            address,
          },
        },
      },
      include: {
        customer: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Order updated successfully.",
      order: updatedOrder,
    });
  } catch (error) {
    console.error("ADMIN EDIT ORDER ERROR:", error);

    return NextResponse.json(
      {
        error: "Failed to update order.",
      },
      {
        status: 500,
      }
    );
  }
}