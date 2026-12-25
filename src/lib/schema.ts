import z from "zod";

export const teacherSchema = z.object({
  fullName: z
    .string()
    .min(6, "Minimum 6 characters required")
    .max(32, "Maximum 32 characters allowed"),

  email: z.email("Enter a valid email address"),
  // .endsWith("@gmail.com", "Only Gmail addresses are allowed"),

  phNumber: z
    .string()
    .min(1, "Phone number is required")
    .max(10, "Maximum 10 digits allowed"),

  streams: z.string().min(1, "Please select a stream"),

  subject: z.array(z.string()).min(1, "Please select all 6 subjects"),
});

export const studentSchema = z.object({
  stuFullName: z
    .string({ error: "enter your full name" })
    .min(6, { error: "we need minimum 6 character" })
    .max(32, { error: "maximum 32 character" }),

  stuEmail: z.email({ error: "enter your email" }),

  stuPhNumber: z
    .string({ error: "enter your phone number" })
    .min(1, { error: "wrong format" })
    .max(10, { error: "maximum 10 character" }),

  stuStream: z
    .string({ error: "enter your stream" })
    .min(1, { error: "enter your stream" }),

  stuTeacher: z
    .string({ error: "select your teacher" })
    .min(1, { error: "select your teacher" }),
});

export const imageStudent = z.object({
  imgUrl: z.string({ error: "Image required" }),
  oldImg: z.string(),
});
