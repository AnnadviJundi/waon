import { fireEvent, render, screen } from "@testing-library/react";
import App from "../../App";

test("changes the background only when the empty page area is clicked", () => {
  vi.spyOn(Math, "random").mockReturnValue(0);

  render(<App />);
  expect(screen.getByAltText("Waon")).toBeInTheDocument();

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

test("accepts a custom youtube url without changing background on panel clicks", () => {
  render(<App />);

  const background = screen.getByTestId("background-image");
  fireEvent.click(screen.getByRole("button", { name: /open custom youtube url input/i }));
  fireEvent.change(screen.getByRole("textbox", { name: /youtube url/i }), {
    target: { value: "https://youtu.be/jfKfPfyJRdk" }
  });
  fireEvent.click(screen.getByRole("button", { name: /use youtube url/i }));

  expect(screen.getByText("Your YouTube Track")).toBeInTheDocument();
  expect(background).toHaveStyle({ backgroundImage: 'url("/backgrounds/bg-01.jpg")' });
  expect(screen.getByRole("button", { name: /back to waon playlist/i })).toBeInTheDocument();
});
