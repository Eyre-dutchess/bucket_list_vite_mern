import express from "express";

import {getAllBucket, createNewBucket, delBucketItem, updateBucket, getBucketById} from "./controller.js";

const router = express.Router();

router.get("/", getAllBucket);
router.post("/", createNewBucket);
router.delete("/:id", delBucketItem)
router.put("/:id", updateBucket)
router.get("/:id", getBucketById)

export default router;