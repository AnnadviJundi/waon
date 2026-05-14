import { extractYouTubeVideoId } from "../../lib/youtubeUrl";

test("extracts ids from common youtube urls", () => {
  expect(extractYouTubeVideoId("https://www.youtube.com/watch?v=jfKfPfyJRdk")).toBe(
    "jfKfPfyJRdk"
  );
  expect(extractYouTubeVideoId("https://youtu.be/5yx6BWlEVcY")).toBe("5yx6BWlEVcY");
  expect(extractYouTubeVideoId("https://www.youtube.com/shorts/abc123xyz09")).toBe(
    "abc123xyz09"
  );
});

test("returns null for invalid urls", () => {
  expect(extractYouTubeVideoId("")).toBeNull();
  expect(extractYouTubeVideoId("not-a-url")).toBeNull();
  expect(extractYouTubeVideoId("https://example.com/watch?v=jfKfPfyJRdk")).toBeNull();
});
