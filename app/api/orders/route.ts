import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

const prices: Record<string, number> = {
  shirts: 150,
  pants: 200,
  suits: 500,
  "shalwar-kameez": 300,
  dresses: 400,
  bedsheets: 300,
  curtains: 350,
  other: 250,
};

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      mobile,
      address,
      clothesType,
      quantity,
      pickupDate,
      pickupTime,
      deliveryDate,
      deliveryTime,
      specialInstructions,
      paymentMethod,
    } = body;

    if (
      !name ||
      !mobile ||
      !address ||
      !clothesType ||
      !quantity ||
      !pickupDate ||
      !pickupTime ||
      !deliveryDate ||
      !deliveryTime
    ) {
      return NextResponse.json(
        {
          error: "Please fill in all required fields.",
        },
        {
          status: 400,
        }
      );
    }

    const cleanClothesType = String(clothesType);
    const cleanQuantity = Number(quantity);

    if (!Number.isInteger(cleanQuantity) || cleanQuantity < 1) {
      return NextResponse.json(
        {
          error: "Quantity must be at least 1.",
        },
        {
          status: 400,
        }
      );
    }

    const pricePerItem = prices[cleanClothesType];

    if (!pricePerItem) {
      return NextResponse.json(
        {
          error: "Invalid clothes type.",
        },
        {
          status: 400,
        }
      );
    }

    const totalAmount = pricePerItem * cleanQuantity;

    const customer = await prisma.customer.create({
      data: {
        name: String(name),
        mobile: String(mobile),
        address: String(address),
      },
    });

    const orderNumber = `CC-${Date.now()}`;

    const pickupDateTime = new Date(
      `${pickupDate}T${pickupTime}`
    );

    const deliveryDateTime = new Date(
      `${deliveryDate}T${deliveryTime}`
    );

    if (
      Number.isNaN(pickupDateTime.getTime()) ||
      Number.isNaN(deliveryDateTime.getTime())
    ) {
      return NextResponse.json(
        {
          error: "Invalid pickup or delivery date/time.",
        },
        {
          status: 400,
        }
      );
    }

    const order = await prisma.order.create({
      data: {
        orderNumber,
        customerId: customer.id,

        clothesType: cleanClothesType,
        quantity: cleanQuantity,

        pickupDate: pickupDateTime,
        deliveryDate: deliveryDateTime,

        specialInstructions:
          specialInstructions
            ? String(specialInstructions)
            : null,

        paymentMethod: paymentMethod
          ? String(paymentMethod)
          : "COD",

        paymentStatus: "UNPAID",

        totalAmount,
      },
    });

    return NextResponse.json({
      success: true,

      orderNumber: order.orderNumber,

      pricePerItem,
      quantity: cleanQuantity,
      totalAmount,

      paymentStatus: order.paymentStatus,
    });
  } catch (error) {
    console.error("ORDER API ERROR:", error);

    return NextResponse.json(
      {
        error: "Failed to create order.",
        details:
          error instanceof Error
            ? error.message
            : "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}