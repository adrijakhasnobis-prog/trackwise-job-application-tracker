import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const applicationSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    location: { type: String, default: "", trim: true },
    jobLink: { type: String, default: "", trim: true },
    status: {
      type: String,
      enum: ["Applied", "Interview", "Selected", "Rejected"],
      default: "Applied"
    },
    appliedDate: { type: String, required: true },
    deadline: { type: String, default: "" },
    interviewDate: { type: String, default: "" },
    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);

app.get("/api/health", (req, res) => {
  res.json({ message: "Job Tracker API is running" });
});

app.get("/api/applications", async (req, res) => {
  try {
    const { status, search } = req.query;
    const filter = {};
    if (status && status !== "All") filter.status = status;
    if (search) {
      filter.$or = [
        { company: { $regex: search, $options: "i" } },
        { role: { $regex: search, $options: "i" } }
      ];
    }
    const applications = await Application.find(filter).sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch applications" });
  }
});

app.post("/api/applications", async (req, res) => {
  try {
    const application = await Application.create(req.body);
    res.status(201).json(application);
  } catch (error) {
    res.status(400).json({ message: error.message || "Invalid application data" });
  }
});

app.put("/api/applications/:id", async (req, res) => {
  try {
    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: "Application not found" });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message || "Could not update application" });
  }
});

app.delete("/api/applications/:id", async (req, res) => {
  try {
    const deleted = await Application.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Application not found" });
    res.json({ message: "Application deleted" });
  } catch (error) {
    res.status(500).json({ message: "Could not delete application" });
  }
});

app.get("/api/stats", async (req, res) => {
  try {
    const total = await Application.countDocuments();
    const statuses = await Application.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);
    const byStatus = { Applied: 0, Interview: 0, Selected: 0, Rejected: 0 };
    statuses.forEach((item) => { byStatus[item._id] = item.count; });
    const upcomingInterviews = await Application.find({
      interviewDate: { $gte: new Date().toISOString().slice(0, 10) },
      status: "Interview"
    }).sort({ interviewDate: 1 }).limit(5);

    res.json({ total, byStatus, upcomingInterviews });
  } catch (error) {
    res.status(500).json({ message: "Could not calculate statistics" });
  }
});

const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/jobTrackerDB";

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });