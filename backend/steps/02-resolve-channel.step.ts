/*  Step 2: Resolve Channel
    Use YouTube API to resolve channel name to channel ID
*/

import { EventConfig } from "motia";

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

export const config: EventConfig = {
    name: "ResolveChannel",
    type: "event",
    subscribes: ["yt.submit"], // what event this step listens to
    emits: ["yt.channel.resolved", "yt.channel.error"], // what event this step listens to
};

export const handler = async (eventData: any, { emit, logger, state }: any) => {
    let jobId: string | undefined;
    let email: string | undefined;

    try {
        // get the data from the event or it can be an empty object
        const data = eventData || {};

        // Extract jobId and email and channel name from data
        jobId = data.jobId;
        email = data.email;
        const channel = data.channel;

        logger.info("Received ResolveChannel event", { jobId, email, channel });

        // Check if Youtube's API_KEY is available in env
        if (!YOUTUBE_API_KEY) {
            throw new Error("YouTube API key is not configured.");
        }

        // Get jobData from state using jobId
        const jobData = await state.get(`job: ${jobId}`);

        // Update state to indicate channel resolution is in progress
        await state.set(`job: ${jobId}`, {
            ...jobData,
            status: "resolving_channel",
        });

        let channelId: string | null = null;
        let channelName: string = "";

        // If the YT channel name is a handle (starting with @), we need to resolve it differently
        if (channel.startsWith("@")) {
            const handle = channel.substring(1); // remove '@' from the start

            const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&q=${encodeURIComponent(
                handle
            )}&key=${YOUTUBE_API_KEY}`;

            // Call YouTube Search API to resolve handle to channel ID
            const searchResponse = await fetch(searchUrl);

            // Convert response to JSON
            const searchData = await searchResponse.json();

            // Check if we got any results and extract channel ID
            if (searchData.items && searchData.items.length > 0) {
                channelId = searchData.items[0].snippet.channelId;
                channelName = searchData.items[0].snippet.title;
            }
        }
        // If directly channel name is provided
        else {
            const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&q=${encodeURIComponent(
                channel
            )}&key=${YOUTUBE_API_KEY}`;

            // Call YouTube Search API to resolve handle to channel ID
            const searchResponse = await fetch(searchUrl);

            // Convert response to JSON
            const searchData = await searchResponse.json();

            // Check if we got any results and extract channel ID
            if (searchData.items && searchData.items.length > 0) {
                channelId = searchData.items[0].snippet.channelId;
                channelName = searchData.items[0].snippet.title;
            }
        }

        // Check if channel ID is not present
        if (!channelId) {
            logger.error("Channel ID could not be resolved", { channel });
            // throw new Error("Channel ID could not be resolved from the provided channel name.");
            await state.set(`job: ${jobId}`, {
                ...jobData,
                status: "error",
                error: "Channel ID could not be resolved from the provided channel name.",
            });

            await emit({
                topic: "yt.channel.error",
                data: {
                    jobId,
                    email,
                },
            });
            return;
        }

        await emit({
            topic: "yt.channel.resolved",
            data: {
                jobId,
                email,
                channel,
                channelId,
                channelName,
            },
        });

        return;
    } catch (error: any) {
        // This has to be done because we are emitting an event yt.channel.error
        logger.error("Error in ResolveChannel step", error.message);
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
            error: error.message,
        });

        await emit({
            topic: "yt.channel.error",
            data: {
                jobId,
                email,
                error: error.message,
                message: "Failed to resolve channel name to ID.",
            },
        });
    }
};
