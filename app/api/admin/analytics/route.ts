import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { isAdminAuthenticated } from "@/app/lib/admin-auth";

export async function GET() {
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

    // Get all orders
    const orders = await prisma.order.findMany({
      orderBy: {
        createdAt: "desc",
      },
      include: {
        customer: true,
      },
    });

    // Basic order statistics
    const totalOrders = orders.length;

    const pendingOrders = orders.filter(
      (order) => order.status === "PENDING"
    ).length;

    const pickupOrders = orders.filter(
      (order) => order.status === "PICKUP"
    ).length;

    const washingOrders = orders.filter(
      (order) => order.status === "WASHING"
    ).length;

    const readyOrders = orders.filter(
      (order) => order.status === "READY"
    ).length;

    const outForDeliveryOrders = orders.filter(
      (order) => order.status === "OUT_FOR_DELIVERY"
    ).length;

    const deliveredOrders = orders.filter(
      (order) => order.status === "DELIVERED"
    ).length;

    // Revenue
    const totalRevenue = orders.reduce(
      (total, order) => {
        return total + Number(order.totalAmount || 0);
      },
      0
    );

    const paidRevenue = orders
      .filter(
        (order) =>
          String(order.paymentStatus).toUpperCase() === "PAID"
      )
      .reduce(
        (total, order) =>
          total + Number(order.totalAmount || 0),
        0
      );

    const pendingRevenue = orders
      .filter(
        (order) =>
          String(order.paymentStatus).toUpperCase() !== "PAID"
      )
      .reduce(
        (total, order) =>
          total + Number(order.totalAmount || 0),
        0
      );

    // Unique customers
    const customerIds = new Set(
      orders.map((order) => String(order.customerId))
    );

    const totalCustomers = customerIds.size;

    // Recent orders
    const recentOrders = orders.slice(0, 10).map((order) => ({
      id: order.id,
      orderNumber: order.orderNumber,
      customerName: order.customer.name,
      mobile: order.customer.mobile,
      clothesType: order.clothesType,
      quantity: order.quantity,
      totalAmount: order.totalAmount,
      paymentStatus: order.paymentStatus,
      status: order.status,
      createdAt: order.createdAt,
    }));

    return NextResponse.json({
      success: true,

      analytics: {
        orders: {
          total: totalOrders,
          pending: pendingOrders,
          pickup: pickupOrders,
          washing: washingOrders,
          ready: readyOrders,
          outForDelivery: outForDeliveryOrders,
          delivered: deliveredOrders,
        },

        revenue: {
          total: totalRevenue,
          paid: paidRevenue,
          pending: pendingRevenue,
        },

        customers: {
          total: totalCustomers,
        },

        recentOrders,
      },
    });
  } catch (error) {
    console.error(
      "ADMIN ANALYTICS ERROR:",
      error
    );

    return NextResponse.json(
      {
        error: "Failed to load analytics.",
      },
      {
        status: 500,
      }
    );
  }
}