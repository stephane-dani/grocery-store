import CardProduct from "@/app/products/CardProduct";
import { Prisma } from "@/app/generated/prisma";

import { render, screen } from "@testing-library/react";

describe("CardProduct", () => {
  const product = {
    id: 1,
    name: "bananas",
    price: new Prisma.Decimal(9.99),
    quantity: 12,
    categoryId: 1,
  };

  it("should render product name and price", () => {
    render(<CardProduct product={product} />);

    expect(screen.getByText(product.name)).toBeInTheDocument();
    expect(
      screen.getByText("$" + product.price.toString())
    ).toBeInTheDocument();
  });

  it("should render no image if product name does not match any image in the repo", () => {
    render(<CardProduct product={{ ...product, name: "" }} />);

    const image = screen.getByRole("img");

    expect(image).toHaveAttribute("src");

    screen.debug();
  });
});
