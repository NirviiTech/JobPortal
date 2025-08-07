import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: [2, "Company name must be at least 2 characters"],
    },
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      minlength: [2, "Title must be at least 2 characters"],
    },
    location: {
      type: String,
      trim: true,
      default: "Remote",
    },
    salaryRange: {
      type: String,
      trim: true,
      validate: {
        validator: function (val) {
          return /^\₹?\d+(\.?\d+)?\s*(k|K|L|LPA|per annum|p\.a\.|CTC|per month|p\.m\.)?\s*(\s*-\s*\₹?\d+(\.?\d+)?\s*(k|K|L|LPA|per annum|p\.a\.|CTC|per month|p\.m\.)?)?$/i.test(val);
        },
        message: "Salary range format is invalid (e.g., '₹50k - ₹80k', '10 LPA', '₹50,000 per annum')",
      },
    },
    jobType: {
      type: String,
      enum: ["Full-time", "Part-time", "Internship", "Contract", "Remote"],
      default: "Full-time",
    },
    description: {
      type: String,
      trim: true,
      minlength: [10, "Description must be at least 10 characters"],
    },
    applyLink: {
      type: String,
      trim: true,
      validate: {
        validator: function (val) {
          return !val || /^https?:\/\/.+\..+/.test(val); // Optional but must be a valid URL if present
        },
        message: "Please enter a valid apply URL (starting with http/https)",
      },
    },
  },
  { timestamps: true }
);

const Job = mongoose.model("Job", jobSchema);

export default Job;
