export interface SubmitRequest {
    channel: string;
    email: string;
};

export interface Video {
    videoId: string;
    title: string;
    url: string;
    description: string;
    publishedAt: string;
    thumbnail?: string;
}

export interface ImprovedTitle {
    videoId: string;
    originalTitle: string;
    improvedTitle: string;
    rationale: string;
    url: string;
}