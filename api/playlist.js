export default async function handler(req, res) {
  const token = process.env.GITHUB_TOKEN;
  const url = "https://raw.githubusercontent.com/jamesfn2940/stalker-m3u/main/playlist.m3u";

  const response = await fetch(url, {
    headers: {
      "Authorization": `token ${token}`,
      "Accept": "application/vnd.github.v3.raw",
    },
  });

  if (!response.ok) {
    return res.status(response.status).send("Failed to fetch playlist");
  }

  const text = await response.text();
  res.setHeader("Content-Type", "application/x-mpegurl");
  res.setHeader("Cache-Control", "s-maxage=21600"); // cache 6 hours
  res.status(200).send(text);
}
