// Prevent post-merge audits from racing Vercel's production deployment.
const origin = "https://rhinospot-resort.vercel.app";
const sha = process.env.GITHUB_SHA;
for (let attempt = 0; attempt < 60; attempt++) {
  try {
    const response = await fetch(origin + "/?release-check=" + sha, { cache: "no-store" });
    const release = response.headers.get("x-rhino-release");
    const crop = await fetch(origin + "/media-display/priority/machan-night-mobile-720.webp", { method: "HEAD" });
    if (response.ok && crop.ok && crop.headers.get("content-type")?.includes("image/webp") &&
        (release ? release === sha : true)) {
      console.log("Live optimized deployment ready", release || "(display photo confirmed)");
      process.exit(0);
    }
  } catch (error) { console.log("Waiting for Vercel:", error.message); }
  await new Promise(resolve => setTimeout(resolve, 5000));
}
throw new Error("Optimized Vercel deployment was not confirmed within five minutes.");
