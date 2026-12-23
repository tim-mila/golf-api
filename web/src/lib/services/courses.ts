import { CourseDto, courseList, coursePatch } from "@/lib/api/generated";
import { getApiClient } from "@/lib/api/server";

async function getCoursesList(): Promise<CourseDto[]> {
  const client = await getApiClient();
  return (await courseList({ client })).data || [];
}

async function updateCourse(
  courseId: string,
  updatedCourse: Partial<CourseDto>,
): Promise<void> {
  const client = await getApiClient();
  await coursePatch({
    client,
    path: { id: courseId },
    body: updatedCourse,
  });
}

export { getCoursesList, updateCourse };
