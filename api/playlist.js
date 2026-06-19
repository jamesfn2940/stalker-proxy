export default async function handler(req, res) {
  const token = process.env.PLAYLIST_TOKEN;
  const requestToken = req.query.token;

  // Check if token is provided and matches
  if (!requestToken || requestToken !== token) {
    return res.status(403).json({ error: "Unauthorized" });
  }

  const githubToken = process.env.GITHUB_TOKEN;
  const url = "https://raw.githubusercontent.com/jamesfn2940/stalker-m3u/main/playlist.m3u";

  const response = await fetch(url, {
    headers: {
      "Authorization": `token ${githubToken}`,
      "Accept": "application/vnd.github.v3.raw",
    },
  });

  if (!response.ok) {
    return res.status(response.status).send("Failed to fetch playlist");
  }

  const text = await response.text();
  res.setHeader("Content-Type", "application/x-mpegurl");
  res.setHeader("Cache-Control", "s-maxage=21600");
  res.status(200).send(text);
}
