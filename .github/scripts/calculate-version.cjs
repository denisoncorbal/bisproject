const { execFileSync } = require("child_process");
const fs = require("fs");

function git(...args) {
  return execFileSync("git", args, {
    encoding: "utf8",
  }).trim();
}

function output(name, value) {
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `${name}=${value}\n`);
}

function getLastTag() {
  try {
    return git(
      "describe",
      "--tags",
      "--abbrev=0",
      "--match",
      "v[0-9]*",
      "origin/release",
    );
  } catch {
    return null;
  }
}

function calculateBump(commits) {
  let bump = 0;

  for (const commit of commits) {
    const header = commit.split("\n")[0];

    const match = header.match(/^([a-z][a-z0-9-]*)(?:\([^)]+\))?(!)?:\s/i);

    if (!match) continue;

    const type = match[1].toLowerCase();
    const breaking = Boolean(match[2]) || /BREAKING[ -]CHANGE:\s/i.test(commit);

    if (breaking) {
      bump = Math.max(bump, 3);
    } else if (type === "feat") {
      bump = Math.max(bump, 2);
    } else if (type === "fix" || type === "perf") {
      bump = Math.max(bump, 1);
    }
  }

  return bump;
}

function incrementVersion(version, bump) {
  const [major, minor, patch] = version.split(".").map(Number);

  if (bump === 3) {
    return `${major + 1}.0.0`;
  }

  if (bump === 2) {
    return `${major}.${minor + 1}.0`;
  }

  if (bump === 1) {
    return `${major}.${minor}.${patch + 1}`;
  }

  return version;
}

function main() {
  const lastTag = getLastTag();

  // Primeira versão do projeto
  if (!lastTag) {
    console.log("Nenhuma tag encontrada.");
    console.log("Utilizando versão inicial 0.1.0.");

    output("version", "0.1.0");
    return;
  }

  const currentVersion = lastTag.replace(/^v/, "");

  // Encontra a base comum entre a tag e develop.
  // Isso também funciona quando a tag está em um
  // merge commit da branch release.
  const baseCommit = git("merge-base", lastTag, "origin/develop");

  const commits = git(
    "log",
    "--no-merges",
    "--format=%B%x00",
    `${baseCommit}..origin/develop`,
  )
    .split("\0")
    .filter(Boolean);

  const bump = calculateBump(commits);

  const nextVersion = incrementVersion(currentVersion, bump);

  console.log(`Última versão: ${currentVersion}`);
  console.log(`Incremento: ${bump}`);
  console.log(`Próxima versão: ${nextVersion}`);

  output("version", nextVersion);
}

main();
