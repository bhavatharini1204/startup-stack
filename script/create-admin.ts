import bcrypt from "bcrypt";
import mongoose from "mongoose";
import { connectDB } from "../server/db";
import { UserModel } from "../server/models";

function readArg(flag: string) {
  const index = process.argv.indexOf(flag);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

async function main() {
  const name = readArg("--name") || "System Admin";
  const email = readArg("--email");
  const password = readArg("--password");

  if (!email || !password) {
    console.error("Usage: npm.cmd run create-admin -- --email admin@company.com --password Admin@12345 --name \"System Admin\"");
    process.exit(1);
  }

  await connectDB();

  const existingUser = await UserModel.findOne({ email }).lean();
  const passwordHash = await bcrypt.hash(password, 10);

  if (existingUser) {
    await UserModel.updateOne(
      { email },
      { $set: { name, role: "admin", passwordHash } },
    );
    console.log(`Updated existing user ${email} to admin.`);
  } else {
    await UserModel.create({
      name,
      email,
      passwordHash,
      role: "admin",
    });
    console.log(`Created admin user ${email}.`);
  }

  await mongoose.disconnect();
  console.log("Done.");
}

main().catch(async (error) => {
  console.error("Failed to create admin:", error);
  await mongoose.disconnect();
  process.exit(1);
});
