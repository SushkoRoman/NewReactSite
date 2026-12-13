import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import OrderSuccess from "../components/CartDrawer/OrderSuccess/OrderSuccess";

vi.mock("../components/storefront.module.css", () => ({ default: {} }));

describe("OrderSuccess", () => {
  it("відображає галочку ✓", () => {
    render(<OrderSuccess orderTotal={5600} onClose={() => {}} />);
    expect(screen.getByText("✓")).toBeInTheDocument();
  });

  it("відображає текст подяки", () => {
    render(<OrderSuccess orderTotal={5600} onClose={() => {}} />);
    expect(screen.getByText("Дякуємо за замовлення")).toBeInTheDocument();
  });

  it("відображає суму замовлення", () => {
    render(<OrderSuccess orderTotal={5600} onClose={() => {}} />);

    expect(screen.getByText(/₴/)).toBeInTheDocument();
  });

  it("кнопка закрити викликає onClose", () => {
    const handleClose = vi.fn();
    render(<OrderSuccess orderTotal={5600} onClose={handleClose} />);
    fireEvent.click(screen.getByText("Продовжити покупки"));
    expect(handleClose).toHaveBeenCalledOnce();
  });
});
