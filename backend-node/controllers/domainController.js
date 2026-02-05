import { callPythonAPI } from "../utils/callPython.js";

export const detectDomain = async (req, res) => {
  const { text } = req.body;

  try {
    const detected = await callPythonAPI("domain", { text });

    res.json({
      success: true,
      domain: detected.domain
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
