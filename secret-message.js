const cheerio = require("cheerio");

async function printSecretMessage(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Could not fetch document: HTTP ${response.status}`);
  }

  const $ = cheerio.load(await response.text());
  let points;
  let maxX = 0;
  let maxY = 0;

  // Find the table header and identify the coordinate columns.
  for (const table of $("table").toArray()) {
    const rows = $(table).find("tr").toArray();

    for (let i = 0; i < rows.length; i++) {
      const headers = $(rows[i])
        .find("th, td")
        .toArray()
        .map((cell) => $(cell).text().trim().toLowerCase());

      const xCol = headers.findIndex((text) => text.includes("x-coordinate"));
      const charCol = headers.findIndex((text) => text.includes("character"));
      const yCol = headers.findIndex((text) => text.includes("y-coordinate"));

      if (xCol === -1 || charCol === -1 || yCol === -1) continue;

      points = new Map();

      for (const row of rows.slice(i + 1)) {
        const cells = $(row).find("td").toArray();
        if (cells.length <= Math.max(xCol, charCol, yCol)) continue;

        const x = Number($(cells[xCol]).text().trim());
        const y = Number($(cells[yCol]).text().trim());
        const character = $(cells[charCol]).text();

        if (!Number.isInteger(x) || !Number.isInteger(y) || !character)
          continue;

        points.set(`${x},${y}`, character);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }

      break;
    }

    if (points) break;
  }

  if (!points) {
    throw new Error("Could not find the coordinate table in the document.");
  }

  // Print top row first; (0, 0) is at the bottom-left.
  for (let y = maxY; y >= 0; y--) {
    let line = "";
    for (let x = 0; x <= maxX; x++) {
      line += points.get(`${x},${y}`) ?? " ";
    }
    console.log(line);
  }
}

const url =
  "https://docs.google.com/document/d/e/2PACX-1vSvM5gDlNvt7npYHhp_XfsJvuntUhq184By5xO_pA4b_gCWeXb6dM6ZxwN8rE6S4ghUsCj2VKR21oEP/pub";

printSecretMessage(url).catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
