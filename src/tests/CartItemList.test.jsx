import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import CartItemList from "../components/CartDrawer/CartItemList/CartItemList";

vi.mock("../components/storefront.module.css", () => ({ default: {} }));

const fakeCart = [
  {
    id: 1,
    title: "Крісло Royal Velvet",
    price: 5600,
    image: "https://example.com/chair.jpg",
  },
];

describe("CartItemList", () => {
  it("показує 'Кошик порожній' коли cart = []", () => {
    render(
      <CartItemList
        cart={[]}
        onRemove={() => {}}
        total={0}
        onGoToCheckout={() => {}}
        onClose={() => {}}
      />,
    );
    expect(screen.getByText("Кошик порожній")).toBeInTheDocument();
  });

  it("відображає назву товару в кошику", () => {
    render(
      <CartItemList
        cart={fakeCart}
        onRemove={() => {}}
        total={5600}
        onGoToCheckout={() => {}}
        onClose={() => {}}
      />,
    );
    expect(screen.getByText("Крісло Royal Velvet")).toBeInTheDocument();
  });

  it("відображає загальну суму", () => {
    render(
      <CartItemList
        cart={fakeCart}
        onRemove={() => {}}
        total={5600}
        onGoToCheckout={() => {}}
        onClose={() => {}}
      />,
    );
    expect(screen.getByText("Разом:")).toBeInTheDocument();
  });

  it("кнопка Видалити викликає onRemove з id товару", () => {
    const handleRemove = vi.fn();
    render(
      <CartItemList
        cart={fakeCart}
        onRemove={handleRemove}
        total={5600}
        onGoToCheckout={() => {}}
        onClose={() => {}}
      />,
    );
    fireEvent.click(screen.getByText("Видалити"));
    expect(handleRemove).toHaveBeenCalledWith(1);
  });
});
