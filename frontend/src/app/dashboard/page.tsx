import { getSummary, getOrders } from "@/lib/api";
import KpiCards from "@/components/dashboard/KpiCards";
import RevenueChart from "@/components/dashboard/RevenueChart";
import OrdersByStatus from "@/components/dashboard/OrdersByStatus";
import OrdersTable from "@/components/dashboard/OrdersTable";

export default async function DashboardPage() {
  const [summary, orders] = await Promise.all([getSummary(), getOrders(10)]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>

      <KpiCards summary={summary} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <RevenueChart data={summary.revenue_by_month} />
        </div>
        <div className="lg:col-span-2">
          <OrdersByStatus data={summary.orders_by_status} />
        </div>
      </div>

      <OrdersTable orders={orders} />
    </div>
  );
}
