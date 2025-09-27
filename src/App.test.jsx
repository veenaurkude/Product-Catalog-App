import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("adds item to cart", () => {
  render(<App />);
  const addButton = screen.getAllByText(/Add to Cart/i)[0];
  fireEvent.click(addButton);
  expect(screen.getByText(/Cart: 1/i)).toBeInTheDocument();
});
