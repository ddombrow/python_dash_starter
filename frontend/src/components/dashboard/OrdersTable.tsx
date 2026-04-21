"use client";

import { cx } from "@/lib/utils";
import type { OrderRead } from "@/types/generated";

const STATUS_STYLE: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  processing: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  shipped: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
  delivered: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
};

export default function OrdersTable({ orders }: { orders: OrderRead[] }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-800">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-50">Recent Orders</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800">
              {["ID", "Customer", "Product", "Amount", "Status", "Date"].map((h) => (
                <th
                  key={h}
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="px-6 py-3 text-gray-500 dark:text-gray-400">#{order.id}</td>
                <td className="px-6 py-3 font-medium text-gray-900 dark:text-gray-50">
                  {order.customer_name}
                </td>
                <td className="px-6 py-3 text-gray-600 dark:text-gray-300">{order.product}</td>
                <td className="px-6 py-3 text-gray-900 dark:text-gray-50">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                  }).format(order.amount)}
                </td>
                <td className="px-6 py-3">
                  <span
                    className={cx(
                      "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
                      STATUS_STYLE[order.status] ?? "bg-gray-100 text-gray-700",
                    )}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-3 text-gray-500 dark:text-gray-400">
                  {new Date(order.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
