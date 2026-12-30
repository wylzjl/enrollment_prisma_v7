import { Role, ActivityStatus, FileType, FileAttributeType } from "./generated/prisma/enums";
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
  // const user = await prisma.user.create({
  //   data: {
  //     accountName: "www",
  //     email: "alice@prisma.io",
  //     role: Role.USER,
  //     hash: sha256(`${salt}_admin123`),
  //     salt: salt,
  //   },
  // });
  // console.log("Created user:", user);
  // const file = await prisma.file.create({
  //   data: {
  //     name: 'haibao',
  //     type: FileType.IMAGE,
  //     attributeType: FileAttributeType.COVER,
  //     url: 'https://i0.hdslb.com/bfs/archive/1f35a62585dbfce6b5ce8a800d3e3349b5dcb1a2.png',
  //   }
  // })
  const activity = await prisma.activity.create({
    data: {
      status: ActivityStatus.PREPARE,
      publisherId: 1,
      content: '第一届羽毛球大赛',
      location: 'hz',
      fileId: 1,
      enrollmentStartTime: new Date('2026-12-31'),
      enrollmentEndTime: new Date('2027-01-20'),
      name: '比赛通知',
      maxParticipants: 128,
    }
  })
  // Fetch all users with their posts
  const allUsers = await prisma.user.findMany({
  });
  const allActivities = await prisma.activity.findMany({
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
  console.log("All allActivities:", JSON.stringify(allActivities, null, 2));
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