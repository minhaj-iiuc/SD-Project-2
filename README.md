# To-Do App

**Name:** Md.Minhaj Uddin
**ID:** C253055
**Course:** CSE-2340 (Software Development 1), IIUC

## What the app does
A to-do app built with HTML, CSS and plain JavaScript (ES modules). It loads tasks from an API and lets the user add, complete and delete tasks. It shows a count like "3 of 10 completed" and handles loading, error and empty states. Changes live in memory only, so a refresh reloads the list from the API.

## API used
https://jsonplaceholder.typicode.com/todos?_limit=10

## What each JS file does
- `js/api.js`: fetches the tasks from the API. Nothing else.
- `js/ui.js`: builds and updates the HTML (list, count, loading/error/empty messages).
- `js/main.js`: holds the data, handles add/complete/delete, and connects api.js with ui.js.

## The hardest part
The hardest part was keeping each file to its own job. It was tempting to call `fetch` inside `ui.js` or to touch `document` inside `api.js`. I had to think about how `main.js` passes data and functions between the two files. For example, `ui.js` only receives a handler function for the buttons, and `main.js` decides what happens when they are clicked. I also had to remember to change the data first and then call `render()` again, otherwise the page does not update.

## How to run
Open the folder in VS Code and run `index.html` with Live Server (ES modules do not work on file://).