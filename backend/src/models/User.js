import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      unique: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format"],
    },

    passwordHash: { //Save hashed password?
      type: String,
      required: true,
    },

    role: { 
      type: String,
      enum: {
        values: ["admin", "manager", "employee"],
        message: "Role must be admin, manager or employee",
      },
      default: "employee",
    },

    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true
  },
);

const User = mongoose.model('User', UserSchema);
export default User;