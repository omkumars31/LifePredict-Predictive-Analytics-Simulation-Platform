const { callMLService } = require("../services/mlService");

const getPrediction = async (req, res) => {
  try {
    console.log("Incoming Data:", req.body);

    const mlResult = await callMLService(req.body);

    // 🔹 Extract ML score
    const score = mlResult.score || 65;

    // 🔹 Risk level
    let riskLevel = "Low";
    if (score < 40) riskLevel = "High";
    else if (score < 70) riskLevel = "Moderate";

    // 🔹 Issues (WHY score)
    const issues = [];

    if (req.body.steps < 5000) issues.push("Low physical activity");
    if (req.body.sleep < 6) issues.push("Poor sleep quality");
    if (req.body.water < 2) issues.push("Low hydration");
    if (req.body.screen > 6) issues.push("Excess screen time");

    // 🔹 Recommendations with PRIORITY
    const recommendations = issues.map((issue) => {
      let priority = "Medium";

      if (issue.includes("Low physical activity")) priority = "High";
      if (issue.includes("Poor sleep")) priority = "High";

      return {
        text: `Improve: ${issue}`,
        priority,
      };
    });

    // 🔹 Summary (Health Story)
    let summary = "";
    if (riskLevel === "Low") {
      summary = "You're doing great. Keep maintaining your current lifestyle.";
    } else if (riskLevel === "Moderate") {
      summary = "Your lifestyle is decent but needs improvement in key areas.";
    } else {
      summary = "Your health is at risk. Immediate lifestyle changes are recommended.";
    }

    // 🔹 Doctor Alert
    const doctorAlert = score < 40;

    // 🔹 Future improvement
    const improvedScore = Math.min(score + 15, 100);

    // 🔹 Final response
    res.json({
      success: true,
      data: {
        score,
        riskLevel,
        issues,
        recommendations,
        summary,
        doctorAlert,
        improvedScore,
      },
    });

  } catch (error) {
    console.error("Controller Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Prediction failed",
    });
  }
};

module.exports = { getPrediction };