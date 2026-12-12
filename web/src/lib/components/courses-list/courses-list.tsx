import { CourseDto } from "@/lib/api/generated";
import styles from "./courses-list.module.css";

export default function CoursesList({ courses }: { courses: CourseDto[] }) {
  return (
    <div className={`space-y-4 ${styles.tableWrap}`}>
      <table
        className={`table-auto ${styles.dataTable}`}
        role="table"
        aria-label="Courses"
      >
        <thead>
          <tr>
            <th>Club</th>
            <th>Course</th>
            <th>Location</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.courseId}>
              <td>{course.club}</td>
              <td>{course.course}</td>
              <td>
                {course.city}, {course.state}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
