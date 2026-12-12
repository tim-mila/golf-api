import { render } from "@testing-library/react";
import Page from "./page";
import { describe, test, expect } from "vitest";

describe("Page", () => {
  test("should render the Page component with children", () => {
    const { getByText } = render(
      <Page>
        <div>Test Content</div>
      </Page>,
    );

    expect(getByText("Test Content")).toBeInTheDocument();
  });
});
