import { Schema, model, models } from "mongoose";

const PortfolioProjectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    client: { type: String, required: true, trim: true },
    industry: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    longDescription: { type: String, required: true },
    category: { type: String, required: true, trim: true },
    status: { type: String, enum: ["Active", "Archived", "Featured"], default: "Active" },
    publishStatus: { type: String, enum: ["published", "draft"], default: "published" },
    order: { type: Number, default: 0 },
    services: { type: [String], default: [] },
    techStack: { type: [String], default: [] },
    thumbnail: { type: String, required: true },
    screenshots: { type: [String], default: [] },
    slideshowCaptions: { type: [String], default: [] },
    video: { type: String, default: "" },
    pdfUrl: { type: String, default: "" },
    liveUrl: { type: String, default: "" },
    realWorldProblem: { type: String, default: "" },
    capabilities: { type: [String], default: [] },
    challenge: { type: String, required: true },
    solution: { type: String, required: true },
    goals: { type: [String], default: [] },
    process: {
      type: [
        {
          step: { type: String, required: true },
          description: { type: String, required: true },
        },
      ],
      default: [],
    },
    results: { type: String, default: "" },
    metrics: {
      type: [
        {
          label: { type: String, required: true },
          value: { type: String, required: true },
        },
      ],
      default: [],
    },
    detailedResults: {
      type: [
        {
          title: { type: String, required: true },
          count: { type: String, required: true },
          description: { type: String, required: true },
        },
      ],
      default: [],
    },
    testimonial: {
      quote: String,
      author: String,
      role: String,
      company: String,
      companyLogo: String,
    },
    timeline: { type: String, default: "Production" },
    featured: { type: Boolean, default: false },
    relatedProjects: { type: [String], default: [] },
  },
  { timestamps: true }
);

const PortfolioProject =
  models.PortfolioProject || model("PortfolioProject", PortfolioProjectSchema);

export default PortfolioProject;
