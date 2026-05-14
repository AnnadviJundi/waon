import { render, screen } from "@testing-library/react";
import App from "../../App";

test("renders the Waon logo without feature copy", () => {
  render(<App />);
  expect(screen.getByText("Waon")).toBeInTheDocument();
  expect(screen.queryByText(/focus/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/ambient sound/i)).not.toBeInTheDocument();
});
