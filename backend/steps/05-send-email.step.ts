/*  Step 5: Sends formatted email with improved video titles using resend
    Use resend API to send an email to the user with the improved titles
*/

import { EventConfig } from "motia";
import { generateEmailText } from "../helper/generateEmailText";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL;

export const config: EventConfig = {
    name: "SendEmail",
    type: "event",
    subscribes: ["yt.titles.ready"], // what event this step listens to
    emits: ["yt.email.sent", "yt.email.error"], // what event this step listens to
};

export const handler = async (eventData: any, { emit, logger, state }: any) => {
    let jobId: string | undefined;
    let email: string | undefined;

    try {
        // get the data from the event or it can be an empty object
        const data = eventData || {};

        // Extract jobId, email, channelId, and channelName from data
        jobId = data.jobId;
        email = data.email;
        const channelId = data.channelId;
        const channelName = data.channelName;
        const improvedTitles = data.improvedTitles;

        logger.info("Received SendEmail event", { jobId, email, channelId, channelName, improvedTitlesCount: improvedTitles.length });

        // Check if Resend's API_KEY is available in env
        if (!RESEND_API_KEY) {
            throw new Error("Resend API key is not configured.");
        }

        // Check if Resend's Email is available in env
        if (!RESEND_FROM_EMAIL) {
            throw new Error("Resend email is not configured.");
        }

        // Get jobData from state using jobId
        const jobData = await state.get(`job: ${jobId}`);

        // Update state to indicate channel resolution is in progress
        await state.set(`job: ${jobId}`, {
            ...jobData,
            status: "sending_email",
        });

        const emailText: string = generateEmailText(channelName, improvedTitles);

        const emailResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${RESEND_API_KEY}`,
            },
            body: JSON.stringify({
                from: `YT Title Generator <${RESEND_FROM_EMAIL}>`,
                to: [email],
                subject: `Improved YouTube Titles for Your Channel: ${channelName}`,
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
            throw new Error(`Resend API error: ${errorDetails?.statusCode} - ${errorDetails?.message}`);
        }

        // Parse email response into json
        const emailResult = await emailResponse.json();
        
        logger.info("Email sent successfully", { jobId, emailId: emailResult.id, emailResult });

        // Update state to indicate videos fetched successfully
        await state.set(`job: ${jobId}`, {
            ...jobData,
            status: "completed",
            // videos,
            emailId: emailResult.id,
            completedAt: new Date().toISOString(),
        });

        // Emit event indicating videos have been fetched
        await emit({
            topic: "yt.email.sent",
            data: {
                jobId,
                email,
                emailId: emailResult.id,
            },
        });

    } catch (error: any) {
        // This has to be done because we are emitting an event yt.channel.error
        logger.error("Error in SendEmail step", error?.message);

        if (!jobId || !email) {
            logger.error("Missing jobId or email in error handling");
            return;
        }

        // Update state with error information
        // get existing job data
        const jobData = await state.get(`job: ${jobId}`);

        // update state with error and existing data
        await state.set(`job: ${jobId}`, {
            ...jobData,
            status: "error",
            error: error?.message,
        });

        await emit({
            topic: "yt.email.error",
            data: {
                jobId,
                email,
                error: error.message,
                message: "Failed to send email with improved titles.",
            },
        });
    }
};
