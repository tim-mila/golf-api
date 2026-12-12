import { CourseDto, courseList } from "@/lib/api/generated";
import { getApiClient } from "@/lib/api/server";

async function getCoursesList(): Promise<CourseDto[]> {
  const client = await getApiClient();
  return (await courseList({ client })).data || [];
}

export { getCoursesList };
