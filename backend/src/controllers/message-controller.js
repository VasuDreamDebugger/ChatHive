import Message from "../Models/Message.js";
import User from "../Models/User.js";
import { getRecieverSocketId, io } from "../utils/socket.js";
import { canUsersChat, getAcceptedContactIds } from "../helpers/relationship-helper.js";

export const getAllContacts = async (req, res) => {
  try {
    const loggedInUserId = req.userInfo._id;
    console.log("deleting messages");
     

    console.log("getting all contacts");
    const allContacts = await User.find({
      _id: { $ne: loggedInUserId },
    }).select("-password");

    res.status(200).json({
      data: allContacts,
    });
  } catch (error) {
    console.error("error to get contacts", error.stack);
  }
};

export const getMessagesByUserId = async (req, res) => {
  try {
    const myId = req.userInfo._id;
    const { id: userToChatId } = req.params;

    // Check if users have an accepted relationship
    const canChat = await canUsersChat(myId, userToChatId);
    if (!canChat) {
      return res.status(403).json({ 
        message: "Cannot view messages. You must be contacts to chat." 
      });
    }

    const messagesBetweenUs = await Message.find({
      $or: [
        { senderId: myId, receiverId: userToChatId },
        { senderId: userToChatId, receiverId: myId },
      ],
    });

    res.status(200).json({
      messages: messagesBetweenUs,
    });
  } catch (error) {
    console.error("Error while getting messages", error.stack);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const myId = req.userInfo._id;
    const receiverId = req.params.id;

    const { text, image } = req.body;
    console.log("sendMessages ", myId, "  ", receiverId);
    console.log("text", text);

    // Check if users have an accepted relationship
    const canChat = await canUsersChat(myId, receiverId);
    if (!canChat) {
      return res.status(403).json({ 
        message: "Cannot send message. You must be contacts to chat." 
      });
    }

    let imageUrl;

    // if (image) {
    //   const uploadResponse = await cloudinary.uploader.upload(image);
    //   imageUrl = uploadResponse.secure_url;
    // }

    const newMessage = new Message({
      senderId: myId,
      receiverId: receiverId,
      text,
      // image: imageUrl,
    });

    await newMessage.save();
    //todo : send mesg in real time with socket.io
    const recieverSocketId = getRecieverSocketId(receiverId);
    if (recieverSocketId) {
      io.to(recieverSocketId).emit("newMessage", newMessage);
    }

    res
      .status(201)
      .json({ message: "msg sent successfully", data: newMessage });
  } catch (error) {
    console.error("error to send message", error.stack);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getChatPartners = async (req, res) => {
  try {
    const loggedInUserId = req.userInfo._id;

    // Get accepted contact IDs
    const contactIds = await getAcceptedContactIds(loggedInUserId);

    // Get messages with those contacts
    const getMyChats = await Message.find({
      $or: [
        { senderId: loggedInUserId, receiverId: { $in: contactIds } },
        { senderId: { $in: contactIds }, receiverId: loggedInUserId }
      ],
    });

    const chatPartnersId = [
      ...new Set(
        getMyChats.map((msg) =>
          msg.senderId.toString() === loggedInUserId.toString()
            ? msg.receiverId.toString()
            : msg.senderId.toString()
        )
      ),
    ];

    const chatPartners = await User.find({
      _id: { $in: chatPartnersId },
    }).select("-password");

    res.status(200).json(chatPartners);
  } catch (error) {
    console.error("error to get partners", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

