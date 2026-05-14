import { fireEvent, render, screen } from "@testing-library/react";
import YouTubePlayer from "../YouTubePlayer";

test("shows local metadata and calls next and previous handlers", () => {
  const onNext = vi.fn();
  const onPrevious = vi.fn();

  render(
    <YouTubePlayer
      hasStarted={false}
      onNext={onNext}
      onPrevious={onPrevious}
      shouldPauseForBreak={false}
      timerMode="focus"
      track={{ videoId: "abc123", title: "Midnight Tatami", artist: "Lofi Girl" }}
    />
  );

  expect(screen.getByText("Midnight Tatami")).toBeInTheDocument();
  expect(screen.getByText("Lofi Girl")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /next/i }));
  fireEvent.click(screen.getByRole("button", { name: /previous/i }));

  expect(onNext).toHaveBeenCalledTimes(1);
  expect(onPrevious).toHaveBeenCalledTimes(1);
});
