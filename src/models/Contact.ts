import mongoose, { Schema, Document, Model } from "mongoose";

export interface IMessageAttachment {
  filename: string;
  contentType: string;
  size: number;
  url?: string;
}

export interface INote {
  text: string;
  author: string;
  attachments?: IMessageAttachment[];
  createdAt: Date;
}

export interface IConversationMessage {
  sender: "client" | "admin";
  authorName: string;
  authorEmail: string;
  subject?: string;
  text: string;
  messageId?: string;
  inReplyTo?: string;
  deliveryStatus?: "sent" | "failed" | "received";
  deliveryError?: string;
  attachments?: IMessageAttachment[];
  createdAt: Date;
}

export interface IAssignedEmployee {
  userId: string;
  name: string;
  email: string;
  assignedAt: Date;
}

export interface IContact extends Document {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  country?: string;
  message: string;
  status:
    | "new"
    | "contacted"
    | "in_progress"
    | "proposal_sent"
    | "negotiation"
    | "closed_won"
    | "closed_lost"
    | "spam";
  assignedTo: IAssignedEmployee[];
  notes: INote[];
  messages: IConversationMessage[];
  sourcePage: string;
  isFavorite: boolean;
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

const ContactSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, index: true },
    phone: { type: String },
    company: { type: String },
    service: { type: String, required: true },
    budget: { type: String },
    country: { type: String },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: [
        "new",
        "contacted",
        "in_progress",
        "proposal_sent",
        "negotiation",
        "closed_won",
        "closed_lost",
        "spam",
      ],
      default: "new",
      index: true,
    },
    assignedTo: [
      {
        userId: { type: String, index: true },
        name: { type: String },
        email: { type: String },
        assignedAt: { type: Date, default: Date.now },
      },
    ],
    notes: [
      {
        text: { type: String, required: true },
        author: { type: String, required: true },
        attachments: [
          {
            filename: { type: String, required: true },
            contentType: { type: String, required: true },
            size: { type: Number, required: true },
            url: { type: String },
          },
        ],
        createdAt: { type: Date, default: Date.now },
      },
    ],
    messages: [
      {
        sender: { type: String, enum: ["client", "admin"], required: true },
        authorName: { type: String, required: true },
        authorEmail: { type: String, required: true },
        subject: { type: String },
        text: { type: String, required: true },
        messageId: { type: String },
        inReplyTo: { type: String },
        deliveryStatus: {
          type: String,
          enum: ["sent", "failed", "received"],
          default: "received",
        },
        deliveryError: { type: String },
        attachments: [
          {
            filename: { type: String, required: true },
            contentType: { type: String, required: true },
            size: { type: Number, required: true },
            url: { type: String },
          },
        ],
        createdAt: { type: Date, default: Date.now },
      },
    ],
    sourcePage: { type: String, default: "/" },
    isFavorite: { type: Boolean, default: false },
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Prevent stale schema cache in Next.js development
if (process.env.NODE_ENV !== "production" && mongoose.models.Contact) {
  delete mongoose.models.Contact;
}

const Contact: Model<IContact> =
  mongoose.models.Contact || mongoose.model<IContact>("Contact", ContactSchema);

export default Contact;
