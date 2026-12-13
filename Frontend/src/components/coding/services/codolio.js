const API_URL = "https://api.codolio.com/profile";

// Match Codolio's totals: sum platform questions/contests and merge calendar days.
export function parseCodolioStats(payload, username) {
  const data = payload?.data;
  const platforms = data?.platformProfiles?.platformProfiles;
  if (payload?.status?.success !== true || data?.profileName !== username || !Array.isArray(platforms)) {
    throw new Error("Unexpected Codolio profile response");
  }

  const activeDays = new Set();
  let problems = 0;
  let contests = 0;

  for (const platform of platforms) {
    const count = platform.totalQuestionStats?.totalQuestionCounts;
    if (!Number.isSafeInteger(count) || count < 0) {
      throw new Error("Codolio question count is unavailable");
    }
    problems += count;

    const activity = platform.contestActivityStats;
    for (const key of ["contestActivityList", "dsaContestActivityList"]) {
      const entries = activity?.[key];
      if (entries != null && !Array.isArray(entries)) {
        throw new Error("Unexpected Codolio contest activity");
      }
      contests += entries?.length ?? 0;
    }

    const calendar = platform.dailyActivityStatsResponse?.submissionCalendar;
    if (calendar == null || typeof calendar !== "object" || Array.isArray(calendar)) {
      throw new Error("Codolio activity calendar is unavailable");
    }
    for (const [day, submissions] of Object.entries(calendar)) {
      if (!Number.isFinite(submissions) || submissions < 0) {
        throw new Error("Unexpected Codolio submission count");
      }
      if (submissions > 0) activeDays.add(day);
    }
  }

  return { problems, contests, days: activeDays.size };
}

export async function fetchCodolioStats(username, signal) {
  const url = new URL(API_URL);
  url.searchParams.set("userKey", username);
  const response = await fetch(url, {
    signal,
    credentials: "omit",
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Codolio returned ${response.status}`);
  return parseCodolioStats(await response.json(), username);
}
