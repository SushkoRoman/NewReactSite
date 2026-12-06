import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import CategoryFilter from "../components/CategoryFilter/CategoryFilter";

vi.mock("../components/storefront.module.css", () => ({ default: {} }));

const categories = ["Всі", "Вітальня", "Столи", "Спальня"];

describe("CategoryFilter", () => {
  it("рендерить кнопку для кожної категорії", () => {
    render(
      <CategoryFilter
        categories={categories}
        selectedCategory="Всі"
        onSelectCategory={() => {}}
      />,
    );
    expect(screen.getByText("Всі")).toBeInTheDocument();
    expect(screen.getByText("Вітальня")).toBeInTheDocument();
    expect(screen.getByText("Столи")).toBeInTheDocument();
    expect(screen.getByText("Спальня")).toBeInTheDocument();
  });

  it("викликає onSelectCategory з правильною категорією", () => {
    const handleSelect = vi.fn();
    render(
      <CategoryFilter
        categories={categories}
        selectedCategory="Всі"
        onSelectCategory={handleSelect}
      />,
    );
    fireEvent.click(screen.getByText("Столи"));
    expect(handleSelect).toHaveBeenCalledWith("Столи");
  });
});
