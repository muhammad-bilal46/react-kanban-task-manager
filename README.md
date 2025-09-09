# Kanban Task Manager — Milestone 2

Upgraded Kanban board with additional features for a professional portfolio:
- Global search/filter by task content or label
- Task due dates and labels (editable)
- Delete confirmation modal to prevent mistakes
- Add new columns and rename columns inline
- Reorder columns via drag & drop
- Persisted state in localStorage

## Run locally
```bash
npm install
npm run dev
```

## Notes
- Add tasks and columns with prompts (simple UI for quick iteration). You can replace prompts later with full forms/modal inputs.
- Data is stored in localStorage under key `kanban-state-v2`.

## File structure
```
react-kanban-task-manager-m2/
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ vite.config.js
└─ src/
   ├─ main.jsx
   ├─ index.css
   ├─ App.jsx
   ├─ utils/helpers.js
   ├─ store/kanbanStore.js
   └─ components/
      ├─ Column.jsx
      ├─ TaskCard.jsx
      └─ Modal.jsx
```
