import { ReactNode } from "react";
import z from "zod";
import { imageStudent, studentSchema, teacherSchema } from "./schema";

export type LayoutProps = Readonly<{
  children: ReactNode;
}>;

// All type is here

export type teacherSchemaType = z.infer<typeof teacherSchema>;

export type studentSchemaType = z.infer<typeof studentSchema>;

export type studentImageType = z.infer<typeof imageStudent>;
