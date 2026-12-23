"use server";

import { coursePatch } from "@/lib/api/generated/sdk.gen";
import { PatchCourseRequest } from "@/lib/api/generated/types.gen";
import { getApiClient } from "@/lib/api/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function updateCourse(
  courseId: string,
  prevState: unknown,
  formData: FormData,
) {
  const course = formData.get("courseName") as string;
  const club = formData.get("clubName") as string;
  const city = formData.get("city") as string;

  const client = await getApiClient();
  const body: PatchCourseRequest = {
    club: club,
    course: course,
    city: city,
  };
  await coursePatch({
    client,
    path: { id: courseId },
    body,
  });

  revalidatePath(`/dashboard/courses`);
  redirect(`/dashboard/courses`);
}
