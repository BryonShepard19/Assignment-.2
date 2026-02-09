// tests/healthReader.test.js

const path = require("path");
const { readHealthData } = require("../healthReader");

test("counts health entries from valid JSON file", async () => {
  const filePath = path.join(__dirname, "../healthData.json");
  const count = await readHealthData(filePath);
  expect(count).toBeGreaterThan(0);
});
