import { act, fireEvent, render, screen } from "@testing-library/react";
import FocusTimer from "../FocusTimer";

vi.useFakeTimers();

test("switches from focus to break and notifies callbacks", () => {
  const onBreakStart = vi.fn();
  const onFocusResume = vi.fn();

  render(<FocusTimer onBreakStart={onBreakStart} onFocusResume={onFocusResume} />);

  fireEvent.click(screen.getByRole("button", { name: /start timer/i }));

  act(() => {
    vi.advanceTimersByTime(25 * 60 * 1000);
  });

  expect(onBreakStart).toHaveBeenCalledTimes(1);

  act(() => {
    vi.advanceTimersByTime(5 * 60 * 1000);
  });

  expect(onFocusResume).toHaveBeenCalledTimes(1);
});
