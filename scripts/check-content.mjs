import { readFileSync, existsSync } from "node:fs";
const required = ["index.html", "styles.css", "app.js", "capacitor.config.json"];
for (const file of required) {
  if (!existsSync(file)) throw new Error("Missing required app file: " + file);
}
const app = readFileSync("app.js", "utf8");
for (const token of ["واجبات الصلاة الأحد عشر", "كيفية الوضوء الواجب", "كيفية التيمم وشروطه", "الأغسال المستحبة الثابتة"]) {
  if (!app.includes(token)) throw new Error("Missing learning module: " + token);
}
console.log("Content and app shell checks passed.");