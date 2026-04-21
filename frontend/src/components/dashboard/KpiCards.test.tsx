import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import KpiCards from "./KpiCards";
import type { DashboardSummary } from "@/types/generated";

const summary: DashboardSummary = {
  total_revenue: 12345.67,
  total_orders: 42,
  avg_order_value: 293.94,
  delivered_rate: 0.75,
  revenue_by_month: [],
  orders_by_status: {},
};

describe("KpiCards", () => {
  it("renders all four card titles", () => {
    render(<KpiCards summary={summary} />);
    expect(screen.getByText("Total Revenue")).toBeInTheDocument();
    expect(screen.getByText("Total Orders")).toBeInTheDocument();
    expect(screen.getByText("Avg Order Value")).toBeInTheDocument();
    expect(screen.getByText("Delivery Rate")).toBeInTheDocument();
  });

  it("formats total revenue as currency", () => {
    render(<KpiCards summary={summary} />);
    expect(screen.getByText("$12,346")).toBeInTheDocument();
  });

  it("displays total orders as a number", () => {
    render(<KpiCards summary={summary} />);
    expect(screen.getByText("42")).toBeInTheDocument();
  });

  it("converts delivered_rate to a percentage", () => {
    render(<KpiCards summary={summary} />);
    expect(screen.getByText("75%")).toBeInTheDocument();
  });
});
