# StreamPlanner

StreamPlanner helps beginner streamers and content creators organize ideas for streams and videos. Developed by Loïc Guillen from Hamou Mechou’s client brief.


- [GitHub repository](https://github.com/guil0188/mtm6302-final-guil0188)
- [GitHub Pages](https://guil0188.github.io/mtm6302-final-guil0188/)
- [Milestone 1 client brief](docs/mtm6302-milestone-1-HAMOU-MECHOU.pdf)
- [Milestone 2 application plan and architecture](docs/Milestone-2-Application-Plan-and-Architecture-Template.pdf)
- [Narrow wireframe](docs/Narrow%20screen%20-%20wireframe.pdf)
- [Wide wireframe](docs/Wide%20screen%20-%20wireframe.pdf)
- [Milestone 3 progress note and state previews](docs/milestone-3-progress.md)

To preview locally, run `python -m http.server 8000` from the repository root and open [localhost:8000](http://localhost:8000/).

## Using StreamPlanner

Enter a title of up to 100 characters, choose Gaming, Reactions or Just Chatting and select Add Idea. New ideas start as Planned. Filter the list by category and use Mark Completed or Mark Planned to switch a single entry. The totals include hidden entries. Delete removes one idea. Clear All includes hidden ideas. Both actions require confirmation and Escape cancels.

## Data and limitations

The assigned brief supplies the categories. Users provide every title. No API, account, package installation or credentials are required. Use a modern browser with Local Storage enabled. Ideas stay in this browser on this origin under `mtm6302-streamplanner`. Refresh restores the list and resets the filter to All. Clearing the last entry removes only this key. There is no backup, cross-device sync or simultaneous tab coordination. Use one tab at a time.

## Technical summary

In [java.js](java.js), const holds fixed references and the storage key. The let variables ideas and pendingId track the current array and deletion target. Each object holds an ID, title, category and status.

- addIdea trims input, checks length and category, and calls fieldError for invalid fields.
- showIdeas filters the array, calculates totals and replaces the list. createRow inserts titles as plain text.
- addEventListener connects submit, input, change, click and dialog close events. The list listener finds the selected ID. changeStatus maps the array and finishRemoval filters it.
- loadIdeas checks the key before JSON.parse and validates the records. saveIdeas uses JSON.stringify or removeItem and preserves the current state if saving fails.

## Project records and credits

[Tests](docs/testing.md) · [Communication and reflection](docs/communication.md) · [Original JavaScript plan](docs/plan.js)

StreamPlanner is my assigned developer project. My own client proposal was for a different developer. The interface builds on the Milestone 3 prototype. OpenAI Codex assisted with implementation, browser tests and documentation.
