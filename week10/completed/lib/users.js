import fs from "fs";
import path from "path";

// Our "database" is just a text file: data/users.json
// We read it every time, so editing the file changes the app right away.
export function getUsers() {
  const file = path.join(process.cwd(), "data", "users.json");
  return JSON.parse(fs.readFileSync(file, "utf8"));
}
