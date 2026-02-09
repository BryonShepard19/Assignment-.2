// healthReader.js

const fs = require("fs");

function readHealthData(filePath) {
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) {
        return reject(new Error("Health file missing or invalid"));
      }

      try {
        const parsed = JSON.parse(data);

        if (!Array.isArray(parsed)) {
          throw new Error("Health data is not an array");
        }

        resolve(parsed.length);
      } catch {
        reject(new Error("Invalid JSON format"));
      }
    });
  });
}

module.exports = { readHealthData };
