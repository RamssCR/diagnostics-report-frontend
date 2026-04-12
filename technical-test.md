# Technical Challenge: DALOG Diagnostic Report Manager

This challenge is designed to evaluate your technical judgment, architectural skills, and
attention to detail regarding accessibility, performance, and maintainability. We are looking
for an application that demonstrates enterprise-readiness and a deep understanding of the
React ecosystem.

---

## FRONTEND

### Requirements

Your task is to build a Diagnostic Report Manager. Since we want you to focus on frontend
architecture rather than backend configuration, you must simulate all API interactions
(Mocking).
Technology Stack:
- Framework: React with modern features (Hooks) and TypeScript. (Vite or Next.js
are preferred). ✅
- State Management: Use a solution you consider appropriate for an enterprise
scale (e.g., Zustand, Redux Toolkit, or Context API with useReducer).
- Component Library: You may use an existing library (e.g., Fluent UI, Material-UI,
Tailwind CSS) or design your own custom components. ✅
- Performance: Implement Code Splitting and Lazy Loading for heavy
components or routes. ✅
- Testing: Vitest or Jest combined with React Testing Library. ✅

---

### Enterprise Considerations
The application should align with professional industry standards:

- Performance: Efficient rendering, stable dependency arrays, and optimized state
updates. ✅
- Maintainability: Modular code structure, component reusability, and a clear
separation of concerns (Logic vs. UI). ✅
- Scalability: A design capable of supporting larger datasets or additional diagnostic
features. ✅
- Reliability: Robust error handling and clear user feedback mechanisms for failed
operations. ✅
- Security: Follow frontend best practices to avoid common vulnerabilities like XSS. ✅

---

## Functional Requirements


1. Report Listing (GET Simulation)
Use the following JSON structure as your initial data source: ✅

```JSON
[
  { "id": 1, "name": "vibration_analysis_01.pdf", "size": "2.4MB", "type": "Vibration", "date": "2023-10-01" },
  { "id": 2, "name": "motor_thermal_B.csv", "size": "1.1MB", "type": "Thermal", "date": "2023-10-02" }
]
```

- Render the list efficiently. ✅
- Implement a real-time search filter by report name. ✅

2. Upload Form (POST Simulation)

- Create a file upload component with Drag \& Drop support. ✅
- Simulation Logic: When a file is "uploaded," the app must wait 2 seconds (using a
Promise or setTimeout) before adding the file to the list with a unique ID. ✅
- The UI must display a progress indicator (simulated) and clear states for Loading,
Success, and Error. ✅

3. Accessibility (A11y)
- Ensure full keyboard navigation support (Focus management, Tab order). ✅
- Status updates (e.g., "Upload successful") and error messages must be perceivable
by screen readers using appropriate ARIA live regions. ✅

---

## Advanced criteria (Bonus)
- Efficiency: Implement a Web Worker to handle filtering or processing of large
datasets to keep the UI thread responsive.
- Pattern Strategy: Use a Strategy Pattern to handle different file type behaviors (e.g.,
specific icons or validation rules for PDF vs. CSV). ✅
- Robustness: Implement an Error Boundary to catch and handle rendering errors
gracefully. ✅

## Submission Instructions
1. Upload your code to a public GitHub repository.
2. Include a README.md file containing: ✅
  - Clear instructions on how to run the project locally.
  - A brief explanation of your architectural decisions and chosen patterns.
  - Technical Discussion: How would you scale this file upload system if the
    reports exceeded 1GB in size?

3. Send the repository link before the established deadline.

## Technical Note
DALOG places a high value on referential identity and render optimization. Ensure that your
filters, handlers, and effects do not trigger unnecessary re-renders.