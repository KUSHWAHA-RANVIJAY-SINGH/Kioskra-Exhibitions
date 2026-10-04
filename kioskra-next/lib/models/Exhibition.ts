import mongoose, { Schema, Document, Model } from "mongoose";

export interface IExhibition extends Document {
  title: string;
  slug: string;
  category: string;
  subtitle: string;
  dates: string;
  monthYear: string;
  venue: string;
  shortVenue: string;
  location?: string;
  description: string;
  officialUrl: string;
  halls?: string;
  logoType: "img" | "mark" | "word" | "svg";
  logoSrc?: string;
  logoText?: string;
  badgeBg?: string;
  startDate?: Date;
  endDate?: Date;
  descriptionMarkdown?: string;
  featuredImage?: string;
  metaTitle?: string;
  metaDescription?: string;
  status: "Draft" | "Published";
  createdAt: Date;
  updatedAt: Date;
}

const ExhibitionSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true, default: "General" },
    subtitle: { type: String, default: "" },
    dates: { type: String, required: true, default: "TBD" },
    monthYear: { type: String, required: true, default: "2026" },
    venue: { type: String, required: true, default: "Delhi NCR" },
    shortVenue: { type: String, default: "Delhi" },
    location: { type: String },
    description: { type: String, required: true },
    officialUrl: { type: String, default: "https://kioskra.com" },
    halls: { type: String, default: "" },
    logoType: { type: String, enum: ["img", "mark", "word", "svg"], default: "mark" },
    logoSrc: { type: String, default: "" },
    logoText: { type: String, default: "" },
    badgeBg: { type: String, default: "" },
    startDate: { type: Date },
    endDate: { type: Date },
    descriptionMarkdown: { type: String },
    featuredImage: { type: String },
    metaTitle: { type: String },
    metaDescription: { type: String },
    status: {
      type: String,
      enum: ["Draft", "Published"],
      default: "Published",
      required: true,
    },
  },
  { timestamps: true }
);

const Exhibition: Model<IExhibition> =
  mongoose.models.Exhibition || mongoose.model<IExhibition>("Exhibition", ExhibitionSchema);

export default Exhibition;
