"use server";

import prisma from "@/lib/dbClient/prisma";
import { PrismaClientInitializationError } from "@generated/prisma/internal/prismaNamespace";

import { revalidatePath } from "next/cache";
import sharp from "sharp";

const imageServerAction = async (
  id: string,
  newBookFile: File,
  // currentImg: string,
) => {
  try {
    const imageName = `${crypto.randomUUID()}.jpeg`;

    // Convert File to buffer
    const imageBuffer = await newBookFile.arrayBuffer();

    // Delete old image
    // await rm(`public/${currentImg}`);

    // Create new image
    await sharp(imageBuffer)
      .resize({
        height: 80,
        width: 80,
      })
      .jpeg({
        mozjpeg: true,
        quality: 97,
      })
      .toFile(`public/uploads/${imageName}`);

    const imageUrl = `/uploads/${imageName}`;

    // Update database
    await prisma.student.update({
      where: {
        id: id,
      },
      data: {
        stuImage: imageUrl,
      },
    });

    revalidatePath("/");

    revalidatePath(`/${id}`);

    return {
      isSuccess: true,

      title: "Image Changed, Looking Great!",

      message: "Your New Image Is Ready!",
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

      title: "Teacher Registration Failed",

      message: "something went wornt try some times later...",
    };
  }
};

export default imageServerAction;
