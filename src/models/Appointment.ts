import mongoose, { Schema, Document } from "mongoose";

/**
 * Appointment Interface
 */
export interface IAppointment extends Document {
  patientName: string;
  doctorName: string;
  appointmentDate: Date;
  reason: string;
  status: "Scheduled" | "Completed" | "Cancelled";
  createdAt: Date;
  updatedAt: Date;
}


const AppointmentSchema: Schema<IAppointment> = new Schema(
  {
    patientName: {
      type: String,

      required: true,

      trim: true
    },




    doctorName: {
      type: String,
      required: true,
      trim: true
    },
    appointmentDate: {
      type: Date,
      required: true
    },



    reason: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ["Scheduled", "Completed", "Cancelled"],
      default: "Scheduled"
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model<IAppointment>(
  "Appointment",
  AppointmentSchema
);
