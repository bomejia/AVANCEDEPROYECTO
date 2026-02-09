const express = require("express");
const {
  getAll,
  getOne,
  create,
  update,
  remove
} = require("../controllers/tasks.controller");

const { requireFields } = require("../middlewares/validate.middleware");

const router = express.Router();

router.get("/", getAll);
router.get("/:id", getOne);

router.post("/", requireFields(["title"]), create);
router.put("/:id", requireFields(["title", "completed"]), update);
router.delete("/:id", remove);

module.exports = router;
