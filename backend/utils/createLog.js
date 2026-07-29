const Log = require("../models/Log");

async function createLog({ action, productId, before = null, after = null }) {
  try {
    if (!action || !productId) {
      return;
    }

    await Log.create({
      action,
      productId,
      changes: {
        before,
        after,
      },
    });
  } catch (error) {
    console.error("Log error:", error.message);
  }
}

module.exports = createLog;
