"use client";

import { supabase } from "@/lib/supabase/client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type OrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

type Order = {
  id: string;
  customer_name: string;
  customer_email: string;
  address: string;
  city: string;
  phone: string;
  items: OrderItem[];
  total_amount: number;
  status: string;
  created_at: string;
};

export default function OrderReceiptPage() {
  const params = useParams();
  const orderId = params.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      const { data, error: fetchError } = await supabase
        .from("orders")
        .select("*")
        .eq("id", orderId)
        .single();

      if (fetchError) {
        setError("Order nahi mila.");
      } else {
        setOrder(data as Order);
      }
      setLoading(false);
    };

    if (orderId) fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading order...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-lg shadow-sm p-10 text-center max-w-md">
          <h1 className="text-xl font-bold text-gray-900 mb-2">Order Not Found</h1>
          <p className="text-gray-500 mb-6">{error}</p>
          <Link
            href="/store"
            className="inline-block bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-md text-sm font-semibold transition"
          >
            Back to Store
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="text-center mb-6">
            <div className="text-5xl mb-3">✅</div>
            <h1 className="text-2xl font-bold text-gray-900">Order Confirmed</h1>
            <p className="text-gray-500 text-sm mt-1">
              Order ID: <span className="font-mono">{order.id}</span>
            </p>
          </div>

          <div className="border-t pt-4 mb-4">
            <h2 className="font-semibold text-gray-900 mb-2">Customer Details</h2>
            <p className="text-sm text-gray-600">{order.customer_name}</p>
            <p className="text-sm text-gray-600">{order.customer_email}</p>
            <p className="text-sm text-gray-600">
              {order.address}, {order.city}
            </p>
            <p className="text-sm text-gray-600">{order.phone}</p>
          </div>

          <div className="border-t pt-4 mb-4">
            <h2 className="font-semibold text-gray-900 mb-3">Items</h2>
            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-gray-700">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="text-gray-900 font-medium">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t pt-4 flex justify-between items-center">
            <span className="font-semibold text-gray-900">Total</span>
            <span className="font-bold text-teal-600 text-lg">
              ${Number(order.total_amount).toFixed(2)}
            </span>
          </div>

          <div className="border-t pt-4 mt-4 flex items-center justify-between">
            <span className="text-sm text-gray-500">
              Status:{" "}
              <span className="capitalize font-medium text-gray-700">
                {order.status}
              </span>
            </span>
            <span className="text-sm text-gray-400">
              {new Date(order.created_at).toLocaleDateString()}
            </span>
          </div>

          <div className="text-center mt-6">
            <Link
              href="/store"
              className="inline-block bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-md text-sm font-semibold transition"
            >
              Back to Store
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}