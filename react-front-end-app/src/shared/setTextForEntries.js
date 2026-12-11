import { MOOD_OPTIONS, DEPTH_OPTIONS } from "../shared/userGlobals.js";

export default function setText(type, entry) {

    if (type === "mood") {
        return(MOOD_OPTIONS.find(option => option.value === entry)?.moodLabel);
    }
    if (type === "depth"){

        return(DEPTH_OPTIONS.find(option => option.value === entry)?.choiceText);
    }
}

export function parseJournalLines(depth, entryText) {
    if (!entryText) {
        return [];
    }

    if (String(depth) === "2") {
        if (entryText.includes("\n---\n")) {
            return entryText.split("\n---\n");
        }
        return entryText.split('\n').filter(paragraph => paragraph.trim() !== '');
    }

    return [entryText];
}
