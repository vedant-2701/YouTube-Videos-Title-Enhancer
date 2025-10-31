/*  Step 1: Submit Channel
    Accept channel name to start the workflow 
*/

import { ApiRouteConfig } from "motia";
import { SubmitRequest } from "../types/index";
import { corsMiddleware } from "../middlewares/cors.middleware";

export const config: ApiRouteConfig = {
    name: "SubmitChannel",
    type: "api",
    path: "/submit",
    method: "POST",
    emits: ["yt.submit"],   // what type of event this route emits
    middleware: [corsMiddleware],
};



export const handler = async (req: any, { emit, logger, state }: any) => {
    try {
        // print request body for debugging
        logger.info("Received SubmitChannel request", req.body);

        // Destructure channel and email from request body
        // const { channel, email }: SubmitRequest = await req.body;
        const { channel, email } = req.body as SubmitRequest;

        if (!channel || !email) {
            return {
                status: 400,
                body: {
                    success: false,
                    error: "Missing required fields: Channel and email are required.",
                },
            };
        }

        // Validate email format (simple regex)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return {
                status: 400,
                body: {
                    success: false,
                    error: "Invalid email format.",
                },
            };
        }

        // Create a jobId
        const jobId = `job_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

        // Set the state for the job
        // state is for storing data related to the workflow and providing to other steps
        await state.set(`job: ${jobId}`, {
            jobId,
            channel,
            email,
            status: "queued",
            createdAt: new Date().toISOString(),
        });

        logger.info(`Job ${jobId} created for channel: ${channel} and email: ${email}`);

        // Emit the event to start the workflow
        // events are for triggering other steps in the workflow
        await emit({
            topic: "yt.submit", 
            data: { 
                jobId, 
                channel, 
                email 
            } 
        });

        return {
            status: 202,
            body: {
                success: true,
                message: "Channel submission received and processing started. Your request has been queued. You will receive an email once the titles are ready.",
                jobId,
            },
        };

    } catch (error: any) {
        logger.error("Error in SubmitChannel handler:", error.message);
        // throw error;
        return {
            status: 500,
            body: {
                success: false,
                error: "Internal Server Error",
            },
        };
    }
};