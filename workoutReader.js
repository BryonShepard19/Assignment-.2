function readWorkoutData(filePath) {
  return new Promise((resolve, reject) => {
    const fs = require("fs");
    const csv = require("csv-parser");
    const workouts = [];

    fs.createReadStream(filePath)
      .on("error", () => {
        reject(new Error("Workout CSV file missing or corrupted"));
      })
      .pipe(csv())
      .on("data", (row) => workouts.push(row))
      .on("end", () => {
        try {
          let totalMinutes = 0;

          for (let i = 0; i < workouts.length; i++) {
            const minutes = Number(workouts[i].minutes);
            if (isNaN(minutes)) {
              throw new Error("Invalid minutes value");
            }
            totalMinutes += minutes;
          }

          resolve({
            count: workouts.length,
            totalMinutes,
          });
        } catch (err) {
          reject(err);
        }
      });
  });
}

module.exports = { readWorkoutData };
