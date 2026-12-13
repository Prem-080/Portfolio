import assert from "node:assert/strict";
import { test } from "node:test";
import { fetchCodolioStats, parseCodolioStats } from "./codolio.js";

function profile(platforms) {
  return { status: { success: true }, data: { profileName: "Prem080", platformProfiles: { platformProfiles: platforms } } };
}

function platform(problems, calendar, contests = null) {
  return {
    totalQuestionStats: { totalQuestionCounts: problems },
    dailyActivityStatsResponse: { submissionCalendar: calendar },
    contestActivityStats: contests,
  };
}

test("combines platforms without counting the same active day twice", () => {
  const payload = profile([
    platform(235, { "1706832000": 4, "1706918400": 0 }, { contestActivityList: [{}, {}] }),
    platform(11, { "1706832000": 2, "1707004800": 1 }, { dsaContestActivityList: [{}] }),
  ]);
  assert.deepEqual(parseCodolioStats(payload, "Prem080"), { problems: 246, contests: 3, days: 2 });
});

test("preserves genuine zero counts", () => {
  assert.deepEqual(parseCodolioStats(profile([platform(0, {})]), "Prem080"), { problems: 0, contests: 0, days: 0 });
});

test("rejects failed, mismatched, or incomplete data so saved stats survive", () => {
  for (const payload of [
    {},
    { status: { success: false } },
    { ...profile([]), data: { profileName: "someoneElse", platformProfiles: { platformProfiles: [] } } },
    profile([platform(null, {})]),
    profile([platform(12, null)]),
    profile([platform(12, { day: "invalid" })]),
  ]) {
    assert.throws(() => parseCodolioStats(payload, "Prem080"));
  }
});

test("fetches public data without credentials and passes cancellation through", async t => {
  const controller = new AbortController();
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url.origin, "https://api.codolio.com");
    assert.equal(url.searchParams.get("userKey"), "Prem080");
    assert.equal(options.credentials, "omit");
    assert.equal(options.signal, controller.signal);
    return { ok: true, json: async () => profile([platform(10, { day: 1 })]) };
  });
  assert.deepEqual(await fetchCodolioStats("Prem080", controller.signal), { problems: 10, contests: 0, days: 1 });
});

test("rejects HTTP failures rather than replacing numbers with zeros", async t => {
  t.mock.method(globalThis, "fetch", async () => ({ ok: false, status: 503 }));
  await assert.rejects(fetchCodolioStats("Prem080"), /503/);
});
