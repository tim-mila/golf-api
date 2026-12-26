import { describe, test, expect } from "vitest";
import { render } from "@testing-library/react";
import CoursesList from "./courses-list";

describe("CoursesList", () => {
  test("should render the CoursesList component with courses", () => {
    const courses = [
      {
        courseId: "1",
        club: "Test Club 1",
        course: "Test Course 1",
        city: "Test City 1",
        state: "CA" as const,
        createdAt: "2024-01-01T00:00:00Z",
        lastModifiedAt: "2024-01-01T00:00:00Z",
      },
    ];

    const { getByRole } = render(<CoursesList courses={courses} />);

    const table = getByRole("table", { name: /Courses/i });
    expect(table).toBeInTheDocument();

    const clubCell = getByRole("cell", { name: /Test Club 1/i });
    const courseCell = getByRole("cell", { name: /^Test Course 1/i });
    const locationCell = getByRole("cell", {
      name: /Test City 1, CA/i,
    });
    const editCourseCell = getByRole("cell", { name: /Edit Test Course 1/i });

    expect(clubCell).toBeInTheDocument();
    expect(courseCell).toBeInTheDocument();
    expect(locationCell).toBeInTheDocument();
    expect(editCourseCell).toBeInTheDocument();
  });
});
