/*  Step 4: Enhances video data with AI-generated titles
    Use GPT-4 or GEMINI API to generate catchy titles for each video
*/

import { EventConfig } from "motia";
import { Video, ImprovedTitle } from "../types/index";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export const config: EventConfig = {
    name: "GenerateTitles",
    type: "event",
    subscribes: ["yt.videos.fetched"], // what event this step listens to
    emits: ["yt.titles.ready", "yt.titles.error"], // what event this step listens to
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
        const videos: Video[] = data.videos;

        logger.info("Received GenerateTitles event", { jobId, email, channelId, channelName, videosCount: videos.length });

        // Check if Gemini's API_KEY is available in env
        if (!GEMINI_API_KEY) {
            throw new Error("OpenAI API key is not configured.");
        }

        // Get jobData from state using jobId
        const jobData = await state.get(`job: ${jobId}`);

        // Update state to indicate channel resolution is in progress
        await state.set(`job: ${jobId}`, {
            ...jobData,
            status: "generating_titles",
        });

        // Get the titles of each video from the videos array
        const videoTitles = videos.map((video: Video, idx: number) => `${idx + 1}. "${video.title}"`).join("\n");

        // Create prompt for OpenAI GPT-4 or GEMINI API

        /*const prompt = `You are a creative YouTube content expert. Given the following video titles, generate improved, catchy titles that are more likely to attract viewers. Provide a brief rationale for each improved title.
        Here are the video titles:
        ${videoTitles}
        Respond in the following JSON format:
        [
        {
            "originalTitle": "Original Title 1",
            "improvedTitle": "Improved Title 1",
            "rationale": "Rationale for improvement 1"
        },
        ...
        ]`;*/

        const prompt = `You are a YouTube title optimization expert. Below are ${videos.length} video titles from the channel "${channelName}".
For each title, provide:
1. An improved version that is more engaging, SEO-friendly, and likely to get more clicks
2. A brief rationale (1-2 sentences) explaining why the improved title is better

Guidelines:
- Keep the core topic and authenticity
- Use action verbs, numbers, and specific value propositions
- Make it curiosity-inducing without being clickbait
- Optimize for searchability and clarity

Video Titles:
${videoTitles}
Respond in JSON format:

{
	"titles": [
		{
			"originalTitle": "Original Title 1",
            "improvedTitle": "Improved Title 1",
            "rationale": "Rationale for improvement 1"
		},
        ...
	]
}`;
        // Call OpenAI GPT-4 or GEMINI API to get improved titles
        /*const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${GEMINI_API_KEY}`,
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    {
                        role: "system",
                        content: "You are a youtube SEO and engagement expert who helps creators write better video titles.",
                    },
                    {
                        role: "user",
                        content: prompt,
                    }
                ],
                temperature: 0.7,
                response_format: { type: "json_object" },
            }),
        });*/

        const response = await fetch ("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${GEMINI_API_KEY}`,
            },
            body: JSON.stringify({
                model: "gemini-2.0-flash",
                messages: [
                    {
                        role: "system",
                        content: "You are a youtube SEO and engagement expert who helps creators write better video titles.",
                    },
                    {
                        role: "user",
                        content: prompt,
                    }
                ],
                temperature: 0.7,
                response_format: { type: "json_object" },
            }),
        });

        // Check for errors in the response
        if (!response.ok) {
            const errorDetails = await response.json();
            throw new Error(`OpenAI API error: ${response.status} - ${errorDetails.error.message}`);
        }

        // Parse the AI response
        const aiResponse = await response.json();

        // Extract the relevant content from the AI response
        const aiContent = aiResponse.choices[0].message.content;

        const parsedContent = typeof aiContent === "string" ? JSON.parse(aiContent) : aiContent;

        const improvedTitles: ImprovedTitle[] = parsedContent.titles.map((item: any, index: number) => ({
            videoId: videos[index].videoId,
            originalTitle: item.originalTitle,
            improvedTitle: item.improvedTitle,
            rationale: item.rationale,
            url: videos[index].url,
        }));

        logger.info("Improved titles generated successfully", { jobId, videoCount: videos.length, improvedTitlesCount: improvedTitles.length });

        // Update state to indicate videos fetched successfully
        await state.set(`job: ${jobId}`, {
            ...jobData,
            status: "titles_generated",
            // videos,
            improvedTitles,
        });

        // Emit event indicating videos have been fetched
        await emit({
            topic: "yt.titles.ready",
            data: {
                jobId,
                email,
                channelId,
                channelName,
                // videos,
                improvedTitles,
            },
        });

    } catch (error: any) {
        // This has to be done because we are emitting an event yt.channel.error
        logger.error("Error in GenerateTitles step", error.message);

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
            topic: "yt.titles.error",
            data: {
                jobId,
                email,
                error: error.message,
                message: "Failed to improve titles for the videos.",
            },
        });
    }
};
