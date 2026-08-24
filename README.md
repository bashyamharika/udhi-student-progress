# Udhi Technologies — Student Progress Screen

**1. Design decisions:** I put overall progress and “Recommended Next” near the top because a student should understand where they stand and what to study next without scanning all eight topics. I also treated untouched topics as “Not started” and excluded them from the mastery average, since 0% could wrongly suggest poor performance rather than no activity.

**2. AI tools:** I used Google AI Studio for the initial UI and ChatGPT for implementation, debugging, and refinement. One issue I caught was AI-generated character encoding (`ðŸ‘‹` / `â€¢`) in the greeting and footer, which I manually fixed. I also checked the progress calculation instead of assuming the generated logic was correct.