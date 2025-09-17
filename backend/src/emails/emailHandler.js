import { resendClient, sender } from "../utils/resend.js";
import { createWelcomeEmailTemplate } from "../emails/emailTemplate.js";

export const sendWelcomeEmail = async (email, name, clientUrl) => {
  const { data, error } = await resendClient.emails.send({
    from: `${sender.name} <${sender.email}>`,
    to: email,
    subject: "welcome to ChatHive",
    html: createWelcomeEmailTemplate(name, clientUrl),
  });

  if (error) {
    console.log("Error while sending email");
    throw new Error("Failed to send email");
  }

  console.log("Email sent Successfully");
};
