// Milestone 3 JavaScript plan
// The HTML shows sample ideas and prepared states.
// All application behavior described below is planned for the final submission.

// 1. Application data
// Store ideas in an array. Each idea has a numeric ID, title, category and status.
// Example: { id: 1, title: "Rocket League stream", category: "Gaming", status: "Planned" }
// Valid categories are Gaming, Reactions and Just Chatting.
// Valid statuses are Planned and Completed. New ideas start as Planned.
// Keep the current category filter in memory. Its default is All.
// Use a unique ID for each idea so duplicate titles can be added.
// Keep a nextId variable that starts one above the largest restored ID.
// Store only the ideas array under the Local Storage key mtm6302-streamplanner.

// 2. DOM references and event listeners
// Select #idea-form, #idea-title, #idea-category, #title-error, #category-error,
// #category-filter, #ideas-list, #clear-all, #empty-state, #form-feedback,
// #list-feedback, #storage-error and #confirm-dialog.
// Call addIdea on form submit. Enable custom validation by setting form.noValidate
// when the handler is ready. Clear each field's error when the user edits it.
// Call filterIdeas and showIdeas when the category filter changes.
// Listen for clicks on #ideas-list. Find the closest button with data-action,
// read the numeric ID from its parent li[data-id], then call changeStatus or deleteIdea.
// Call clearAll when Clear All is clicked. Use the dialog's close event to
// process the pending delete or clear action only when its returnValue is "confirm".

// 3. Startup, saving and feedback
// loadIdeas reads the storage key and returns [] when there is no saved value.
// Parse saved JSON in try/catch. Verify it is an array of idea objects with unique
// positive integer IDs, valid titles, valid categories and valid statuses.
// If storage cannot be read or parsed, show a storage warning. Block mutations
// for that session to avoid overwriting data the app could not load.
// Reset the form and filter, calculate nextId and call showIdeas. This replaces
// the sample cards with the restored ideas or the first-visit empty state.
// saveIdeas(nextIdeas) uses JSON.stringify and localStorage.setItem in try/catch.
// If a write fails, show #storage-error and keep the existing list and form input.
// Assign the new ideas array only after the save succeeds.
// showMessage sets textContent, applies the success or error class and unhides
// the relevant feedback region. Clear stale feedback as new actions begin.

// 4. Rendering and filtering (F2)
// filterIdeas returns all ideas for All or uses Array.filter for an exact
// category match. Reset an unexpected filter value to All.
// showIdeas builds cards using createElement and textContent for user-entered
// titles. Include the title, category, status, action labels and data-id.
// Show "Mark Completed" for Planned ideas and "Mark Planned" for Completed ideas.
// When the entire list is empty, display "No ideas yet. Add your first idea."
// When there are ideas but the chosen category has no results, display
// "No ideas in this category." Hide the list in either empty state.
// Disable Clear All only when the full list is empty, or when startup could
// not read saved data. Changing the filter never changes the stored ideas.

// 5. Add an idea (F1)
// Prevent the form submission from reloading the page.
// Read the raw title, trim whitespace and read the selected category.
// Reject titles with no non-space characters or raw titles over 100 characters.
// Reject category values outside the list of valid categories.
// Show the relevant inline message, set aria-invalid and focus the first
// invalid control. Preserve the form fields and list on an invalid submission.
// Build a Planned idea with nextId and append it to a copy of the ideas array.
// Save the new array. On success, assign it, advance nextId, reset the form,
// reset the category filter to All, render the list and announce "Idea added."
// If the user submits again with the empty form, validation prevents another entry.

// 6. Change status (F3)
// Find the idea by its ID. If the ID is missing, show "Idea not found."
// Create a new array with that idea's status toggled. Save it, then replace
// the old array and render with the current filter.
// Restore focus to the updated button and announce the new status.

// 7. Delete or clear (F4)
// For Delete, verify the ID and open the confirmation dialog with the idea title.
// For Clear All, open the same dialog with a message that all ideas will be
// removed, including ideas hidden by the current filter.
// Store the pending action and invoking button. Reset returnValue before
// opening the dialog and focus Cancel. Escape and Cancel leave data as it is.
// Recheck the ID on confirmation. Filter that ID out of the array and save.
// After a successful save, render, announce "Idea deleted." and move focus to
// the next available idea action or the filter when there are no results.
// For Clear All, call localStorage.removeItem for this project's key in try/catch.
// On success, empty the array, reset the filter to All, call showIdeas, announce
// "All ideas cleared." and move focus to the filter.
// On a storage failure, preserve the current list and show the storage error.

// 8. External data
// All data comes from the user and the predefined categories.
// The application does not need an API or loading state.