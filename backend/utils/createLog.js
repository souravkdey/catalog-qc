const Log = require("../models/Log");

async function createLog({
  action,
  productId,
  before = null,
  after = null,
  user,
}) {
  try {
    if (!action || !productId || !user) {
      return;
    }

    await Log.create({
      action,
      productId,
      user,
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
