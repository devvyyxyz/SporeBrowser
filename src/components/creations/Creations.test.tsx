import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Creations from "./Creations.tsx";

const { creations } = vi.hoisted(() => {
  const data = Array.from({ length: 60 }, (_, index) => ({
    id: `c${index}`,
    name: `Creation ${index}`,
    author: "author",
    type: (index % 2 === 0 ? "creature" : "vehicle") as "creature" | "vehicle",
    stage: "creature" as const,
    popularity: 60 - index,
    rating: 4,
    featured: false,
    screenshots: true,
    requires:
      index % 10 === 0
        ? ["Bot Parts Pack"]
        : index % 10 === 5
          ? ["Galactic Adventures"]
          : index % 20 === 2
            ? ["Base Game"]
            : index % 30 === 7
              ? ["Insect Limbs DLC"]
              : [],
    tags: [] as string[],
    description: null,
    createdAt: new Date(Date.UTC(2026, 0, 1, 0, 0, index)).toISOString(),
    imageUrl: null,
  }));
  return { creations: data };
});

vi.mock("../../hooks/useCreations.ts", () => ({
  useCreations: () => ({
    creations,
    status: "ready",
    error: null,
    load: vi.fn(),
    reload: vi.fn(),
  }),
}));

beforeEach(() => {
  const store = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
    removeItem: (key: string) => void store.delete(key),
    clear: () => store.clear(),
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    get length() {
      return store.size;
    },
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function renderComponent({ sidebar = false }: { sidebar?: boolean } = {}) {
  return render(
    <MemoryRouter initialEntries={["/creations"]}>
      <Creations sidebar={sidebar} />
    </MemoryRouter>,
  );
}

describe("Creations pagination", () => {
  it("shows 25 items per page with page buttons", async () => {
    const user = userEvent.setup();
    const { container } = renderComponent();

    expect(container.querySelectorAll(".cc-card")).toHaveLength(25);
    expect(screen.getByText("60 creations found")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "2" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /random creation/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "2" }));

    expect(container.querySelectorAll(".cc-card")).toHaveLength(25);
    expect(screen.getByText("Creation 25")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "2" })).toHaveAttribute("aria-current", "page");
  });

  it("filters across all results and resets to the first page", async () => {
    const user = userEvent.setup();
    const { container } = renderComponent();

    await user.click(screen.getByRole("button", { name: "Creatures" }));

    expect(container.querySelectorAll(".cc-card")).toHaveLength(25);
    expect(screen.getByText("30 creations found")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "2" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "3" })).not.toBeInTheDocument();
  });

  it("returns to the first page when a filter removes the current page", async () => {
    const user = userEvent.setup();
    const { container } = renderComponent();

    await user.click(screen.getByRole("button", { name: "3" }));
    expect(screen.getByText("Creation 50")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Creatures" }));

    expect(screen.getByRole("button", { name: "1" })).toHaveAttribute("aria-current", "page");
    expect(container.querySelectorAll(".cc-card")).toHaveLength(25);
  });

  it("filters by DLC packs and treats empty requirements as base game", async () => {
    const user = userEvent.setup();
    const { container } = renderComponent({ sidebar: true });

    await user.click(screen.getByRole("button", { name: "Bot Parts Pack" }));
    expect(container.querySelectorAll(".cc-card")).toHaveLength(6);
    expect(screen.getByText("Creation 0")).toBeInTheDocument();
    expect(screen.queryByText("Creation 1")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Bot Parts Pack" }));

    await user.click(screen.getByRole("button", { name: "Base Game" }));
    expect(screen.getByText("46 creations found")).toBeInTheDocument();
    expect(screen.getByText("Creation 1")).toBeInTheDocument();
    expect(screen.queryByText("Creation 0")).not.toBeInTheDocument();
  });
});