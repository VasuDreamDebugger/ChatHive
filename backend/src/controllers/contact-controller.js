import mongoose from "mongoose";
import Relationship from "../Models/Relationship.js";
import User from "../Models/User.js";
import {
  normalizeUserPair,
  getRelationship,
  getAcceptedContactIds,
} from "../helpers/relationship-helper.js";

/**
 * Send a contact request to another user
 * POST /api/contacts/request
 * Body: { targetUserId: string }
 */
export const sendContactRequest = async (req, res) => {
  try {
    const currentUserId = req.userInfo._id;
    const { targetUserId } = req.body;

    // Validation
    if (!targetUserId) {
      return res.status(400).json({ message: "Target user ID is required" });
    }

    if (!mongoose.Types.ObjectId.isValid(targetUserId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    // Check if target user exists
    const targetUser = await User.findById(targetUserId);
    if (!targetUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Cannot send request to yourself
    if (currentUserId.toString() === targetUserId.toString()) {
      return res
        .status(400)
        .json({ message: "Cannot send request to yourself" });
    }

    // Check if relationship already exists
    const existingRelationship = await getRelationship(
      currentUserId,
      targetUserId
    );

    if (existingRelationship) {
      if (existingRelationship.status === "accepted") {
        return res
          .status(400)
          .json({ message: "You are already contacts with this user" });
      } else if (existingRelationship.status === "pending") {
        return res
          .status(400)
          .json({ message: "Contact request already sent" });
      } else if (existingRelationship.status === "rejected") {
        // Allow sending request again after rejection
        existingRelationship.status = "pending";
        existingRelationship.actionUser = currentUserId;
        await existingRelationship.save();
        return res.status(200).json({
          message: "Contact request sent",
          relationship: existingRelationship,
        });
      }
    }

    // Create new relationship request
    const { user1, user2 } = normalizeUserPair(currentUserId, targetUserId);

    const newRelationship = new Relationship({
      user1,
      user2,
      status: "pending",
      actionUser: currentUserId,
    });

    await newRelationship.save();

    res.status(201).json({
      message: "Contact request sent successfully",
      relationship: newRelationship,
    });
  } catch (error) {
    console.error("Error in sendContactRequest:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * Respond to a contact request (accept or reject)
 * POST /api/contacts/respond
 * Body: { relationshipId: string, action: "accept" | "reject" }
 */
export const respondToRequest = async (req, res) => {
  try {
    const currentUserId = req.userInfo._id;
    const { relationshipId, action } = req.body;

    // Validation
    if (!relationshipId || !action) {
      return res.status(400).json({
        message: "Relationship ID and action are required",
      });
    }

    if (!["accept", "reject"].includes(action)) {
      return res.status(400).json({
        message: 'Action must be "accept" or "reject"',
      });
    }

    if (!mongoose.Types.ObjectId.isValid(relationshipId)) {
      return res.status(400).json({ message: "Invalid relationship ID" });
    }

    // Find the relationship
    const relationship = await Relationship.findById(relationshipId);
    if (!relationship) {
      return res.status(404).json({ message: "Relationship not found" });
    }

    // Check if current user is involved in this relationship
    const currentUserIdStr = currentUserId.toString();
    const isUser1 = relationship.user1.toString() === currentUserIdStr;
    const isUser2 = relationship.user2.toString() === currentUserIdStr;

    if (!isUser1 && !isUser2) {
      return res.status(403).json({
        message: "You are not authorized to respond to this request",
      });
    }

    // Check if already accepted
    if (relationship.status === "accepted") {
      return res.status(400).json({
        message: "This request has already been accepted",
      });
    }

    // Check if the request is pending
    if (relationship.status !== "pending") {
      return res.status(400).json({
        message: "This request is not pending",
      });
    }

    // Process the action
    if (action === "accept") {
      relationship.status = "accepted";
      relationship.actionUser = currentUserId;
      await relationship.save();

      res.status(200).json({
        message: "Contact request accepted",
        relationship,
      });
    } else {
      // Reject - delete the relationship
      await Relationship.findByIdAndDelete(relationshipId);

      res.status(200).json({
        message: "Contact request rejected",
      });
    }
  } catch (error) {
    console.error("Error in respondToRequest:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * Get all accepted contacts for current user
 * GET /api/contacts
 */
export const getAcceptedContacts = async (req, res) => {
  try {
    const currentUserId = req.userInfo._id;
    const currentUserIdStr = currentUserId.toString();

    const relationships = await Relationship.find({
      $or: [
        { user1: currentUserIdStr, status: "accepted" },
        { user2: currentUserIdStr, status: "accepted" },
      ],
    });

    // Extract contact user IDs
    const contactIds = relationships.map((rel) => {
      return rel.user1.toString() === currentUserIdStr
        ? rel.user2
        : rel.user1;
    });

    // Fetch user details
    const contacts = await User.find({
      _id: { $in: contactIds },
    }).select("-password");

    res.status(200).json({ contacts });
  } catch (error) {
    console.error("Error in getAcceptedContacts:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * Get pending incoming contact requests
 * GET /api/contacts/pending
 */
export const getPendingRequests = async (req, res) => {
  try {
    const currentUserId = req.userInfo._id;
    const currentUserIdStr = currentUserId.toString();

    const relationships = await Relationship.find({
      $or: [
        { user1: currentUserIdStr, status: "pending" },
        { user2: currentUserIdStr, status: "pending" },
      ],
    }).populate("actionUser", "-password");

    // Filter to only show requests where current user is NOT the action user
    // (i.e., incoming requests)
    const incomingRequests = relationships.filter(
      (rel) => rel.actionUser._id.toString() !== currentUserIdStr
    );

    // Populate sender details
    const requestsWithSender = await Promise.all(
      incomingRequests.map(async (rel) => {
        const senderId =
          rel.user1.toString() === currentUserIdStr ? rel.user2 : rel.user1;
        const sender = await User.findById(senderId).select("-password");

        return {
          _id: rel._id,
          sender,
          createdAt: rel.createdAt,
          status: rel.status,
        };
      })
    );

    res.status(200).json({ requests: requestsWithSender });
  } catch (error) {
    console.error("Error in getPendingRequests:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * Get sent pending contact requests
 * GET /api/contacts/sent
 */
export const getSentRequests = async (req, res) => {
  try {
    const currentUserId = req.userInfo._id;
    const currentUserIdStr = currentUserId.toString();

    const relationships = await Relationship.find({
      actionUser: currentUserIdStr,
      status: "pending",
    });

    // Get recipient details
    const requestsWithRecipient = await Promise.all(
      relationships.map(async (rel) => {
        const recipientId =
          rel.user1.toString() === currentUserIdStr ? rel.user2 : rel.user1;
        const recipient = await User.findById(recipientId).select("-password");

        return {
          _id: rel._id,
          recipient,
          createdAt: rel.createdAt,
          status: rel.status,
        };
      })
    );

    res.status(200).json({ requests: requestsWithRecipient });
  } catch (error) {
    console.error("Error in getSentRequests:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
