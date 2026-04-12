import coconutLadoo from '../assets/coconut-ladoo.jpeg'
import peanutLadoo from '../assets/peanut-ladoo.png'

export const WHATSAPP_URL =
  "https://wa.me/919696534452?text=Hi%2C%20I%20would%20like%20to%20order%20from%20Shri%20Bites!%20%F0%9F%8D%A1";

export const products = [
  {
    id: 1,
    name: "Peanut Jaggery Coconut Laddu",
    image: coconutLadoo,
    tags: ["100% NATURAL", "⭐ PREMIUM"],
    description:
      "A wholesome blend of roasted peanuts, organic jaggery & desiccated coconut. Energy-packed, guilt-free indulgence.",
    chips: ["Gluten Free", "Natural Sweetener", "Vegan"],
    quality: "Premium",
  },
  {
    id: 2,
    name: "Peanut Jaggery Dry Fruit Laddu",
    image: peanutLadoo,
    tags: ["100% NATURAL", "⭐ PREMIUM"],
    description:
      "Premium dry fruits — cashews, almonds, raisins — bound together with desi jaggery for the ultimate power snack.",
    chips: ["High Protein", "No Added Sugar", "Rich in Antioxidants"],
    quality: "Elite",
  },
];
