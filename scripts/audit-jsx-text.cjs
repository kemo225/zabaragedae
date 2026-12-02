const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

const roots = ["app", "src"];
const attrNames = new Set(["alt", "aria-label", "title", "placeholder", "label"]);

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== ".next" && entry.name !== "admin") walk(full, files);
    } else if (/\.tsx$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const findings = [];
for (const file of roots.flatMap((root) => walk(root))) {
  const source = fs.readFileSync(file, "utf8");
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  function visit(node) {
    if (ts.isJsxText(node)) {
      const value = node.text.trim().replace(/\s+/g, " ");
      if (/[A-Za-zÀ-ž]/.test(value)) {
        findings.push(`${file}:${ast.getLineAndCharacterOfPosition(node.getStart()).line + 1}: ${value}`);
      }
    }
    if (ts.isJsxAttribute(node) && attrNames.has(node.name.getText(ast))) {
      if (node.initializer && ts.isStringLiteral(node.initializer)) {
        findings.push(`${file}:${ast.getLineAndCharacterOfPosition(node.getStart()).line + 1}: ${node.name.getText(ast)}=${node.initializer.text}`);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
}
process.stdout.write(findings.join("\n") + `\n\n${findings.length} untranslated JSX candidates\n`);
