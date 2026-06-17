/**
 * src/dummyData/plans.js
 *
 * MOCK DATA — matches shape of fetch_pro_plans_web response.
 * Plan details updated to match the latest vertical list screenshots.
 */
import { IMAGE_MAP } from "../data/imageMap";

export const DUMMY_PLANS = [
  {
    planId: 1,
    planName: "GOQii Pro - Single",
    subtitle: "Recommended for Trial",
    planSlots: 1,
    validDays: 10,
    price: 374,
    strikePrice: 499,
    pricePerClass: 374,
    cashReward: 125,
    theme: "green",
    iconUrl: IMAGE_MAP.PLAN_ICONS.GENERIC_STAR, // Use generic placeholder or proper URL if available
    iconType: "star", // star, diamond, etc
  },
  {
    planId: 2,
    planName: "GOQii Pro - Bronze",
    subtitle: "Ideal for people with busy schedules",
    planSlots: 3,
    validDays: 15,
    price: 750,
    strikePrice: 1000,
    pricePerClass: 250,
    cashReward: 250,
    theme: "brown",
    iconType: "diamond",
  },
  {
    planId: 4,
    planName: "GOQii Pro - Silver",
    subtitle: "Ideal for twice a week workouts",
    planSlots: 10,
    validDays: 30,
    price: 1125,
    strikePrice: 1500,
    pricePerClass: 112.5,
    cashReward: 375,
    theme: "grey",
    iconType: "star",
  },
  {
    planId: 8,
    planName: "GOQii Pro - Gold",
    subtitle: "Ideal for 5days/week workouts",
    planSlots: 50,
    validDays: 120,
    price: 4500,
    strikePrice: 6000,
    pricePerClass: 90,
    cashReward: 1500,
    theme: "yellow",
    iconType: "diamond",
  },
  {
    planId: 10,
    planName: "GOQii Pro - Platinum",
    subtitle: "Ideal for daily workouts",
    planSlots: 100,
    validDays: 365,
    price: 7500,
    strikePrice: 10000,
    pricePerClass: 75,
    cashReward: 2500,
    theme: "red",
    iconType: "diamond",
  },
];

export default DUMMY_PLANS;
