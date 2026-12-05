const fs = require("fs");

const version = process.argv[2];

if (!/^\d+\.\d+\.\d+$/.test(version || "")) {
  throw new Error("Versão inválida: " + version);
}

function updateJson(path) {
  if (!fs.existsSync(path)) return;

  const json = JSON.parse(fs.readFileSync(path, "utf8"));

  json.version = version;

  // Atualiza a versão raiz do lockfile npm
  if (json.packages && json.packages[""]) {
    json.packages[""].version = version;
  }

  fs.writeFileSync(path, JSON.stringify(json, null, 2) + "\n");

  console.log(`Atualizado: ${path}`);
}

updateJson("frontend/package.json");
updateJson("frontend/package-lock.json");
updateJson("frontend/npm-shrinkwrap.json");
