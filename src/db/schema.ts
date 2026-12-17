import {
  boolean,
  integer,
  jsonb,
  pgTable,
  real,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

/* ------------------------------------------------------------------ */
/* VirtualLab                                                          */
/* ------------------------------------------------------------------ */

export const labRuns = pgTable("lab_runs", {
  id: serial("id").primaryKey(),
  labSlug: text("lab_slug").notNull(),
  labTitle: text("lab_title").notNull(),
  studentName: text("student_name").notNull().default("Guest student"),
  readings: jsonb("readings").$type<Record<string, string | number>[]>().default([]),
  columns: jsonb("columns").$type<string[]>().default([]),
  calculations: jsonb("calculations").$type<{ label: string; value: string; formula?: string }[]>().default([]),
  conclusion: text("conclusion").notNull().default(""),
  status: text("status").notNull().default(""),
  score: integer("score").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ------------------------------------------------------------------ */
/* QuestionVault                                                       */
/* ------------------------------------------------------------------ */

export const questions = pgTable("questions", {
  id: serial("id").primaryKey(),
  institution: text("institution").notNull(),
  institutionType: text("institution_type").notNull().default("university"), // school | college | university
  department: text("department").notNull(),
  subject: text("subject").notNull(),
  year: integer("year").notNull(),
  paperTitle: text("paper_title").notNull(),
  questionText: text("question_text").notNull(),
  questionType: text("question_type").notNull().default("short"), // mcq | short | long
  options: jsonb("options").$type<string[]>().default([]),
  answerIndex: integer("answer_index"),
  marks: integer("marks").notNull().default(5),
  difficulty: text("difficulty").notNull().default("medium"),
  isImportant: boolean("is_important").notNull().default(false),
  tags: jsonb("tags").$type<string[]>().default([]),
  downloads: integer("downloads").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const bookmarks = pgTable("bookmarks", {
  id: serial("id").primaryKey(),
  questionId: integer("question_id").notNull(),
  note: text("note").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ------------------------------------------------------------------ */
/* ScholarshipHub                                                      */
/* ------------------------------------------------------------------ */

export const scholarships = pgTable("scholarships", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  provider: text("provider").notNull(),
  scope: text("scope").notNull().default("national"), // national | international
  country: text("country").notNull(),
  level: text("level").notNull().default("university"), // school | college | university
  subjectArea: text("subject_area").notNull().default("all"),
  amount: text("amount").notNull(),
  deadline: text("deadline").notNull(), // ISO date string
  eligibility: text("eligibility").notNull(),
  documents: jsonb("documents").$type<string[]>().default([]),
  link: text("link").notNull(),
  summary: text("summary").notNull(),
  verified: boolean("verified").notNull().default(true),
});

/* ------------------------------------------------------------------ */
/* OpenLearn                                                           */
/* ------------------------------------------------------------------ */

export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  category: text("category").notNull(), // school | college | university | programming
  subject: text("subject").notNull(),
  level: text("level").notNull().default("beginner"),
  language: text("language").notNull().default("Bangla + English"),
  description: text("description").notNull(),
  instructor: text("instructor").notNull(),
  durationMinutes: integer("duration_minutes").notNull().default(120),
  accent: text("accent").notNull().default("cyan"),
  tags: jsonb("tags").$type<string[]>().default([]),
});

export const lessons = pgTable("lessons", {
  id: serial("id").primaryKey(),
  courseSlug: text("course_slug").notNull(),
  position: integer("position").notNull().default(0),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  keyPoints: jsonb("key_points").$type<string[]>().default([]),
  durationMinutes: integer("duration_minutes").notNull().default(15),
  quiz: jsonb("quiz")
    .$type<{ question: string; options: string[]; answerIndex: number; explanation: string }[]>()
    .default([]),
});

export const progress = pgTable("progress", {
  id: serial("id").primaryKey(),
  learner: text("learner").notNull().default("Guest student"),
  courseSlug: text("course_slug").notNull(),
  completedLessons: jsonb("completed_lessons").$type<number[]>().default([]),
  quizScore: integer("quiz_score").notNull().default(0),
  quizTotal: integer("quiz_total").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ------------------------------------------------------------------ */
/* Study tools (EasyLearn / NoteGen / AskMyTutor / ClassReplay / StudyMate) */
/* ------------------------------------------------------------------ */

export const notes = pgTable("notes", {
  id: serial("id").primaryKey(),
  course: text("course").notNull(),
  subject: text("subject").notNull(),
  chapter: text("chapter").notNull(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  content: jsonb("content").$type<string[]>().default([]),
  importantPoints: jsonb("important_points").$type<string[]>().default([]),
  formulas: jsonb("formulas").$type<{ label: string; expression: string }[]>().default([]),
  examTopics: jsonb("exam_topics").$type<string[]>().default([]),
  mcqs: jsonb("mcqs").$type<{ question: string; options: string[]; answerIndex: number; explanation: string }[]>().default([]),
  shortQuestions: jsonb("short_questions").$type<string[]>().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const lectures = pgTable("lectures", {
  id: serial("id").primaryKey(),
  subject: text("subject").notNull(),
  title: text("title").notNull(),
  lectureDate: text("lecture_date").notNull(),
  durationMinutes: integer("duration_minutes").notNull().default(60),
  transcript: text("transcript").notNull(),
  summary: text("summary").notNull(),
  keyPoints: jsonb("key_points").$type<string[]>().default([]),
  importantTopics: jsonb("important_topics").$type<string[]>().default([]),
  notes: jsonb("notes").$type<string[]>().default([]),
  mcqs: jsonb("mcqs").$type<{ question: string; options: string[]; answerIndex: number; explanation: string }[]>().default([]),
  importantQuestions: jsonb("important_questions").$type<string[]>().default([]),
  videoScript: jsonb("video_script").$type<{ time: string; narration: string }[]>().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const documents = pgTable("documents", {
  id: serial("id").primaryKey(),
  fileName: text("file_name").notNull(),
  fileType: text("file_type").notNull().default("pdf"),
  pageCount: integer("page_count").notNull().default(1),
  text: text("text").notNull(),
  summary: text("summary").notNull(),
  slideNotes: jsonb("slide_notes").$type<{ heading: string; simple: string; bangla: string }[]>().default([]),
  keyTerms: jsonb("key_terms").$type<{ term: string; meaning: string; bangla: string }[]>().default([]),
  formulas: jsonb("formulas").$type<{ label: string; expression: string }[]>().default([]),
  mcqs: jsonb("mcqs").$type<{ question: string; options: string[]; answerIndex: number; explanation: string }[]>().default([]),
  shortQuestions: jsonb("short_questions").$type<string[]>().default([]),
  audioScript: jsonb("audio_script").$type<{ time: string; narration: string }[]>().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const doubts = pgTable("doubts", {
  id: serial("id").primaryKey(),
  question: text("question").notNull(),
  level: text("level").notNull().default("university"),
  language: text("language").notNull().default("english"),
  concept: text("concept").notNull().default("general"),
  answer: text("answer").notNull(),
  steps: jsonb("steps").$type<{ title: string; detail: string }[]>().default([]),
  formulas: jsonb("formulas").$type<{ label: string; expression: string }[]>().default([]),
  examples: jsonb("examples").$type<string[]>().default([]),
  bangla: text("bangla").notNull().default(""),
  practice: jsonb("practice").$type<{ question: string; options: string[]; answerIndex: number; explanation: string }[]>().default([]),
  followUps: jsonb("follow_ups").$type<string[]>().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const simplifications = pgTable("simplifications", {
  id: serial("id").primaryKey(),
  original: text("original").notNull(),
  simplified: text("simplified").notNull(),
  summary: text("summary").notNull(),
  bangla: text("bangla").notNull(),
  wordMeanings: jsonb("word_meanings").$type<{ term: string; meaning: string; bangla: string }[]>().default([]),
  examples: jsonb("examples").$type<string[]>().default([]),
  steps: jsonb("steps").$type<{ title: string; detail: string }[]>().default([]),
  mcqs: jsonb("mcqs").$type<{ question: string; options: string[]; answerIndex: number; explanation: string }[]>().default([]),
  level: text("level").notNull().default("college"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const practiceAttempts = pgTable("practice_attempts", {
  id: serial("id").primaryKey(),
  mode: text("mode").notNull().default("vault"),
  subject: text("subject").notNull().default("general"),
  score: real("score").notNull().default(0),
  total: integer("total").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Question = typeof questions.$inferSelect;
export type Scholarship = typeof scholarships.$inferSelect;
export type Course = typeof courses.$inferSelect;
export type Lesson = typeof lessons.$inferSelect;
export type Lecture = typeof lectures.$inferSelect;
export type DocumentRecord = typeof documents.$inferSelect;
export type Doubt = typeof doubts.$inferSelect;
export type Simplification = typeof simplifications.$inferSelect;
export type NoteRecord = typeof notes.$inferSelect;
export type LabRun = typeof labRuns.$inferSelect;
