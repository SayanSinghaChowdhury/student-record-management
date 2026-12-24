"use server";

import prisma from "@/lib/dbClient/prisma";
import { revalidatePath } from "next/cache";
import { rm } from "node:fs/promises";
import sharp from "sharp";

const imageServerAction = async (
  id: string,
  newBookFile: File,
  oldImg: string,
) => {
  // Delete old image
  await rm(`public/${oldImg}`);

  const imageName = `${crypto.randomUUID()}.jpeg`;

  // Convert File to buffer
  const imageBuffer = await newBookFile.arrayBuffer();

  // Create new image
  await sharp(imageBuffer)
    .resize({
      height: 256,
      width: 256,
    })
    .jpeg({
      mozjpeg: true,
      quality: 97,
    })
    .toFile(`public/uploads/${imageName}`);

  const imageUrl = `uploads/${imageName}`;

  // Update database
  await prisma.userImage.create({
    data: {
      imgUrl: imageUrl,
    },
  });

  revalidatePath("/");
  revalidatePath(`/${id}`);
};

export default imageServerAction;
