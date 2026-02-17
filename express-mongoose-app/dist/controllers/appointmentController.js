"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAppointment = exports.updateAppointment = exports.getAppointmentById = exports.getAppointments = exports.createAppointment = void 0;
const Appointment_1 = __importDefault(require("../models/Appointment"));
// CREATE
const createAppointment = async (req, res) => {
    try {
        const appointment = await Appointment_1.default.create(req.body);
        res.status(201).json(appointment);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.createAppointment = createAppointment;
// GET ALL
const getAppointments = async (_req, res) => {
    try {
        const appointments = await Appointment_1.default.find();
        res.status(200).json(appointments);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getAppointments = getAppointments;
// GET ONE
const getAppointmentById = async (req, res) => {
    try {
        const appointment = await Appointment_1.default.findById(req.params.id);
        if (!appointment) {
            return res.status(404).json({ message: "Appointment not found" });
        }
        res.status(200).json(appointment);
    }
    catch (error) {
        res.status(400).json({ message: "Invalid ID" });
    }
};
exports.getAppointmentById = getAppointmentById;
// UPDATE
const updateAppointment = async (req, res) => {
    try {
        const appointment = await Appointment_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!appointment) {
            return res.status(404).json({ message: "Appointment not found" });
        }
        res.status(200).json(appointment);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.updateAppointment = updateAppointment;
// DELETE
const deleteAppointment = async (req, res) => {
    try {
        const appointment = await Appointment_1.default.findByIdAndDelete(req.params.id);
        if (!appointment) {
            return res.status(404).json({ message: "Appointment not found" });
        }
        res.status(200).json({ message: "Appointment deleted successfully" });
    }
    catch (error) {
        res.status(400).json({ message: "Invalid ID" });
    }
};
exports.deleteAppointment = deleteAppointment;
