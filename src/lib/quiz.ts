export type QuizOption = {
  id: string;
  label: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: QuizOption[];
  correctOptionId: string;
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    prompt: "What sound does a cat make?",
    options: [
      { id: "bhau", label: "Bhau-Bhau" },
      { id: "meow", label: "Meow-Meow" },
      { id: "oink", label: "Oink-Oink" },
    ],
    correctOptionId: "meow",
  },
  {
    id: "q2",
    prompt: "What would you probably find in your fridge?",
    options: [
      { id: "shoes", label: "Shoes" },
      { id: "ice-cream", label: "Ice Cream" },
      { id: "books", label: "Books" },
    ],
    correctOptionId: "ice-cream",
  },
  {
    id: "q3",
    prompt: "What color are bananas?",
    options: [
      { id: "blue", label: "Blue" },
      { id: "yellow", label: "Yellow" },
      { id: "red", label: "Red" },
    ],
    correctOptionId: "yellow",
  },
  {
    id: "q4",
    prompt: "How many stars are in the sky?",
    options: [
      { id: "two", label: "Two" },
      { id: "infinite", label: "Infinite" },
      { id: "one-hundred", label: "One Hundred" },
    ],
    correctOptionId: "infinite",
  },
];
