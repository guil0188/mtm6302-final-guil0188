# Acceptance tests · December 17, 2026

Automated Chromium checks over local HTTP at 320 × 800 and 1366 × 800. Both sizes produced the results below.

| Start | Action | Expected | Observed | Result |
|---|---|---|---|---|
| Fresh browser | Open and press Tab | Empty state and visible focus | Clear All disabled, empty message visible, title focused with solid outline | Pass |
| Blank form | Submit spaces without category | Both errors | Two field errors appeared | Pass |
| Empty list | Submit 101 letters with Gaming | Reject and preserve input | 101 letters retained, zero rows | Pass |
| Same form | Shorten to 100 letters and press Enter | One row fits viewport | One row, no horizontal scrolling | Pass |
| Form just reset | Press Add again | No duplicate | Still one row | Pass |
| One idea | Add identical HTML-like titles in Gaming and Reactions | Separate plain text entries | Three rows, no bold element created | Pass |
| Three ideas | Filter to Just Chatting | Empty category message | Zero rows and category message | Pass |
| Reactions selected | Press Enter on status three times | Toggle each time | Completed, Planned, Completed | Pass |
| Filtered list | Reload | Restore all and reset filter | All selected, Planned, Planned, Completed | Pass |
| Three rows | Delete second, Escape, then repeat and confirm | Cancel keeps three, confirm leaves two | Three then two rows | Pass |
| Gaming selected, another idea hidden | Cancel Clear All, then confirm and reload | Keep visible row on cancel, remove both on confirm, preserve unrelated key | One visible after cancel, zero after reload, unrelated value intact | Pass |
| Malformed saved JSON | Reload | Prevent accidental overwrite | Warning visible and Add disabled | Pass |
| Reset storage, simulate failed write | Add Keep under Gaming | Preserve input and warn | Keep retained, no row added, storage warning shown | Pass |

## Published site

| Start | Action | Expected | Observed | Result |
|---|---|---|---|---|
| Public Pages site before final upload | Click Mark Completed on Rocket League stream | Completed and Mark Planned | Static sample remained Planned | Fail |
| Local replacement after implementing changeStatus | Toggle a filtered idea and refresh | Correct status persists | Only selected entry completed at both widths | Pass |
| After final deployment | Repeat add, toggle, reload and clear in a fresh browser | Saved status restores, then list stays empty | Awaiting deployment | Pending |
