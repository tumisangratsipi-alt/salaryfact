import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import {
  CALCMONEY_PDF_LIBRARY_HUB_URL,
  CALCMONEY_RESULT_BRIDGE_COPY,
  CALCMONEY_SALARY_TO_HOURLY_URL,
} from "./calcmoney-links.ts";
import { CITY_SLUGS } from "./city-data.ts";
import { JOB_CATEGORY_KEYS, STATE_NAMES } from "./salary-data.ts";

const FORBIDDEN_COPY = /[\u2014\u2013!]|[\u{1F300}-\u{1FAFF}]/u;

describe("CalcMoney result bridge links", () => {
  it("points at the salary-to-hourly calculator and the paid PDF hub", () => {
    assert.equal(
      CALCMONEY_SALARY_TO_HOURLY_URL,
      "https://calcmoney.io/calculators/salary-to-hourly",
    );
    assert.equal(
      CALCMONEY_PDF_LIBRARY_HUB_URL,
      "https://calcmoney.io/calculators/net-worth",
    );
  });

  it("keeps added copy free of em dashes, exclamation points, and emojis", () => {
    for (const value of Object.values(CALCMONEY_RESULT_BRIDGE_COPY)) {
      assert.equal(FORBIDDEN_COPY.test(value), false, value);
    }
  });
});

describe("held salaryfact URL set", () => {
  it("keeps 51 state pages, 181 city pages, and 15 category pages", () => {
    assert.equal(Object.keys(STATE_NAMES).length, 51);
    assert.equal(CITY_SLUGS.length, 181);
    assert.equal(JOB_CATEGORY_KEYS.length, 15);
  });

  it("does not noindex city or category routes in robots.ts", () => {
    const robots = readFileSync(new URL("../app/robots.ts", import.meta.url), "utf8");
    assert.equal(robots.includes("noindex"), false);
    assert.equal(robots.includes("disallow"), false);
    assert.match(robots, /allow:\s*"\/"/);
  });

  it("does not add a salaryfact fold or extra redirect in next.config.ts", () => {
    const config = readFileSync(new URL("../next.config.ts", import.meta.url), "utf8");
    assert.equal(config.includes("salary-to-hourly"), false);
    assert.equal(config.includes("calcmoney.io"), false);
    assert.match(config, /source:\s*"\/city\/new-york"/);
  });
});
