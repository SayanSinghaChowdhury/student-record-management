"use server";

import prisma from "@/lib/dbClient/prisma";
import { studentSchemaType } from "@/lib/types";
import { PrismaClientInitializationError } from "@generated/prisma/internal/prismaNamespace";

const studentServerAction = async (fData: studentSchemaType) => {
  try {
    await prisma.student.create({
      data: {
        fullName: fData.fullName,
        email: fData.email,
        phNumber: fData.phNumber,
        stream: fData.stream,
        teacher: fData.teacher,
      },
    });

    return {
      isSuccess: true,

      title: "Student Registration Successfully Completed",

      message: "study time 🎉🎊🎉 ",
    };
  } catch (error) {
    if (error instanceof PrismaClientInitializationError) {
      return {
        isSuccess: false,

        title: error.name,

        message: error.message,
      };
    }

    if (error instanceof Error) {
      return {
        isSuccess: false,

        title: error.name,

        message: error.message,
      };
    }
    return {
      isSuccess: false,

      title: "Student Registration Failed",

      message: "something went wornt try some times later.....",
    };
  }
};

export default studentServerAction;
