import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { fireEvent } from "@testing-library/react";
import ProductCard from "../components/ProductCard/ProductCard";

vi.mock("../components/storefront.module.css", () => ({ default: {} }));

const fakeProduct = {
  id: 1,
  title: "Крісло Royal Velvet",
  price: 5600,
  image: "https://example.com/chair.jpg",
  category: "Вітальня",
};

describe("ProductCard", () => {
  it("відображає назву товару", () => {
    render(
      <ProductCard
        product={fakeProduct}
        inCart={false}
        onAddToCart={() => {}}
      />,
    );
    expect(screen.getByText("Крісло Royal Velvet")).toBeInTheDocument();
  });

  it("відображає ціну з символом ₴", () => {
    render(
      <ProductCard
        product={fakeProduct}
        inCart={false}
        onAddToCart={() => {}}
      />,
    );
    expect(screen.getByText(/₴/)).toBeInTheDocument();
  });

  it("показує + якщо товар не в кошику", () => {
    render(
      <ProductCard
        product={fakeProduct}
        inCart={false}
        onAddToCart={() => {}}
      />,
    );
    expect(screen.getByText("+")).toBeInTheDocument();
  });

  it("показує ✓ якщо товар вже в кошику", () => {
    render(
      <ProductCard
        product={fakeProduct}
        inCart={true}
        onAddToCart={() => {}}
      />,
    );
    expect(screen.getByText("✓")).toBeInTheDocument();
  });

  it("викликає onAddToCart при натисканні кнопки", () => {
    const handleAdd = vi.fn();
    render(
      <ProductCard
        product={fakeProduct}
        inCart={false}
        onAddToCart={handleAdd}
      />,
    );
    fireEvent.click(screen.getByText("+"));
    expect(handleAdd).toHaveBeenCalledOnce();
  });
});
