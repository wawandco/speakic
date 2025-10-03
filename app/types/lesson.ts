import { Units } from "./units";

export interface Lesson {
  id: string;
  name: string;
  topic: string;
  status: "completed" | "in-progress" | "not-started";
  units: Units[];
}

export function getLessons(): Lesson[] {
  return[
    {
      id: "lesson1",
      name: "Lesson 1",
      topic: "Basics of English",
      status: "completed",
      units: [
        {
          id: "unit1",
          name: "Alphabet",
          difficulty: "easy",
          items: [
            { name: "A to Z overview", completed: true },
            { name: "Vowels", completed: true },
            { name: "Consonants", completed: true },
          ],
        },
        {
          id: "unit2",
          name: "Greetings",
          difficulty: "easy",
          items: [
            { name: "Hello and Goodbye", completed: true },
            { name: "How are you?", completed: true },
            { name: "Introducing yourself", completed: true },
          ],
        },
      ],
    },
    {
      id: "lesson2",
      name: "Lesson 2",
      topic: "Daily Conversations",
      status: "in-progress",
      units: [
        {
          id: "unit3",
          name: "Shopping",
          difficulty: "medium",
          items: [
            { name: "Asking for prices", completed: true },
            { name: "Paying at the counter", completed: false },
            { name: "Requesting help", completed: false },
          ],
        },
        {
          id: "unit4",
          name: "Restaurants",
          difficulty: "medium",
          items: [
            { name: "Ordering food", completed: true },
            { name: "Asking for the bill", completed: false },
            { name: "Special requests", completed: false },
          ],
        },
      ],
    },
    {
      id: "lesson3",
      name: "Lesson 3",
      topic: "Travel and Directions",
      status: "not-started",
      units: [
        {
          id: "unit5",
          name: "Airports",
          difficulty: "hard",
          items: [
            { name: "Checking in", completed: false },
            { name: "Boarding announcements", completed: false },
            { name: "Customs and immigration", completed: false },
          ],
        },
        {
          id: "unit6",
          name: "Directions",
          difficulty: "hard",
          items: [
            { name: "Asking for directions", completed: false },
            { name: "Reading a map", completed: false },
            { name: "Public transport", completed: false },
          ],
        },
      ],
    },
    {
      id: "lesson4",
      name: "Lesson 4",
      topic: "food",
      status: "in-progress",
      units: [
        {
          id: "unit7",
          name: "Meals",
          difficulty: "easy",
          items: [
            { name: "Breakfast vocabulary", completed: true },
            { name: "Lunch and dinner", completed: false },
            { name: "Snacks", completed: false },
          ],
        },
        {
          id: "unit8",
          name: "Dining Out",
          difficulty: "medium",
          items: [
            { name: "Restaurant phrases", completed: false },
            { name: "Making reservations", completed: false },
            { name: "Allergies and dietary needs", completed: false },
          ],
        },
      ],
    },
    {
      id: "lesson5",
      name: "Lesson 5",
      topic: "family",
      status: "completed",
      units: [
        {
          id: "unit9",
          name: "Family Members",
          difficulty: "easy",
          items: [
            { name: "Parents and siblings", completed: true },
            { name: "Extended family", completed: true },
            { name: "In-laws", completed: true },
          ],
        },
        {
          id: "unit10",
          name: "Family Life",
          difficulty: "medium",
          items: [
            { name: "Daily routines", completed: true },
            { name: "Celebrations", completed: true },
            { name: "Traditions", completed: true },
          ],
        },
      ],
    },
    {
      id: "lesson6",
      name: "Lesson 6",
      topic: "travel",
      status: "in-progress",
      units: [
        {
          id: "unit11",
          name: "Accommodation",
          difficulty: "medium",
          items: [
            { name: "Booking a hotel", completed: true },
            { name: "Checking out", completed: false },
            { name: "Asking for amenities", completed: false },
          ],
        },
        {
          id: "unit12",
          name: "Transport",
          difficulty: "hard",
          items: [
            { name: "Taking a taxi", completed: false },
            { name: "Using the subway", completed: false },
            { name: "Buying tickets", completed: false },
          ],
        },
      ],
    },
  ]
}
