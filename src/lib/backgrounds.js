export const BACKGROUNDS = [
  "/backgrounds/bg-01.jpg",
  "/backgrounds/bg-02.jpg",
  "/backgrounds/bg-03.jpg",
  "/backgrounds/bg-04.jpg",
  "/backgrounds/bg-05.jpg",
  "/backgrounds/bg-06.jpg",
  "/backgrounds/bg-07.jpg",
  "/backgrounds/bg-08.jpg",
  "/backgrounds/bg-09.jpg",
  "/backgrounds/bg-10.jpg"
];

export function pickNextRandomIndex(currentIndex, total) {
  if (total <= 1) {
    return currentIndex;
  }

  const offset = Math.floor(Math.random() * (total - 1)) + 1;
  return (currentIndex + offset) % total;
}
