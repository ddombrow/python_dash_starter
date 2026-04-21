import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import OrdersTable from "./OrdersTable";
import type { OrderRead } from "@/types/generated";

const orders: OrderRead[] = [
  {
    id: 1,
    customer_name: "Acme Corp",
    product: "Widget",
    amount: 99.99,
    status: "delivered",
    created_at: "2025-01-15T10:00:00",
  },
  {
    id: 2,
    customer_name: "Globex",
    product: "Gadget",
    amount: 249.0,
    status: "pending",
    created_at: "2025-02-20T14:30:00",
  },
];

describe("OrdersTable", () => {
  it("renders column headers", () => {
    render(<OrdersTable orders={orders} />);
    expect(screen.getByText("Customer")).toBeInTheDocument();
    expect(screen.getByText("Product")).toBeInTheDocument();
    expect(screen.getByText("Amount")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
  });

  it("renders a row for each order", () => {
    render(<OrdersTable orders={orders} />);
    expect(screen.getByText("Acme Corp")).toBeInTheDocument();
    expect(screen.getByText("Globex")).toBeInTheDocument();
  });

  it("formats amount as currency", () => {
    render(<OrdersTable orders={orders} />);
    expect(screen.getByText("$99.99")).toBeInTheDocument();
  });

  it("renders status badges", () => {
    render(<OrdersTable orders={orders} />);
    expect(screen.getByText("delivered")).toBeInTheDocument();
    expect(screen.getByText("pending")).toBeInTheDocument();
  });

  it("renders empty table without errors", () => {
    render(<OrdersTable orders={[]} />);
    expect(screen.getByText("Recent Orders")).toBeInTheDocument();
  });
});
