export const quizQuestion = {
  exam: "Data Science & AI",
  title: "GATE DA Mock 1",
  questionNumber: 12,
  totalQuestions: 30,
  timer: "01:45:22",
  marksCorrect: "+4.0",
  marksIncorrect: "-1.0",
  prompt:
    "Consider a linear regression model where the independent variable x and the dependent variable y have a Pearson correlation coefficient of 0.85. If the standard deviation of y is twice that of x, what is the slope of the least squares regression line?",
  visualImage:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBBTpxFM6RPtQxJ5jta_17Phlcg0LwbK-FHQcOpnI3DWysoK0tSBQ3IZlNvHHI_JeRLZHBh-6-Un8Ioq1o2s7EnLzVQ53AW8hZIB8p0Pxsu-ca6ZWNRA4V3wUT_lKmHwWy4kbkXe6aYI9YcvJxV6-6cEY99g-MPv1QJf9qr0L1lKXz6RIFbyyLt7BdJLL-G0CQxR8EtUStHx4TmxJ4w97noaq-THH02QtsIkzjiHUk8ejMHEm9wjv9mD-4GOyKaMnjgUm_l4o9wiW8",
  options: [
    { id: "A", text: "1.70", selected: true },
    { id: "B", text: "0.85" },
    { id: "C", text: "0.425" },
    { id: "D", text: "2.15" },
  ],
};

export const navigatorLegend = [
  { label: "Answered", icon: "check_circle", className: "text-green-500", filled: true },
  { label: "Not Answered", icon: "cancel", className: "text-error", filled: true },
  { label: "Marked Review", icon: "error", className: "text-tertiary", filled: true },
  { label: "Not Visited", icon: "radio_button_unchecked", className: "text-slate-400" },
];

export const navigatorQuestions = [
  { number: 1, state: "answered" },
  { number: 2, state: "answered" },
  { number: 3, state: "not-answered" },
  { number: 4, state: "review" },
  { number: 5, state: "answered" },
  { number: 6, state: "idle" },
  { number: 7, state: "idle" },
  { number: 8, state: "idle" },
  { number: 9, state: "idle" },
  { number: 10, state: "idle" },
  { number: 11, state: "answered" },
  { number: 12, state: "current" },
  { number: 13, state: "idle" },
  { number: 14, state: "idle" },
  { number: 15, state: "idle" },
  { number: 16, state: "idle" },
  { number: 17, state: "idle" },
  { number: 18, state: "idle" },
  { number: 19, state: "idle" },
  { number: 20, state: "idle" },
  { number: 21, state: "idle" },
  { number: 22, state: "idle" },
  { number: 23, state: "idle" },
  { number: 24, state: "idle" },
  { number: 25, state: "idle" },
  { number: 26, state: "idle" },
  { number: 27, state: "idle" },
  { number: 28, state: "idle" },
  { number: 29, state: "idle" },
  { number: 30, state: "idle" },
];
