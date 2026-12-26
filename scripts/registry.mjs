import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, relative, join } from "node:path";
import { parse } from "@babel/parser";
import { registryItemSchema, registrySchema } from "shadcn/schema";
import { catalog } from "../lib/catalog.ts";

const read = (path) => readFileSync(path, "utf8");
const { dependencies } = JSON.parse(read("package.json"));
const destination = (path) => path.replace(/^components\//, "");
const output = "public/r";
mkdirSync(output, { recursive: true });
function build({ slug, name, description }) {
  const files = new Map(),
    packages = new Set();
  function add(path) {
    if (files.has(path)) return;
    if (
      !/^(examples|components|hooks|lib)\//.test(path) ||
      path.includes("animate-ui")
    )
      throw Error("Unexpected source " + path);
    const target = destination(path);
    let content = read(path);
    files.set(path, null);
    if (/\.tsx?$/.test(path)) {
      const imports = [];
      const ast = parse(content, {
        sourceType: "module",
        plugins: ["typescript", "jsx"],
        createImportExpressions: true,
      });
      function visit(node) {
        if (!node || typeof node !== "object") return;
        if (
          node.type === "ImportDeclaration" ||
          node.type === "ImportExpression" ||
          node.type === "ExportAllDeclaration" ||
          (node.type === "ExportNamedDeclaration" && node.source)
        )
          imports.push(node.source);
        for (const child of Object.values(node)) visit(child);
      }
      visit(ast.program);
      for (const { value: spec, start, end } of imports.sort(
        (a, b) => b.start - a.start,
      )) {
        if (!spec.startsWith(".") && !spec.startsWith("@/")) {
          const pkg = spec
            .split("/")
            .slice(0, spec.startsWith("@") ? 2 : 1)
            .join("/");
          if (!["react", "react-dom"].includes(pkg)) {
            if (!dependencies[pkg]) throw Error("Missing dependency " + pkg);
            packages.add(pkg + "@" + dependencies[pkg]);
          }
          continue;
        }
        const base = spec.startsWith("@/")
          ? spec.slice(2)
          : join(dirname(path), spec);
        const dep = [base + ".ts", base + ".tsx", base].find(existsSync);
        if (!dep) throw Error(path + " misses " + spec);
        add(dep);
        const local = relative(dirname(target), destination(base));
        content =
          content.slice(0, start) +
          JSON.stringify(local.startsWith(".") ? local : "./" + local) +
          content.slice(end);
      }
    }
    files.set(path, {
      type: "registry:file",
      target: "@components/felix/" + target,
      path: target,
      content,
    });
  }
  add("examples/" + slug + ".tsx");
  add("components/theme.css");
  for (const [path, source] of [
    ["LICENSE", "LICENSE"],
    ["FLUID-LICENSE.txt", "scripts/FLUID-LICENSE.txt"],
  ]) {
    files.set(path, {
      type: "registry:file",
      target: "@components/felix/" + path,
      path,
      content: read(source),
    });
  }
  return registryItemSchema.parse({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: slug,
    title: name,
    description,
    type: "registry:component",
    dependencies: [...packages].sort(),
    files: [...files.values()],
  });
}
const index = [];
for (const item of catalog) {
  const result = build(item);
  const { name, title, description, type } = result;
  index.push({ name, title, description, type });
  writeFileSync(
    output + "/" + item.slug + ".json",
    JSON.stringify(result, null, 2) + "\n",
  );
}

const registry = registrySchema.parse({
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "felix-ui",
  homepage: "https://felix-ui.nbr8rcs5kh.workers.dev",
  items: index,
});
writeFileSync(output + "/registry.json", JSON.stringify(registry, null, 2) + "\n");
