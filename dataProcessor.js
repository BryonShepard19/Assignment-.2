require("dotenv").config();
const path = require("path");

const { readHealthData } = require("./healthReader");
const { readWorkoutData } = require("./workoutReader");

(async () => {
  try {
    console.log(`User: ${process.env.USER_NAME}`);
    console.log(`Weekly Goal: ${process.env.WEEKLY_GOAL} minutes\n`);

    const healthCount = await readHealthData(
      path.join(__dirname, "healthData.json")
    );

    console.log("Health entries:", healthCount);

    const workout = await readWorkoutData(
      path.join(__dirname, "workouts.csv")
    );

    console.log("Workouts:", workout.count);
    console.log("Total minutes:", workout.totalMinutes);
  } catch (err) {
    console.error("Error:", err.message);
  }
})();
