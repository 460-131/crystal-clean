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

    // Read request body
    const body = await request.json();

    const orderId = Number(body.orderId);

    const customerName = String(
      body.customerName || ""
    ).trim();

    const mobile = String(
      body.mobile || ""
    ).trim();

    const address = String(
      body.address || ""
    ).trim();

    const clothesType = String(
      body.clothesType || ""
    ).trim();

    const quantity = Number(body.quantity);

    const pickupDate = String(
      body.pickupDate || ""
    ).trim();

    const deliveryDate = String(
      body.deliveryDate || ""
    ).trim();

    const specialInstructions =
      body.specialInstructions
        ? String(body.specialInstructions).trim()
        : null;

    const paymentMethod = String(
      body.paymentMethod || ""
    ).trim();

    // Validate Order ID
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

    // Validate required fields
    if (
      !customerName ||
      !mobile ||
      !address ||
      !clothesType ||
      !pickupDate ||
      !deliveryDate ||
      !paymentMethod
    ) {
      return NextResponse.json(
        {
          error: "All required fields must be provided.",
        },
        {
          status: 400,
        }
      );
    }

    // Validate quantity
    if (
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      return NextResponse.json(
        {
          error: "Quantity must be a positive number.",
        },
        {
          status: 400,
        }
      );
    }

    // Check whether order exists
    const existingOrder =
      await prisma.order.findUnique({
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

    // Update customer information
    await prisma.customer.update({
      where: {
        id: existingOrder.customerId,
      },
      data: {
        name: customerName,
        mobile,
        address,
      },
    });

    // Calculate price per item from existing order
    const pricePerItem =
      quantity > 0
        ? existingOrder.totalAmount /
          existingOrder.quantity
        : 0;

    const totalAmount =
      Math.round(pricePerItem * quantity);

    // Update order
    const order =
      await prisma.order.update({
        where: {
          id: orderId,
        },
        data: {
          clothesType,
          quantity,
          totalAmount,
          pickupDate: new Date(pickupDate),
          deliveryDate: new Date(deliveryDate),
          specialInstructions,
          paymentMethod,
        },
        include: {
          customer: true,
        },
      });

    return NextResponse.json({
      success: true,
      message: "Order updated successfully.",
      order,
    });
  } catch (error) {
    console.error(
      "ADMIN UPDATE ORDER ERROR:",
      error
    );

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