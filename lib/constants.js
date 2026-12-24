export const CATEGORIES = {
  plastic: "Plastic",
  paper: "Paper and Cardboard",
  glass: "Glass",
  metal: "Metal",
  ewaste: "Electronic Waste",
  textile: "Old Clothes",
};

export const SLOTS = ["09:00-11:00", "11:00-13:00", "14:00-16:00", "16:00-18:00"];

export const GUIDE = [
  { name: "Plastic", icon: "🧴", tips: ["Empty and rinse containers.", "Flatten bottles.", "Keep it dry and away from food waste."] },
  { name: "Paper and Cardboard", icon: "📦", tips: ["Keep paper dry and clean.", "Flatten boxes.", "No greasy or food-soiled paper."] },
  { name: "Glass", icon: "🍾", tips: ["Rinse bottles and jars.", "Wrap broken glass and label it."] },
  { name: "Metal", icon: "🥫", tips: ["Rinse food cans.", "Wrap sharp pieces."] },
  { name: "Electronic Waste", icon: "🔌", tips: ["Do not break devices open.", "Keep batteries dry and separate.", "Erase personal data."] },
  { name: "Old Clothes", icon: "👕", tips: ["Wash or air them out.", "Bag them clean and dry."] },
  { name: "Organic Waste", icon: "🍌", tips: ["Keep it separate from recyclables.", "Use the city bin or compost it."] },
];

// Tomorrow's date as YYYY-MM-DD, the earliest day a pickup can be booked
export const tomorrow = () =>
  new Date(Date.now() + 86400000).toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
