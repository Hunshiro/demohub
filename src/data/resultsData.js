export const resultsHero = {
  label: "MOCK TEST RESULT",
  score: 72,
  total: 100,
  rank: "#128",
  percentile: "92.4%ile",
  feedback: "Great job! You're ahead of 92% students",
};

export const resultsStats = [
  {
    icon: "speed",
    iconClass: "text-primary",
    label: "Accuracy",
    value: "78%",
    borderHover: "hover:border-primary/10",
  },
  {
    icon: "assignment_turned_in",
    iconClass: "text-secondary",
    label: "Attempted",
    value: "25/30",
    borderHover: "hover:border-secondary/10",
  },
  {
    icon: "check_circle",
    iconClass: "text-green-500",
    label: "Correct",
    value: "20",
    borderHover: "hover:border-green-500/10",
  },
  {
    icon: "cancel",
    iconClass: "text-error",
    label: "Incorrect",
    value: "5",
    borderHover: "hover:border-error/10",
  },
];

export const distribution = [
  { label: "Correct", value: 20, width: "66.6%", color: "bg-green-500" },
  { label: "Incorrect", value: 5, width: "16.7%", color: "bg-error" },
  { label: "Unattempted", value: 5, width: "16.7%", color: "bg-outline-variant" },
];

export const timeAnalysisBars = ["h-1/2", "h-3/4", "h-2/3", "h-1/2", "h-1/3", "h-3/4", "h-1/2"];

export const subjectBreakdown = [
  {
    title: "Quantitative Aptitude",
    accuracy: "80% Accuracy",
    attempted: "Attempted: 10/12",
    points: "Points: +32",
    color: "border-primary",
    textColor: "text-primary",
    width: "w-4/5",
  },
  {
    title: "Reasoning Ability",
    accuracy: "70% Accuracy",
    attempted: "Attempted: 15/18",
    points: "Points: +40",
    color: "border-secondary",
    textColor: "text-secondary",
    width: "w-[70%]",
  },
];
