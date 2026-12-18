/** Editable copy for common questions in the portfolio chat. */
export const fixedReplies = {
  greeting: 'Hello! What would you like to know about Abhishek? You can ask me about his experience, current role, or projects.',
  noticePeriod: (period: string) =>
    `Abhishek’s notice period is ${period}. Please contact him directly to confirm his earliest start date.`,
  noticePeriodUnlisted: 'Please contact Abhishek directly to confirm his notice period and earliest start date.',
  cv: 'Abhishek’s CV covers his roles, skills and selected projects.',
  cvUnlisted: 'Contact Abhishek to request his CV.',
  available: 'Abhishek is open to opportunities. You can reach him through the Contact page.',
  contact: 'You can reach Abhishek through the Contact page.',
  skills: 'Abhishek specializes in frontend development with React, TypeScript, JavaScript, and Next.js. He also works with Node.js on the backend, uses SQL for databases, and uses GitHub for code collaboration.',
  quantumBusApprovals: 'Abhishek built user and role approval workflows in QuantumBus. The frontend blocks users from approving their own changes and limits available actions based on record ownership.',
  kuberReconciliation: 'In Kuber, Abhishek built a report that compares reported message totals with actual counts calculated from recorded inbound and outbound processing events. That helps bank operations teams spot discrepancies.',
  fallback: 'I don’t have that information in the portfolio. Try asking about Abhishek’s projects, experience, skills, or CV. You can also ask him directly.',
}
