import bcrypt from "bcrypt";

const hash = process.argv[2];
const pass = process.argv[3];

if (!hash || !pass) {
  console.log("Usage: node scripts/check_bcrypt.mjs <bcryptHash> <password>");
  process.exit(1);
}

const ok = await bcrypt.compare(pass, hash);
console.log(ok ? "✅ MATCH" : "❌ NOT MATCH");
