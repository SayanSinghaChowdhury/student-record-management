"use client";

import { StudentGetPayload } from "@generated/prisma/models";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./shadcnui/card";

type studentCardData = {
  studentInfo: StudentGetPayload<{
    select: {
      stuFullName: true;
      stuEmail: true;
      stuPhNumber: true;
      id: true;
      stuStream: true;
      stuTeacher: true;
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
  },
}: studentCardData) => {
  return (
    <Card className="w-sm">
      <CardHeader>
        <CardTitle>img</CardTitle>
        <CardDescription></CardDescription>
      </CardHeader>
      <CardContent></CardContent>
    </Card>
  );
};

export default StudentCardData;
