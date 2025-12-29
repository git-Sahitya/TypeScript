let drink = "tea";

let cups = Math.random() > 0.5 ? 10 : 5;

// Type Inference(Automatic)
//👉 TypeScript automatically guesses the type based on the value you assign.

let channelName = "ChaiaurCode";
//channelName = 12444


// Type Annotation (Type notation)--Manual
//👉 You explicitly tell TypeScript the type

let place: string = "Varanasi";
place = "Banaras"; // they work
//place = 2  (they are not working)
