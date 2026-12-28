import { existsSync, readdirSync, mkdirSync, copyFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const source = "1798467486618.jpg";
const res = "android/app/src/main/res";
if (!existsSync(source)) throw new Error("The requested app icon is missing: " + source);
if (!existsSync(res)) throw new Error("Android resources folder not found: " + res);

const densityDirs = readdirSync(res).filter(name => name.startsWith("mipmap-"));
if (densityDirs.length === 0) throw new Error("No Android mipmap resource folders were generated.");

for (const dirName of densityDirs) {
  const dir = join(res, dirName);
  for (const file of readdirSync(dir)) {
    if (/^ic_launcher(_round|_foreground)?\.(png|webp|jpg|jpeg|xml)$/i.test(file)) {
      unlinkSync(join(dir, file));
    }
  }
  // Adaptive XML launchers are removed; Android falls back to the supplied density bitmap.
  if (!dirName.includes("anydpi")) {
    copyFileSync(source, join(dir, "ic_launcher.jpg"));
    copyFileSync(source, join(dir, "ic_launcher_round.jpg"));
  }
}
console.log("Installed repository icon 1798467486618.jpg as Android launcher and round icons.");
