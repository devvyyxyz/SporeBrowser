import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { parseModInfo, rateLimitMessage, RateLimitError, ModsFetchError } from "../api/mods.ts";

describe("parseModInfo", () => {
  it("parses a valid ModInfo.xml", () => {
    const xml = `<mod unique="MyMod" displayName="My Mod" installerSystemVersion="1.0.1.3" description="A test mod." isExperimental="false" requiresGalaxyReset="false" causesSaveDataDependency="false" />`;
    const result = parseModInfo(xml);
    expect(result).toEqual({
      unique: "MyMod",
      displayName: "My Mod",
      description: "A test mod.",
      version: "",
      isExperimental: false,
      requiresGalaxyReset: false,
      causesSaveDataDependency: false,
    });
  });

  it("returns null for missing required fields", () => {
    expect(parseModInfo(`<mod displayName="My Mod" installerSystemVersion="1.0" />`)).toBeNull();
    expect(parseModInfo(`<mod unique="MyMod" installerSystemVersion="1.0" />`)).toBeNull();
    expect(parseModInfo(`<mod unique="MyMod" displayName="My Mod" />`)).toBeNull();
  });

  it("returns null for invalid installerSystemVersion", () => {
    expect(parseModInfo(`<mod unique="MyMod" displayName="My Mod" installerSystemVersion="not-a-version" />`)).toBeNull();
    expect(parseModInfo(`<mod unique="MyMod" displayName="My Mod" installerSystemVersion="$SPOREMOD" />`)).toBeNull();
  });

  it("returns null when optional booleans are missing or undefined", () => {
    expect(parseModInfo(`<mod unique="MyMod" displayName="My Mod" installerSystemVersion="1.0" isExperimental="false" requiresGalaxyReset="false" />`)).toBeNull();
  });

  it("extracts version from version or modVersion attribute", () => {
    const v1 = parseModInfo(`<mod unique="M" displayName="D" installerSystemVersion="1.0" version="2.0" isExperimental="false" requiresGalaxyReset="false" causesSaveDataDependency="false" />`);
    expect(v1?.version).toBe("2.0");

    const v2 = parseModInfo(`<mod unique="M" displayName="D" installerSystemVersion="1.0" modVersion="3.1" isExperimental="false" requiresGalaxyReset="false" causesSaveDataDependency="false" />`);
    expect(v2?.version).toBe("3.1");
  });
});

describe("rateLimitMessage", () => {
  it("returns reset time message for RateLimitError with reset", () => {
    const reset = new Date("2026-12-23T04:00:00Z");
    expect(rateLimitMessage(new RateLimitError(reset))).toContain("04:00");
  });

  it("returns generic message for RateLimitError without reset", () => {
    expect(rateLimitMessage(new RateLimitError(null))).toContain("few minutes");
  });

  it("returns generic message for non-rate-limit errors", () => {
    expect(rateLimitMessage(new ModsFetchError("boom"))).toContain("few minutes");
  });
});
