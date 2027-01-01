import { z } from "zod";
import { inquiryCopy } from "./content";

export const inquirySchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(50),
  lesson_type: z.enum(inquiryCopy.lessonTypes),
  language: z.enum(inquiryCopy.languages),
  message: z.string().trim().min(1).max(5000),
  source: z.string().max(200),
  trap: z.string().max(200),
});