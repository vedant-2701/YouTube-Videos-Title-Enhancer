import { ApiMiddleware } from "motia";

export const corsMiddleware: ApiMiddleware = async (req, ctx, next) => {
    const { logger } = ctx;
    
    logger.info("CORS middleware invoked");
    
    // Call the next middleware/handler
    const response = await next();
    
    // Add CORS headers to the response
    return {
        ...response,
        headers: {
            ...(response.headers || {}),
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
    };
};
