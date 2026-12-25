// Draws this year's tree. Reads its settings from the environment; grow.sh and action.yml set them.
// By hand: OMT_USERNAME=octocat OMT_COMMITS=200 node grow.mjs
// OMT_USERNAME  whose tree          OMT_EVERY  commits per decoration (30)
// OMT_SEASON    Winter, Spring, Summer or Autumn instead of today's
// OMT_PLANTED   fixed planting time OMT_TOKEN  GitHub token, or set OMT_COMMITS to skip GitHub
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { seasonOf } from "./seasons.mjs";
import { renderTree, traits } from "./tree.mjs";

// A tree keeps its planting time for the rest of the year, then a new one is planted.
export function plant({ input = "", saved = "", now = new Date() }) {
  if (input) return input;
  const kept = saved.trim();
  if (kept.slice(0, 4) === String(now.getUTCFullYear())) return kept;
  return now.toISOString().replace(/\.\d+Z$/, "Z");
}

async function countCommits(login, year, token) {
  if (!token) throw new Error("no token: set OMT_TOKEN, or OMT_COMMITS to try a number");
  const res = await fetch(process.env.GITHUB_GRAPHQL_URL ?? "https://api.github.com/graphql", {
    method: "POST",
    signal: AbortSignal.timeout(20000),
    headers: { authorization: `bearer ${token}`, "user-agent": "oh-my-tree" },
    body: JSON.stringify({
      query: "query($login:String!,$from:DateTime!,$to:DateTime!){user(login:$login){contributionsCollection(from:$from,to:$to){contributionCalendar{totalContributions}}}}",
      variables: { login, from: `${year}-01-01T00:00:00Z`, to: `${year}-12-31T23:59:59Z` },
    }),
  });
  const total = res.ok ? (await res.json()).data?.user?.contributionsCollection.contributionCalendar.totalContributions : undefined;
  if (total === undefined) throw new Error(`could not read the contributions of ${login} (HTTP ${res.status})`);
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const env = process.env, name = env.OMT_USERNAME ?? "";
  const saved = existsSync("planted.txt") ? readFileSync("planted.txt", "utf8") : "";
  const planted = plant({ input: env.OMT_PLANTED, saved });
  const t = traits(name, planted);
  const commits = env.OMT_COMMITS ? Number(env.OMT_COMMITS) : await countCommits(name, planted.slice(0, 4), env.OMT_TOKEN);
  // Draw first: a failure must not leave a half-written tree behind.
  const season = env.OMT_SEASON || seasonOf(new Date());
  const svg = renderTree(name, planted, commits, Number(env.OMT_EVERY || 30), season);
  writeFileSync("tree.svg", svg);
  writeFileSync("planted.txt", `${planted}\n`);
  const { tree, pet } = t.year[season] ?? { tree: { name: `${t.shape} ${t.species.name}` }, pet: t.pet };
  console.log(`${season}, ${name}: ${tree.name} with a ${pet.name} and a ${t.bird.name}, planted ${planted}, ${commits} commits, ${svg.match(/>(\d+\/\d+)</)[1]} decorations`);
}
