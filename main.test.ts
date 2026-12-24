import assert from "node:assert/strict";
import test from "node:test";

import { LINE } from "./main.ts";

test("entry is between 1 and 100 characters", () => {
  assert.ok(LINE.length >= 1);
  assert.ok(LINE.length <= 100);
});

test("entry is under 15 words", () => {
  const words = LINE.trim().split(/\s+/);
  assert.ok(words.length < 15);
});

test("entry is a single line", () => {
  assert.ok(!LINE.includes("\n"));
  assert.ok(!LINE.includes("\r"));
});
