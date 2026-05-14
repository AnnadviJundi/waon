import { fireEvent, render, screen } from "@testing-library/react";
import AmbientMixer from "../AmbientMixer";

test("renders the three ambient channels", () => {
  render(<AmbientMixer />);

  expect(screen.getByRole("button", { name: /rain/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /cafe/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /forest/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /rain/i }));
});
