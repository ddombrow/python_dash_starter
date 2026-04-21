"use client";

import type { DashboardSummary } from "@/types/generated";
import { cx } from "@/lib/utils";

function fmt(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

function Card({
  title,
  value,
  delta,
}: {
  title: string;
  value: string;
  delta?: { label: string; positive: boolean };
}) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
      <p className="mt-2 text-3xl font-semibold text-gray-900 dark:text-gray-50">{value}</p>
      {delta && (
        <span
          className={cx(
            "mt-2 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
            delta.positive
              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
              : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
          )}
        >
          {delta.label}
        </span>
      )}
    </div>
  );
}

export default function KpiCards({ summary }: { summary: DashboardSummary }) {
  const deliveredPct = Math.round(summary.delivered_rate * 100);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card
        title="Total Revenue"
        value={fmt(summary.total_revenue)}
        delta={{ label: "vs last period", positive: true }}
      />
      <Card
        title="Total Orders"
        value={summary.total_orders.toLocaleString()}
        delta={{ label: "vs last period", positive: true }}
      />
      <Card title="Avg Order Value" value={fmt(summary.avg_order_value)} />
      <Card title="Delivery Rate" value={`${deliveredPct}%`} />
    </div>
  );
}
