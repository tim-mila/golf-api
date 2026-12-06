import { describe, test, expect } from "vitest";
import CoursesPage from "./page";
import { render, screen } from "@testing-library/react";

describe("CoursesPage", () => {
  test("should render the CoursesPage component", () => {
    render(<CoursesPage />);

    expect(
      screen.getByText(
        "Courses page content goes here. You can add courses you play with their slope and rating.",
      ),
    ).toBeInTheDocument();
  });
});
