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
      fullName: true;
      email: true;
      phNumber: true;
      id: true;
      stream: true;
      teacher: true;
    };
  }>;
};

const StudentCardData = ({
  studentInfo: { fullName, email, id, phNumber, stream, teacher },
}: studentCardData) => {
  return (
    <Card className="w-sm">
      <CardHeader>
        <CardTitle>img</CardTitle>
        <CardDescription>{fullName}</CardDescription>
      </CardHeader>
      <CardContent>
        <span>{email}</span>
        <span>{phNumber}</span>
        <span>{stream}</span>
        <span>{teacher}</span>
      </CardContent>
    </Card>
  );
};

export default StudentCardData;
