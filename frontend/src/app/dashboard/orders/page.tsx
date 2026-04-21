import { getOrders } from "@/lib/api";
import OrdersTable from "@/components/dashboard/OrdersTable";

export default async function OrdersPage() {
  const orders = await getOrders(50);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-50">Orders</h1>
      <OrdersTable orders={orders} />
    </div>
  );
}
