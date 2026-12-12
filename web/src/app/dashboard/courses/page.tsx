import CoursesList from "@/lib/components/courses-list/courses-list";
import Page from "@/lib/components/page/page";
import { getCoursesList } from "@/lib/services/courses";

export default async function CoursesPage() {
  const courses = await getCoursesList();

  return (
    <Page>
      <CoursesList courses={courses} />
    </Page>
  );
}
