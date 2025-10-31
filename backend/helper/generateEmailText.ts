import { ImprovedTitle } from "../types/index";

export function generateEmailText(
    channelName: string, 
    titles: ImprovedTitle[]
): string {
    let text = `YouTube Title Doctor - Improved Titles for Your Channel: ${channelName}\n\n`;

    text += `${"=".repeat(60)}\n\n`;

    titles.forEach((title, index) => {
        text += `Video ${index + 1}:\n`;
        text += `${"-".repeat(40)}\n\n`;
        text += `Original Title: ${title.originalTitle}\n`;
        text += `Improved Title: ${title.improvedTitle}\n`;
        text += `Why you should improve the title: ${title.rationale}\n\n`;
        text += `Watch here: ${title.url}\n\n`;
        text += `${"-".repeat(40)}\n\n`;
    });

    text += `${"=".repeat(60)}\n\n`;
    text += `Thank you for using YouTube Title Doctor! We hope these improved titles help boost your channel's visibility and engagement.\n`;

    return text;
}