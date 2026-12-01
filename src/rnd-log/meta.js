// Route metadata for the R&D Log. No images here, so the build script can read it in Node.

// Publication gate: false keeps the page, its menu entry, its pictures and its text out of every
// production build. It shows only in `npm run dev`. Set to true only after the owner has approved the
// exact text and pictures.
export const RND_LOG_PUBLISHED = true;

export const rndLogMeta = {
  title: "R&D Log | Salbotics Engineering Lab",
  description:
    "Two robot designs by Muhamad Solehuddin: what the design checks found wrong, what changed because of it, " +
    "and what is still open. Neither robot has been built or measured.",
};
