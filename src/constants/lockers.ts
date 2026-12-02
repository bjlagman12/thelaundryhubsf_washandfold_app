// Locker numbers (back of the store). Update here if they change.
export const LOCKER_LAYOUT: { id: string; position: string }[] = [
  { id: "1", position: "Top left" },
  { id: "2", position: "Top right" },
  { id: "3", position: "Bottom left" },
  { id: "4", position: "Bottom right" },
];

export const MAX_LOCKERS = 2;

export const LOCKER_STEPS: string[] = [
  "Choose an available locker. It will be unlocked.",
  "Put your laundry in it.",
  "Close it.",
  "Lock it with your code below.",
];
