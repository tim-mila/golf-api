import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import Card from "@/lib/components/card/card";

describe("renders card component", () => {
  test("renders children", () => {
    render(
      <Card>
        <p>Test content</p>
      </Card>,
    );

    expect(screen.getByText("Test content")).toBeInTheDocument();
  });

  test("renders subtitle", () => {
    render(<Card subtitle="Test subtitle" />);

    expect(screen.getByText("Test subtitle")).toBeInTheDocument();
  });
});
