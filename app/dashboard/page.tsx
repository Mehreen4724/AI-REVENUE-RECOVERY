import Sidebar from "@/components/sidebar/Sidebar";
import Navbar from "@/components/navbar/Navbar";
import StatCard from "@/components/cards/StatCard";
import ProblemCard from "@/components/problems/ProblemCard";
import AIRecommendation from "@/components/ai/AIRecommendation";
import AuthGuard from "@/components/auth/AuthGuard";
import { supabaseServer } from "@/lib/supabase/server";

export default async function DashboardPage() {
  // Get the demo store
  const { data: store } = await supabaseServer
    .from("stores")
    .select("*")
    .limit(1)
    .single();

  // Get orders for this store
  const { data: orders } = await supabaseServer
    .from("orders")
    .select("*")
    .eq("store_id", store?.id);

  // Get customers for this store
  const { data: customers } = await supabaseServer
    .from("customers")
    .select("*")
    .eq("store_id", store?.id);

  // Calculate real stats from database
  const totalRevenue = orders?.reduce((sum, o) => sum + Number(o.total_amount), 0) || 0;
  const totalOrders = orders?.length || 0;
  const totalCustomers = customers?.length || 0;
  const refundedOrders = orders?.filter((o) => o.status === "refunded").length || 0;
  const refundRate = totalOrders > 0 ? (refundedOrders / totalOrders) * 100 : 0;

  // Simple rule-based problem detection
  const detectedProblems: { title: string; severity: "HIGH" | "MEDIUM" | "LOW" }[] = [];

  if (refundRate > 15) {
    detectedProblems.push({
      title: `Refund rate is high (${refundRate.toFixed(1)}%)`,
      severity: "HIGH",
    });
  } else if (refundRate > 5) {
    detectedProblems.push({
      title: `Refund rate increased (${refundRate.toFixed(1)}%)`,
      severity: "MEDIUM",
    });
  }

  if (totalOrders < 10) {
    detectedProblems.push({
      title: `Low order volume (${totalOrders} orders)`,
      severity: "LOW",
    });
  }

  if (totalCustomers < 5) {
    detectedProblems.push({
      title: `Small customer base (${totalCustomers} customers)`,
      severity: "MEDIUM",
    });
  }

  return (
    <AuthGuard>
      <div className="flex">
        <Sidebar />
        <div className="flex-1 bg-gray-50 min-h-screen">
          <Navbar />
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900">
              AI Revenue Recovery Dashboard
            </h1>
            <p className="text-gray-500 mt-1">
              Welcome back 👋 — {store?.store_name || "No store found"}
            </p>

            <div className="flex gap-4 mt-6">
              <StatCard
                label="Revenue"
                value={`£${totalRevenue.toFixed(2)}`}
                change="12.5%"
                trend="up"
              />
              <StatCard label="Orders" value={String(totalOrders)} change="8.2%" trend="up" />
              <StatCard
                label="Customers"
                value={String(totalCustomers)}
                change="6.4%"
                trend="up"
              />
              <StatCard label="Refunds" value={String(refundedOrders)} change="4.1%" trend="down" />
            </div>

            <div className="mt-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                🚨 Problems Detected
              </h2>
              <div className="flex flex-col gap-3">
                {detectedProblems.length > 0 ? (
                  detectedProblems.map((problem, index) => (
                    <ProblemCard key={index} title={problem.title} severity={problem.severity} />
                  ))
                ) : (
                  <p className="text-sm text-gray-500">No problems detected 🎉</p>
                )}
              </div>
            </div>

            <AIRecommendation
              revenue={totalRevenue}
              orders={totalOrders}
              customers={totalCustomers}
              refundRate={refundRate}
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}