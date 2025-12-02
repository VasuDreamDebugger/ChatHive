import Relationship from "../Models/Relationship.js";

/**
 * Normalizes user ID pair so smaller ID is always user1
 * This ensures consistent ordering and prevents duplicate relationships
 */
export function normalizeUserPair(userId1, userId2) {
  const id1 = userId1.toString();
  const id2 = userId2.toString();
  
  if (id1 === id2) {
    throw new Error("Cannot create relationship with yourself");
  }
  
  return id1 < id2 
    ? { user1: id1, user2: id2 } 
    : { user1: id2, user2: id1 };
}

/**
 * Checks if two users have an accepted relationship
 * Returns true if users can chat, false otherwise
 */
export async function canUsersChat(userId1, userId2) {
  try {
    const { user1, user2 } = normalizeUserPair(userId1, userId2);
    
    const relationship = await Relationship.findOne({
      user1,
      user2,
      status: "accepted",
    });
    
    return !!relationship;
  } catch (error) {
    console.error("Error in canUsersChat:", error);
    return false;
  }
}

/**
 * Gets the relationship between two users (if exists)
 */
export async function getRelationship(userId1, userId2) {
  try {
    const { user1, user2 } = normalizeUserPair(userId1, userId2);
    
    const relationship = await Relationship.findOne({
      user1,
      user2,
    });
    
    return relationship;
  } catch (error) {
    console.error("Error in getRelationship:", error);
    return null;
  }
}

/**
 * Gets all accepted contact IDs for a user
 */
export async function getAcceptedContactIds(userId) {
  try {
    const userIdStr = userId.toString();
    
    const relationships = await Relationship.find({
      $or: [
        { user1: userIdStr, status: "accepted" },
        { user2: userIdStr, status: "accepted" },
      ],
    });
    
    const contactIds = relationships.map((rel) => {
      // Return the other user's ID
      return rel.user1.toString() === userIdStr 
        ? rel.user2.toString() 
        : rel.user1.toString();
    });
    
    return contactIds;
  } catch (error) {
    console.error("Error in getAcceptedContactIds:", error);
    return [];
  }
}
