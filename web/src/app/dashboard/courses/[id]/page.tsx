"use client";

import { CourseDto } from "@/lib/api/generated/types.gen";
import Card from "@/lib/components/card/card";
import { TextField } from "@/lib/components/text-field/text-field";
import { MoveLeft } from "lucide-react";
import { useState, useEffect, useActionState } from "react";
import { useParams } from "next/navigation";
import { Button, ButtonLink } from "@/lib/components/button/button";
import { updateCourse } from "@/app/dashboard/courses/[id]/course";

export default function CoursePage() {
  const { id } = useParams();
  const [course, setCourse] = useState<CourseDto | null>(null);
  const updateCourseWithId = updateCourse.bind(null, id as string);
  const [state, formAction, isPending] = useActionState(
    updateCourseWithId,
    null,
  );

  useEffect(() => {
    const fetchCourseData = async () => {
      const courseData = await fetchCourse(id as string);
      setCourse(courseData);
    };

    fetchCourseData();
  }, [id]);

  return (
    <main className="flex flex-col items-center justify-center gap-6 p-8">
      <div className="flex flex-col w-full max-w-3xl">
        <section className="flex flex flex-col gap-y-4 mb-6">
          <a href="/dashboard/courses" className="flex items-center text-sm">
            <MoveLeft
              size={14}
              strokeWidth={1.75}
              className="inline-block mr-2"
            />
            Courses
          </a>
          <h1 className="text-2xl font-bold">Edit Course</h1>
        </section>

        <form action={formAction}>
          <section className="grid grid-cols-1 gap-6">
            <Card>
              <TextField
                label="Club Name"
                name="clubName"
                defaultValue={course?.club}
                required
              />
              <TextField
                label="Course Name"
                name="courseName"
                defaultValue={course?.course}
                required
              />
              <div className="grid grid-cols-2 gap-6">
                <TextField
                  label="City"
                  name="city"
                  defaultValue={course?.city}
                  required
                />
                <TextField
                  label="State"
                  name="state"
                  defaultValue={course?.state}
                  required
                />
              </div>
              <div className="col-span-full flex justify-end gap-3">
                <Button type="submit" disabled={isPending} size="sm">
                  {isPending ? "Saving..." : "Save"}
                </Button>
                <ButtonLink
                  href="/dashboard/courses"
                  variant="secondary"
                  size="sm"
                >
                  Cancel
                </ButtonLink>
              </div>
            </Card>
          </section>
        </form>
      </div>
    </main>
  );
}

async function fetchCourse(id: string): Promise<CourseDto | null> {
  try {
    const res = await fetch(`/api/proxy/course/${encodeURIComponent(id)}`);
    if (!res.ok) {
      if (res.status === 401) {
        const returnTo = `/dashbord/courses/${id}`;
        window.location.assign(`/auth/login?returnTo=${returnTo}`);
      }
      throw new Error("Failed to fetch");
    }
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}
