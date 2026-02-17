"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const appointmentController_1 = require("../controllers/appointmentController");
const router = (0, express_1.Router)();
// CREATE
router.post("/", appointmentController_1.createAppointment);
// READ ALL
router.get("/", appointmentController_1.getAppointments);
// READ ONE
router.get("/:id", appointmentController_1.getAppointmentById);
// UPDATE
router.put("/:id", appointmentController_1.updateAppointment);
// DELETE
router.delete("/:id", appointmentController_1.deleteAppointment);
exports.default = router;
