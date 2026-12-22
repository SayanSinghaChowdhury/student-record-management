"use client";

import { studentSchema } from "@/lib/schema";
import { studentSchemaType } from "@/lib/types";
import studentServerAction from "@/server/studentServerAction";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { Button } from "../shadcnui/button";
import { Field, FieldError, FieldLabel } from "../shadcnui/field";
import { Input } from "../shadcnui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../shadcnui/select";
import { toast } from "../shadcnui/toast";

type studentRegisterForm = {
  teacher: {
    id: string;
    fullName: string;
    email: string;

    streams: {
      id: string;
      stream: string;
    }[];

    subject: {
      id: string;
      subject: string;
    }[];
  }[];
};

const RegisterStudent = ({ teacher }: studentRegisterForm) => {
  // const [image, setImage] = useState(false);
  // Stream data

  const { push } = useRouter();
  const stream = ["Arts", "Commerce", "Science"];

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isSubmitting },
  } = useForm({
    resolver: zodResolver(studentSchema),

    defaultValues: {
      stuFullName: "",
      stuEmail: "",
      stuPhNumber: "",
      stuStream: "",
      stuTeacher: "",
    },
    mode: "all",
  });

  // const { openFilePicker, filesContent } = useFilePicker({
  //   multiple: false,
  //   accept: "image/*",
  //   readAs: "DataURL",

  //   validators: [
  //     new FileSizeValidator({ maxFileSize: 5 * 1024 * 1024 /* 50 MB */ }),
  //   ],

  //   onFilesSuccessfullySelected: () => setImage(true),

  //   onFilesRejected: () => {
  //     toast.add({
  //       type: "failed",
  //       title: "the image file size less than 5-mb require",
  //     });
  //   },
  //   onClear: () => setImage(false),
  // });

  // Watch stream value
  const selectedStream = useWatch({
    control,
    name: "stuStream",
  });

  const filteredTeachers = teacher.filter((item) =>
    item.streams.some((s) => s.stream === selectedStream),
  );

  const handleSubmitForm = async (fData: studentSchemaType) => {
    const { isSuccess, message, title } = await studentServerAction(fData);

    if (isSuccess) {
      toast.add({
        type: "isSuccess",
        title: title,
        description: message,
        priority: "high",
      });

      reset();

      push("/");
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
    <form
      onSubmit={handleSubmit(handleSubmitForm)}
      className="grid items-center justify-center gap-3">
      {/* <button
        className="grid place-items-center"
        onClick={openFilePicker}
        type="submit">
        {!image && (
          <Avatar className="border-muted size-20 border-2 shadow-sm">
            <AvatarImage
              src={"https://placehold.co/184x184/png"}
              className="object-cover"
            />

            <AvatarFallback>IMG</AvatarFallback>
          </Avatar>
        )}

        {filesContent.map(({ content, name }) => (
          <Avatar
            className={"size-20"}
            key={name}>
            <AvatarImage src={content} />
            <AvatarFallback>{name}</AvatarFallback>
          </Avatar>
        ))}
      </button> */}

      {/* name */}

      <Controller
        name="stuFullName"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Full-name</FieldLabel>
            <Input
              {...field}
              id={field.name}
              aria-invalid={fieldState.invalid}
              placeholder="Enter your Fullname"
              autoComplete="family-name"
              type="text"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      {/* email */}
      <Controller
        name="stuEmail"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Email</FieldLabel>
            <Input
              {...field}
              id={field.name}
              aria-invalid={fieldState.invalid}
              placeholder="Enter your email"
              autoComplete="email"
              type="email"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      {/* ph-number */}
      <Controller
        name="stuPhNumber"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Ph-number</FieldLabel>
            <Input
              {...field}
              id={field.name}
              aria-invalid={fieldState.invalid}
              placeholder="Enter your Phone number"
              autoComplete="tel"
              type="tel"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      {/* stream */}
      <Controller
        name="stuStream"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Stream</FieldLabel>
            <div className="grid grid-cols-3 place-items-center gap-3">
              {stream.map((item) => (
                <Button
                  type="button"
                  disabled={!isDirty || isSubmitting}
                  variant={field.value !== item ? "secondary" : "default"}
                  onClick={() => {
                    if (field.value !== item) {
                      field.onChange(item);
                    }
                  }}
                  className={"w-full"}
                  key={item}>
                  {item}
                </Button>
              ))}
            </div>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      {/* teacher */}
      <Controller
        name="stuTeacher"
        control={control}
        render={({ field, fieldState }) => (
          <Field
            className="mb-4"
            orientation="responsive"
            data-invalid={fieldState.invalid}>
            <Select
              name={field.name}
              value={field.value}
              onValueChange={field.onChange}
              disabled={!selectedStream || isSubmitting}>
              <SelectTrigger
                id={field.name}
                aria-invalid={fieldState.invalid}>
                <SelectValue placeholder="Chose your stream Teacher" />
              </SelectTrigger>
              <SelectContent>
                {filteredTeachers.map((item) => (
                  <SelectItem
                    key={item.id}
                    value={item.fullName}>
                    {item.fullName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      {/* submit */}
      <Button
        className={"w-full"}
        type="submit"
        disabled={isSubmitting || !isDirty}
        variant={"default"}>
        Register Student
      </Button>
    </form>
  );
};

export default RegisterStudent;
