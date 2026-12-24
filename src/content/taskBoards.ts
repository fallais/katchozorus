/**
 * The sign naming a camp at its gate is also its task board: whoever reads it is then shown what
 * the camp asks for that day. Maps name their texts `<camp>.camp` for these signs.
 */
export const isTaskBoard = (textKey: string): boolean => textKey.endsWith(".camp");
