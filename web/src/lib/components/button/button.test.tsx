import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Button, ButtonLink } from "./button";

describe("it should render buttons", () => {
  test("button test", () => {
    render(<Button onClick={() => {}}>Hello World</Button>);

    expect(screen.getByRole("button")?.textContent).toBe("Hello World");
  });

  test("button link test", () => {
    render(<ButtonLink href={"/test"}>Test</ButtonLink>);
    expect(screen.getByRole("link").textContent).toBe("Test");
  });
});
