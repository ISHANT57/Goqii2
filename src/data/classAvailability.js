/**
 * src/data/classAvailability.js
 *
 * MOCK DATA — fallback for fetch_all_pro_classes when API is unavailable.
 * Each class is assigned to a specific day of the current week.
 * Matches exactly the screenshots:
 *  - Mon (day 0): Anxiety Release Flow (Yoga, Evening)
 *  - Tue (day 1): Sweat and Burn Cardio (Cardio, Morning) + Belly Fat Burner (Yoga, Evening)
 *  - Wed (day 2): Flat Abs Formula (Strengthening, Morning) + Immunity Boost Yoga (Yoga, Evening)
 *  - Thu (day 3): Legs and Hips Burn (Strengthening, Morning) + Detox Flow Cleanse (Yoga, Evening)
 *  - Fri (day 4): (No classes shown in screenshots for Cardio; some for All)
 *  - Sat (day 5): Belly Fat Burner (Yoga, Morning)
 *  - Sun (day 6): Improve Posture with Yoga (Yoga, Evening)
 */

/**
 * Returns a Date set to the Monday of the current week.
 */
function getMondayOfCurrentWeek() {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon,...,6=Sat
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diffToMonday);
  monday.setHours(0, 0, 0, 0);
  return monday;
}

/**
 * Returns a Date for daysFromMonday offset from the Monday of the current week,
 * at the specified hour and minute (local time).
 */
function classDateTime(daysFromMonday, hour, minute) {
  const monday = getMondayOfCurrentWeek();
  const d = new Date(monday);
  d.setDate(monday.getDate() + daysFromMonday);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

export const CLASS_AVAILABILITY = [
  // ── Monday (day 0) ─────────────────────────────────────────────────────────
  {
    classId: 6742,
    title: "Anxiety Release Flow Find Your Calm",
    coachName: "Coach Kanchan",
    dateTime: classDateTime(0, 19, 0),   // 7:00 PM Monday
    duration: "45 Min",
    type: "Yoga",
    timeOfDay: "Evening",
    imageUrl: "https://appcdn.goqii.com/storeimg/81742_1658311888.png",
    coachImages: [],
    joiningCount: 0,
    isBooked: true,
  },

  // ── Tuesday (day 1) ────────────────────────────────────────────────────────
  {
    classId: 6743,
    title: "Sweat and Burn with High Energy Cardio Blast",
    coachName: "Coach Shikha",
    dateTime: classDateTime(1, 7, 30),   // 7:30 AM Tuesday
    duration: "45 Min",
    type: "Cardio",
    timeOfDay: "Morning",
    imageUrl: "https://appcdn.goqii.com/storeimg/17329_1667991343.png",
    coachImages: [
      "https://appcdn.goqii.com/user/usercon/rdm14438/l_84121_1758231637.jpg",
    ],
    joiningCount: 2,
    isBooked: false,
  },
  {
    classId: 6744,
    title: "Belly Fat Burner Yoga Core Flow",
    coachName: "Coach Rachana",
    dateTime: classDateTime(1, 19, 0),   // 7:00 PM Tuesday
    duration: "45 Min",
    type: "Yoga",
    timeOfDay: "Evening",
    imageUrl: "https://appcdn.goqii.com/storeimg/7062_1667991388.jpg",
    coachImages: [],
    joiningCount: 0,
    isBooked: false,
  },

  // ── Wednesday (day 2) ──────────────────────────────────────────────────────
  {
    classId: 6745,
    title: "Flat Abs Formula with Core Shred Workout",
    coachName: "Coach Shikha",
    dateTime: classDateTime(2, 7, 30),   // 7:30 AM Wednesday
    duration: "45 Min",
    type: "Strengthening",
    timeOfDay: "Morning",
    imageUrl: "https://appcdn.goqii.com/storeimg/79637_1667991402.jpg",
    coachImages: [
      "https://appcdn.goqii.com/user/usercon/rdm27906/o_32203_1760447921.jpg",
      "https://appcdn.goqii.com/user/usercon/rdm14438/l_84121_1758231637.jpg",
    ],
    joiningCount: 2,
    isBooked: false,
  },
  {
    classId: 6746,
    title: "Immunity Boost Yoga",
    coachName: "Coach Kanchan",
    dateTime: classDateTime(2, 19, 0),   // 7:00 PM Wednesday
    duration: "45 Min",
    type: "Yoga",
    timeOfDay: "Evening",
    imageUrl: "https://appcdn.goqii.com/storeimg/53787_1667991420.jpg",
    coachImages: [],
    joiningCount: 0,
    isBooked: false,
  },

  // ── Thursday (day 3) ───────────────────────────────────────────────────────
  {
    classId: 6747,
    title: "Legs and Hips Burn with Shape and Tone Workout",
    coachName: "Coach Shikha",
    dateTime: classDateTime(3, 7, 30),   // 7:30 AM Thursday
    duration: "45 Min",
    type: "Strengthening",
    timeOfDay: "Morning",
    imageUrl: "https://appcdn.goqii.com/storeimg/36801_1667991434.jpg",
    coachImages: [
      "https://appcdn.goqii.com/user/usercon/rdm27906/o_32203_1760447921.jpg",
      "https://appcdn.goqii.com/user/usercon/rdm14438/l_84121_1758231637.jpg",
      "https://appcdn.goqii.com/user/usercon/rdm10559/l_69597_1757701590.jpg",
    ],
    joiningCount: 3,
    isBooked: false,
  },
  {
    classId: 6748,
    title: "Detox Flow Cleanse and Refresh from Within",
    coachName: "Coach Rachana",
    dateTime: classDateTime(3, 19, 0),   // 7:00 PM Thursday
    duration: "45 Min",
    type: "Yoga",
    timeOfDay: "Evening",
    imageUrl: "https://appcdn.goqii.com/storeimg/7062_1667991388.jpg",
    coachImages: [],
    joiningCount: 0,
    isBooked: false,
  },

  // ── Friday (day 4) ──────────────────────────────────────────────────────────────
  {
    classId: 6749,
    title: "Yoga for Back Pain Relief",
    coachName: "Coach Kanchan",
    dateTime: classDateTime(4, 19, 0),   // 7:00 PM Friday
    duration: "45 Min",
    type: "Yoga",
    timeOfDay: "Evening",
    imageUrl: "https://appcdn.goqii.com/storeimg/62754_1667991313.jpg",
    coachImages: [],
    joiningCount: 0,
    isBooked: false,
  },

  // ── Saturday (day 5) ───────────────────────────────────────────────────────
  {
    classId: 6751,
    title: "Belly Fat Burner Yoga Core Flow",
    coachName: "Coach Rachana",
    dateTime: classDateTime(5, 7, 0),    // 7:00 AM Saturday
    duration: "45 Min",
    type: "Yoga",
    timeOfDay: "Morning",
    imageUrl: "https://appcdn.goqii.com/storeimg/7062_1667991388.jpg",
    coachImages: [],
    joiningCount: 0,
    isBooked: false,
  },

  // ── Sunday (day 6) ─────────────────────────────────────────────────────────
  {
    classId: 6752,
    title: "Improve Posture with Yoga",
    coachName: "Coach Rachana",
    dateTime: classDateTime(6, 19, 0),   // 7:00 PM Sunday
    duration: "45 Min",
    type: "Yoga",
    timeOfDay: "Evening",
    imageUrl: "https://appcdn.goqii.com/storeimg/53787_1667991420.jpg",
    coachImages: [],
    joiningCount: 0,
    isBooked: false,
  },
  {
    classId: 6753,
    title: "Joint Care Flow Mobility and Flexibility Boost",
    coachName: "Coach Kanchan",
    dateTime: classDateTime(6, 7, 30),   // 7:30 AM Sunday
    duration: "45 Min",
    type: "Yoga",
    timeOfDay: "Morning",
    imageUrl: "https://appcdn.goqii.com/storeimg/53787_1667991420.jpg",
    coachImages: [],
    joiningCount: 0,
    isBooked: false,
  },
  {
    classId: 6754,
    title: "Sculpt and Strength with Upper Body Power",
    coachName: "Coach Shikha",
    dateTime: classDateTime(5, 19, 0),   // 7:00 PM Saturday
    duration: "45 Min",
    type: "Strengthening",
    timeOfDay: "Evening",
    imageUrl: "https://appcdn.goqii.com/storeimg/53787_1667991420.jpg",
    coachImages: [],
    joiningCount: 0,
    isBooked: false,
  },
  {
    classId: 6755,
    title: "Strength Building Yoga Flow",
    coachName: "Coach Rachana",
    dateTime: classDateTime(4, 7, 30),   // 7:30 AM Friday
    duration: "45 Min",
    type: "Yoga",
    timeOfDay: "Morning",
    imageUrl: "https://appcdn.goqii.com/storeimg/53787_1667991420.jpg",
    coachImages: [],
    joiningCount: 0,
    isBooked: false,
  },
  {
    classId: 6751, // Was 6751 earlier but now reusing a different ID or just 6757
    title: "Happy Hormones Flow Balance Mood and Energy",
    coachName: "Coach Kanchan",
    dateTime: classDateTime(3, 11, 0),   // 11:00 AM Thursday
    duration: "45 Min",
    type: "Yoga",
    timeOfDay: "Morning",
    imageUrl: "https://appcdn.goqii.com/storeimg/53787_1667991420.jpg",
    coachImages: [],
    joiningCount: 0,
    isBooked: false,
  },
  // ── Monday 22nd June (day 7 offset) ─────────────────────────────────────────
  {
    classId: 6760,
    title: "Anxiety Release Flow Find Your Calm",
    coachName: "Coach Kanchan",
    dateTime: classDateTime(7, 19, 0),   // 7:00 PM Monday
    duration: "45 Min",
    type: "Yoga",
    timeOfDay: "Evening",
    imageUrl: "https://appcdn.goqii.com/storeimg/81742_1658311888.png",
    coachImages: [],
    joiningCount: 0,
    isBooked: false,
  },
  // ── Tuesday 23rd June (day 8 offset) ────────────────────────────────────────
  {
    classId: 6761,
    title: "Sweat and Burn with High Energy Cardio Blast",
    coachName: "Coach Shikha",
    dateTime: classDateTime(8, 7, 30),   // 7:30 AM Tuesday
    duration: "45 Min",
    type: "Cardio",
    timeOfDay: "Morning",
    imageUrl: "https://appcdn.goqii.com/storeimg/17329_1667991343.png",
    coachImages: [
      "https://appcdn.goqii.com/user/usercon/rdm14438/l_84121_1758231637.jpg",
    ],
    joiningCount: 2,
    isBooked: false,
  },
  {
    classId: 6762,
    title: "Belly Fat Burner Yoga Core Flow",
    coachName: "Coach Rachana",
    dateTime: classDateTime(8, 19, 0),   // 7:00 PM Tuesday
    duration: "45 Min",
    type: "Yoga",
    timeOfDay: "Evening",
    imageUrl: "https://appcdn.goqii.com/storeimg/7062_1667991388.jpg",
    coachImages: [],
    joiningCount: 0,
    isBooked: false,
  },
];

export default CLASS_AVAILABILITY;
