import { Role } from "./generated/prisma/enums";
import { prisma } from "./lib/prisma";
import crypto from "node:crypto";

function sha256(message: string) {
  return crypto.createHash("sha256")
    .update(message, "utf8")
    .digest("hex");
}

console.log(sha256("hello world"));
const salt = 'prisma';

async function main() {
  const user = await prisma.user.create({
    data: {
      accountName: "www",
      email: "alice@prisma.io",
      role: Role.USER,
      hash: sha256(`${salt}_admin123`),
      salt: salt,
    },
  });
  console.log("Created user:", user);

  // Fetch all users with their posts
  const allUsers = await prisma.user.findMany({
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });