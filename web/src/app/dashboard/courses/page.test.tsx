import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import CoursesPage from "./page";
import { getCoursesList } from "@/lib/services/courses";

vi.mock("@/lib/services/courses", () => ({
  getCoursesList: vi.fn().mockResolvedValue([
    {
      courseId: "1",
      club: "Test Club 1",
      course: "Test Course 1",
      city: "Test City 1",
      state: "CA",
    },
  ]),
}));

describe("CoursesPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("should render the CoursesPage component", async () => {
    const page = await CoursesPage();
    render(page);

    const clubCell = await screen.findByRole("cell", {
      name: /Test Club 1/i,
    });
    const courseCell = await screen.findByRole("cell", {
      name: /^Test Course 1/i,
    });
    const locationCell = await screen.findByRole("cell", {
      name: /Test City 1, CA/i,
    });
    const editCell = await screen.findByRole("cell", {
      name: /Edit Test Course 1/i,
    });

    expect(clubCell).toBeInTheDocument();
    expect(courseCell).toBeInTheDocument();
    expect(locationCell).toBeInTheDocument();
    expect(editCell).toBeInTheDocument();
  });

  test("should render the CoursesPage component with no courses", async () => {
    vi.mocked(getCoursesList).mockResolvedValueOnce([]);

    const page = await CoursesPage();
    render(page);

    const clubCell = screen.queryByRole("cell", {
      name: /Test Club 1/i,
    });
    expect(clubCell).not.toBeInTheDocument();
  });
});
