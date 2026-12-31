# Dr. Chang CY | Faculty and Course Hub

Static, GitHub Pages-ready teaching website. The home page is the supplied faculty bio, updated with the supplied portrait and course navigation. The learning guide styling comes from the supplied Associate Learning Guide. No official course materials or deadlines have been invented.

## Site structure

- `index.html`: About Me homepage (bio, career, credentials, teaching and highlights).
- `assets/dr-chang.webp`: supplied portrait.
- `assets/learning-guide.css`: common style for the course directory and lesson pages.
- `courses/index.html`: course directory.
- `courses/<course-code>/index.html`: published weekly module list for each course.
- `courses/_template/week-01.html`: reusable weekly lesson template and example.
- `courses/_template/index.html`: reusable course landing page.
- `.nojekyll`: permits serving folders such as `_template` on GitHub Pages.

## Add a weekly module

1. Copy `courses/_template/week-01.html` into an existing course folder, e.g. `courses/bus426/week-01.html`.
2. Replace the title, course code, week number, objectives, concepts, example, activity, resources, practice questions and assignment details. Remove the template preview warning and update the hero statistics.
3. Remove the empty-state card on the corresponding course landing page once its first module is ready. Add a module link inside the module-list block. The existing comment contains a copyable link example.
4. Keep the template filename format (week-01.html, week-02.html, etc.) and shared CSS link.
5. Open the site locally to test all navigation and practice interactions, then commit.

## Add a course

1. Create a folder under `courses/` using the lowercase course code.
2. Copy a course landing page (e.g. `courses/bus426/index.html`), update its name and code, and leave the list empty until materials are ready.
3. Add a course card to `courses/index.html`.

## Preview and publish

From this directory run `python -m http.server 8000` and open `http://localhost:8000/`.
For GitHub Pages, use Settings > Pages, deploy from the chosen branch (usually main) and / (root). Confirm the published URL in repository settings. This project itself does not enable GitHub Pages.

The template's completion checklist uses local browser storage. It does not transmit grades or student records. The bio retains its original Tailwind CDN styling with a local fallback; the weekly guides use a local stylesheet, with optional Google-hosted fonts.

Review the bio and any institution-related statements before publishing. The credentials and course names are taken from the supplied bio, not independently verified.
