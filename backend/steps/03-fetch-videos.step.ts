/*  Step 3: Retrieves the latest 5 videos from channel ID
    Use YouTube API to fetch latest videos from a channel
*/

import { EventConfig } from "motia";
import { Video } from "../types/index";

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

export const config: EventConfig = {
    name: "FetchVideos",
    type: "event",
    subscribes: ["yt.channel.resolved"], // what event this step listens to
    emits: ["yt.videos.fetched", "yt.videos.error"], // what event this step listens to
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

        logger.info("Received FetchVideos event", { jobId, email, channelId, channelName });

        // Check if Youtube's API_KEY is available in env
        if (!YOUTUBE_API_KEY) {
            throw new Error("YouTube API key is not configured.");
        }

        // Get jobData from state using jobId
        const jobData = await state.get(`job: ${jobId}`);

        // Update state to indicate channel resolution is in progress
        await state.set(`job: ${jobId}`, {
            ...jobData,
            status: "fetching_videos",
        });

        const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${encodeURIComponent(
            channelId
        )}&maxResults=5&order=date&type=video&key=${YOUTUBE_API_KEY}`;

        // Call YouTube Search API to fetch videos from channel ID
        const response = await fetch(searchUrl);

        // Convert response to JSON
        const youtubeData = await response.json();

        // Check for errors in the response
        if (!youtubeData.items || youtubeData.items.length === 0) {
            logger.warn("No videos found for channel", { jobId, channelId, channelName });
            // Update state to indicate no videos found
            await state.set(`job: ${jobId}`, {
                ...jobData,
                status: "error",
                error: "No videos found",
            });

            // Emit error event
            await emit({
                topic: "yt.videos.error",
                data: {
                    jobId,
                    email,
                    error: "No videos found for the specified channel.",
                },
            });

            return;
        }

        // Map the response to Video type
        const videos: Video[] = youtubeData.items.map((item: any) => ({
            videoId: item.id.videoId,
            title: item.snippet.title,
            url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
            description: item.snippet.description,
            publishedAt: item.snippet.publishedAt,
            thumbnail: item.snippet.thumbnails.default?.url,
        }));

        logger.info("Fetched videos successfully", { jobId, channelId, channelName, videoCount: videos.length });

        // Update state to indicate videos fetched successfully
        await state.set(`job: ${jobId}`, {
            ...jobData,
            status: "videos_fetched",
            videos,
        });

        // Emit event indicating videos have been fetched
        await emit({
            topic: "yt.videos.fetched",
            data: {
                jobId,
                email,
                channelId,
                channelName,
                videos,
            },
        });

    } catch (error: any) {
        // This has to be done because we are emitting an event yt.channel.error
        logger.error("Error in FetchVideos step", error.message);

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
            topic: "yt.videos.error",
            data: {
                jobId,
                email,
                error: error.message,
                message: "Failed to fetch videos from channel.",
            },
        });
    }
};
