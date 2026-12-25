"use client";

import imageServerAction from "@/server/imageServerAction";
import { StudentGetPayload, TeacherGetPayload } from "@generated/prisma/models";
import { PencilIcon, PenSquareIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useFilePicker } from "use-file-picker";
import { FileSizeValidator } from "use-file-picker/validators";
import { Avatar, AvatarFallback, AvatarImage } from "./shadcnui/avatar";
import { Badge } from "./shadcnui/badge";
import { Button } from "./shadcnui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./shadcnui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./shadcnui/dialog";
import { toast } from "./shadcnui/toast";

type studentCardData = {
  studentInfo: StudentGetPayload<{
    select: {
      stuFullName: true;
      stuEmail: true;
      stuPhNumber: true;
      id: true;
      stuStream: true;
      stuTeacher: true;
      stuImage: true;
    };
  }>;

  teacherInfo: TeacherGetPayload<{
    select: {
      email: true;
      phNumber: true;
      subject: true;
    };
  }>;
};

const StudentCardData = ({
  studentInfo: {
    stuFullName,
    stuEmail,
    id,
    stuPhNumber,
    stuStream,
    stuTeacher,
    stuImage,
  },

  teacherInfo: { email, phNumber, subject },
}: studentCardData) => {
  const [image, setImage] = useState(false);
  const [open, setOpen] = useState(false);

  const { openFilePicker, filesContent, clear, plainFiles } = useFilePicker({
    multiple: false,
    accept: "image/*",
    readAs: "DataURL",

    validators: [
      new FileSizeValidator({ maxFileSize: 5 * 1024 * 1024 /* 50 MB */ }),
    ],

    onFilesSuccessfullySelected: () => setImage(true),

    onFilesRejected: () => {
      toast.add({
        type: "failed",
        title: "the image file size less than 5-mb require",
      });
    },
    onClear: () => setImage(false),
  });

  const { handleSubmit } = useForm({});

  // const currentImg = `${stuImage}`;

  const imageHandler = async () => {
    const { isSuccess, message, title } = await imageServerAction(
      id,

      plainFiles[0],
    );

    if (isSuccess) {
      toast.add({
        type: "isSuccess",
        title: title,
        description: message,
        priority: "high",
      });

      clear();
    } else {
      toast.add({
        type: "error",
        title: title,
        description: message,
        priority: "high",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(imageHandler)}>
      <Card className="w-sm">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <Dialog
              open={open}
              onOpenChange={setOpen}>
              <DialogTrigger
                render={
                  <button type="button">
                    <div className="group relative w-fit cursor-pointer">
                      {
                        <Avatar className={"size-20"}>
                          <AvatarImage
                            src={`${stuImage}`}
                            alt="@img"
                          />
                          <AvatarFallback>CI</AvatarFallback>
                        </Avatar>
                      }

                      <div className="absolute inset-0 flex items-center justify-center rounded-full border-2 border-gray-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <PencilIcon className="text-foreground size-4" />
                      </div>
                    </div>
                  </button>
                }
              />

              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="text-center">
                    Change Your Image
                  </DialogTitle>

                  <DialogDescription className="text-center">
                    Select an image to update your profile picture.
                  </DialogDescription>
                </DialogHeader>

                <button
                  className="grid place-items-center"
                  onClick={openFilePicker}
                  type="button">
                  {!image && (
                    <Avatar className="border-muted size-40 border-4 shadow-sm">
                      <AvatarImage
                        src={`${stuImage}`}
                        className="object-cover"
                      />

                      <AvatarFallback>IMG</AvatarFallback>
                    </Avatar>
                  )}

                  {filesContent.map(({ content, name }) => (
                    <Avatar
                      className={"border-muted size-40 border-4 shadow-sm"}
                      key={name}>
                      <AvatarImage src={content} />
                      <AvatarFallback>{name}</AvatarFallback>
                    </Avatar>
                  ))}
                </button>

                <DialogFooter className="flex flex-col gap-2 sm:flex-row">
                  <Button
                    type="button"
                    className="w-full"
                    disabled={!image}

                    onClick={() => {
                      setOpen(false);
                      imageHandler();
                    }}>
                    Upload
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Badge
              variant={"default"}
              className="rounded-sm">
              {stuStream}
            </Badge>
          </CardTitle>
        </CardHeader>
        {/* <Separator /> */}
        <CardContent>
          <div className="flex place-items-center gap-1">
            <h2 className="font-semibold">{stuFullName}</h2>
            <span className="text-xs font-light opacity-50">
              ( Happy learning 🎉)
            </span>
          </div>

          <div className="flex place-items-center gap-1">
            <h2 className="font-semibold">{stuTeacher}</h2>
            <span className="text-xs font-light opacity-50">
              (Assigned teacher...)
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            {subject.map((item) => (
              <Badge
                className="rounded-sm"
                key={item.id}
                variant="secondary">
                {item.subject}
              </Badge>
            ))}
          </div>

          <div className="flex place-items-center gap-1">
            <h2 className="text-xs font-semibold">Email:</h2>
            <span className="opacity-50"> {email}</span>
          </div>

          {/* <img
            sizes="200"
            src={`${stuImage}`}
            alt="img"
          /> */}

          <div className="flex place-items-center gap-1">
            <h2 className="text-xs font-semibold">Ph-number:</h2>
            <span className="opacity-50">+91-{phNumber}</span>
          </div>
        </CardContent>
        <CardFooter className="grid w-full grid-cols-2 place-items-center gap-3">
          <Button
            variant={"destructive"}
            className="w-full">
            {/* Delete */}
            <Trash2Icon />
            Delete
          </Button>
          {/* Edit */}
          <Button className="w-full">
            <PenSquareIcon />
            Edit
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
};

export default StudentCardData;
