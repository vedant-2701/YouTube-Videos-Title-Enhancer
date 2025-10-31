/*  Step 5: Sends formatted email with improved video titles using resend
    Use resend API to send an email to the user with the improved titles
*/

import { EventConfig } from "motia";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL;

export const config: EventConfig = {
    name: "ErrorNotification",
    type: "event",
    subscribes: [
        "yt.channel.error",
        "yt.titles.error",
        "yt.videos.error",
        "yt.email.error",
    ], // what event this step listens to
    emits: ["yt.error.notified"], // what event this step listens to
};

export const handler = async (eventData: any, { emit, logger, state }: any) => {
    try {
        const data = eventData || {};

        const jobId = data.jobId;
        const email = data.email;
        const channelName = data.channelName;
        const errorMessage = data.error || "An unknown error occurred.";

        logger.info("Received Error Notification event", {
            jobId,
            email,
            errorMessage,
        });

        // Check if Resend's API_KEY is available in env
        if (!RESEND_API_KEY) {
            throw new Error("Resend API key is not configured.");
        }

        // Check if Resend's Email is available in env
        if (!RESEND_FROM_EMAIL) {
            throw new Error("Resend email is not configured.");
        }

        const emailText: string = `Hello,

We wanted to inform you that there was an error while processing your request for your channel: "${channelName}".
Error Details: ${errorMessage}
Please try again later or contact support if the issue persists.

Best regards,
YT Title Generator Team`;

        const emailResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${RESEND_API_KEY}`,
            },
            body: JSON.stringify({
                from: `YT Title Generator <${RESEND_FROM_EMAIL}>`,
                to: [email],
                subject: `Error Notification for your YouTube Title Request`,
                text: emailText,
            }),
        });

        // Check for errors in the response
        if (!emailResponse.ok) {
            const errorDetails = await emailResponse.json();
            logger.error("Error response from Resend API", {
                status: emailResponse?.status,
                errorDetails,
            });
            throw new Error(
                `Resend API error: ${errorDetails?.statusCode} - ${errorDetails.message}`
            );
        }

        // Parse email response into json
        const emailResult = await emailResponse.json();

        logger.info("Email sent successfully", {
            jobId,
            emailId: emailResult.id,
            emailResult,
        });

        // Emit event indicating videos have been fetched
        await emit({
            topic: "yt.error.notified",
            data: {
                jobId,
                email,
                emailId: emailResult.id,
            },
        });
    } catch (error: any) {
        logger.error("Error in SendEmail step", {
            error: error.message,
            stack: error.stack,
        });
    }
};
