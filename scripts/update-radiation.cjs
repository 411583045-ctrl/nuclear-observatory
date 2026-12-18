const fs = require("node:fs/promises");
const path = require("node:path");

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  const input = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (c === '"') {
      if (quoted && input[i + 1] === '"') { field += '"'; i++; }
      else quoted = !quoted;
    } else if (c === "," && !quoted) {
      row.push(field); field = "";
    } else if ((c === "\n" || c === "\r") && !quoted) {
      if (c === "\r" && input[i + 1] === "\n") i++;
      row.push(field);
      if (row.some(value => value.trim())) rows.push(row);
      row = []; field = "";
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

async function main() {
  const url = "https://www.nusc.gov.tw/open/gammamonitor_u.csv";
  let csv;
  if (process.argv[2]) csv = await fs.readFile(process.argv[2], "utf8");
  else {
    const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
    if (!response.ok) throw new Error(`Official data returned HTTP ${response.status}`);
    csv = await response.text();
  }
  const [header, ...rows] = parseCsv(csv);
  if (!header || header[0].trim() !== "監測站" || !header[2]?.includes("監測值") || header[3]?.trim() !== "時間") {
    throw new Error("Unexpected official CSV format");
  }
  const stations = rows.flatMap(row => {
    const value = Number(row[2]);
    if (!row[0]?.trim() || !row[2]?.trim() || !Number.isFinite(value) || value < 0 || !row[3]?.trim()) return [];
    return [{ name: row[0].trim(), value, time: row[3].trim() }];
  });
  if (!stations.length) throw new Error("No valid station data");
  const output = { source: url, retrievedAt: new Date().toISOString(), stations };
  const dir = path.join(__dirname, "..", "data");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, "radiation.json"), JSON.stringify(output, null, 2) + "\n", "utf8");
  console.log(`Saved ${stations.length} official station readings.`);
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
