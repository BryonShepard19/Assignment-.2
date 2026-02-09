// tests/workoutReader.test.js

const path = require("path");
const { readWorkoutData } = require("../workoutReader");

test("calculates total workouts and minutes from CSV", async () => {
  const filePath = path.join(__dirname, "../data/workouts.csv");
  const result = await readWorkoutData(filePath);

  expect(result.count).toBeGreaterThan(0);
  expect(result.totalMinutes).toBeGreaterThan(0);
});

