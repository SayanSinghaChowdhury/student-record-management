import StudentCardData from "@/components/StudentCardData";
import prisma from "@/lib/dbClient/prisma";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "student-record-management",
  description: "student-record-management|Records page",
};

const page = async () => {
  const studentCard = await prisma.student.findMany({
    select: {
      stuFullName: true,
      stuEmail: true,
      id: true,
      stuPhNumber: true,
      stuTeacher: true,
      stuStream: true,
    },
  });

  if (studentCard.length === 0) {
    return (
      <>
        <section className="grid h-dvh place-items-center">
          Create Your Account
        </section>
      </>
    );
  } else {
    return (
      <>
        <section className="mx-52 grid gap-8 pt-20 sm:grid-cols-none md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
          {studentCard.map((data) => (
            <StudentCardData
              key={data.id}
              studentInfo={data}
            />
          ))}
        </section>
      </>
    );
  }
};

export default page;
