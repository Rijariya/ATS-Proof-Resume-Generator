const extractKeywords = require("../services/jdAnalyzer");
const rewriteResume = require("../services/aiRewriteService");
const calculateATS = require("../services/atsScore");

exports.optimizeResume = async (req, res) => {
  try {
    const { resume, jobDescription } = req.body;

    const keywords = extractKeywords(jobDescription);
    const optimized = await rewriteResume(resume, keywords);
    const score = calculateATS(optimized, keywords);

    res.json({
      optimizedResume: optimized,
      atsScore: score,
    });
  } catch (error) {
    console.error("Error optimizing resume:", error);
    res.status(500).json({
      message:
        error?.message ||
        "An unexpected error occurred while optimizing your resume.",
    });
  }
};
