import mongoose from "mongoose";
import User from "../src/Models/User.js";
import "dotenv/config";

/**
 * Migration script to add username to existing users
 * Run this ONCE before deploying the new version
 * 
 * Usage: node migrations/add-username-to-users.js
 */

async function addUsernameToUsers() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Find users without username
    const usersWithoutUsername = await User.find({
      $or: [{ username: { $exists: false } }, { username: null }, { username: "" }],
    });

    console.log(`📊 Found ${usersWithoutUsername.length} users without username`);

    if (usersWithoutUsername.length === 0) {
      console.log("✅ All users already have usernames. Migration complete!");
      process.exit(0);
    }

    let successCount = 0;
    let errorCount = 0;

    for (const user of usersWithoutUsername) {
      try {
        // Generate username from email (part before @)
        let baseUsername = user.email.split("@")[0].toLowerCase();
        
        // Remove special characters and replace with underscore
        baseUsername = baseUsername.replace(/[^a-z0-9]/g, "_");
        
        // Ensure minimum length
        if (baseUsername.length < 3) {
          baseUsername = baseUsername + "_user";
        }

        // Ensure maximum length
        if (baseUsername.length > 30) {
          baseUsername = baseUsername.substring(0, 30);
        }

        // Check if username already exists
        let username = baseUsername;
        let counter = 1;
        
        while (await User.findOne({ username })) {
          username = `${baseUsername}_${counter}`;
          counter++;
          
          // Ensure it doesn't exceed max length
          if (username.length > 30) {
            username = `${baseUsername.substring(0, 25)}_${counter}`;
          }
        }

        // Update user with generated username
        user.username = username;
        await user.save();

        console.log(`✅ Updated user ${user.email} → username: ${username}`);
        successCount++;
      } catch (error) {
        console.error(`❌ Error updating user ${user.email}:`, error.message);
        errorCount++;
      }
    }

    console.log("\n📊 Migration Summary:");
    console.log(`   ✅ Successfully updated: ${successCount}`);
    console.log(`   ❌ Failed: ${errorCount}`);
    console.log(`   📝 Total processed: ${usersWithoutUsername.length}`);

    if (errorCount === 0) {
      console.log("\n✅ Migration completed successfully!");
    } else {
      console.log("\n⚠️  Migration completed with some errors. Please review above.");
    }

  } catch (error) {
    console.error("❌ Migration failed:", error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
}

// Run migration
addUsernameToUsers();
