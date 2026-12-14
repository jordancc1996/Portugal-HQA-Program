import { daysInPortugal } from "./facts";

export const faqs = [
  {
    question: "How much time must I spend in Portugal?",
    answer: `The figure often discussed is ${daysInPortugal} in the country each year. Treat that as indicative, and confirm it with Portuguese counsel.`,
  },
  {
    question: "Do I need to move my business?",
    answer:
      "Not every applicant moves a company. The route is tied to a qualifying activity, and a specialist looks at whether your work can meet that test.",
  },
  {
    question: "Can my family be included?",
    answer:
      "A spouse, children and, in some cases, parents can be part of the same conversation. Who qualifies depends on the rules in force and on your file.",
  },
  {
    question: "Is my enquiry kept private?",
    answer: "Yes. An enquiry on this page is treated as confidential.",
  },
  {
    question: "Is this legal advice?",
    answer:
      "No. This site explains the route in general terms. It is not legal, tax or immigration advice.",
  },
] as const;
