import { fireEvent, render, screen } from "@testing-library/react";
import App from "../../App";

test("changes the background only when the empty page area is clicked", () => {
  vi.spyOn(Math, "random").mockReturnValue(0);

  render(<App />);

  const stage = screen.getByTestId("waon-stage");
  let background = screen.getByTestId("background-image");

  expect(background).toHaveStyle({ backgroundImage: 'url("/backgrounds/bg-01.jpg")' });

  fireEvent.click(screen.getByRole("button", { name: /play/i }));
  expect(background).toHaveStyle({ backgroundImage: 'url("/backgrounds/bg-01.jpg")' });

  fireEvent.click(stage);
  background = screen.getByTestId("background-image");
  expect(background).toHaveStyle({ backgroundImage: 'url("/backgrounds/bg-02.jpg")' });

  Math.random.mockRestore();
});
