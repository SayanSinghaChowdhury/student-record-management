"use client";

import { studentSchema } from "@/lib/schema";
import { studentSchemaType } from "@/lib/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useFilePicker } from "use-file-picker";
import { Avatar, AvatarFallback, AvatarImage } from "../shadcnui/avatar";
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

import { useState } from "react";
import { FileSizeValidator } from "use-file-picker/validators";
import { Separator } from "../shadcnui/separator";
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

    subjects: {
      id: string;
      subject: string;
    }[];
  }[];
};

const RegisterStudent = ({ teacher }: studentRegisterForm) => {
  const [image, setImage] = useState(false);
  // Stream data
  const stream = ["Arts", "Commerce", "Science"];

  const { control, handleSubmit } = useForm({
    resolver: zodResolver(studentSchema),

    defaultValues: {
      fullName: "",
      email: "",
      phNumber: "",
      stream: "",
      teacher: "",
    },
    mode: "all",
  });

  const { openFilePicker, filesContent } = useFilePicker({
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

  // Watch stream value
  const selectedStream = useWatch({
    control,
    name: "stream",
  });

  const filteredTeachers = teacher.filter((item) =>
    item.streams.some((s) => s.stream === selectedStream),
  );

  const handleSubmitForm = (fdata: studentSchemaType) => {
    console.log(fdata);
  };

  return (
    <form
      onClick={handleSubmit(handleSubmitForm)}
      className="grid w-full place-items-center gap-2">
      <button
        className="grid place-items-center"
        onClick={openFilePicker}
        type="button">
        {!image && (
          <Avatar className={"size-56"}>
            <AvatarImage src="https://placehold.co/256x256/png" />
            <AvatarFallback></AvatarFallback>
          </Avatar>
        )}

        {filesContent.map(({ content, name }) => (
          <Avatar
            className={"size-56"}
            key={name}>
            <AvatarImage src={content} />
            <AvatarFallback> {name}</AvatarFallback>
          </Avatar>
        ))}
      </button>

      <Separator />

      {/* name */}
      <Controller
        name="fullName"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Fullname</FieldLabel>
            <Input
              {...field}
              id={field.name}
              aria-invalid={fieldState.invalid}
              placeholder="Enter your full name"
              autoComplete="family-name"
              type="text"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      {/* email */}
      <Controller
        name="email"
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
        name="phNumber"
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
              type="number"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      {/* stream */}
      <Controller
        name="stream"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Stream</FieldLabel>
            <div className="grid grid-cols-3 place-items-center gap-3">
              {stream.map((item) => (
                <Button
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
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </div>
          </Field>
        )}
      />
      {/* teacher */}
      <Controller
        name="teacher"
        control={control}
        render={({ field, fieldState }) => (
          <Field
            orientation="responsive"
            data-invalid={fieldState.invalid}>
            <Select
              name={field.name}
              value={field.value}
              onValueChange={field.onChange}
              disabled={!selectedStream}>
              <SelectTrigger
                id={field.name}
                aria-invalid={fieldState.invalid}>
                <SelectValue placeholder="Select Teacher" />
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
        variant={"default"}>
        Register Student
      </Button>
    </form>
  );
};

export default RegisterStudent;
