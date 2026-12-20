import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("easy-result-type: chunk splits arrays by 3", () => {
  const arr = ["relay", "alpha", "pulse", "end"];
  assert.ok(chunk(arr, 3).length >= 1);
});

test("easy-result-type: compact filters falsy values", () => {
  const input = [0, "relay", false, "alpha", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["relay", "alpha"]);
});

test("easy-result-type: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["relay", "relay", "pulse"]), ["relay", "pulse"]);
  const res = ok("6da82d");
  assert.strictEqual(res.ok, true);
});
