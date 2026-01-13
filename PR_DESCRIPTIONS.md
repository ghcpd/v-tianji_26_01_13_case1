# Recent Pull Requests

## PR #38: Add priority levels to tasks
**Author:** bob-contributor  
**Status:** Merged  
**Description:**  
Added priority field (low/medium/high) to Task type and updated UI to display priority badges. Also includes some CSS styling changes.

**Issues:** Mixed feature addition with refactoring. CSS changes should have been separate.

---

## PR #39: Implement task filtering
**Author:** alice-dev  
**Status:** Merged  
**Description:**  
Added filter bar component to filter tasks by status. Uses FilterType enum.

**Issues:** Similar filtering logic exists in App.tsx but implemented differently here.

---

## PR #40: Add date formatting utilities
**Author:** charlie-maintainer  
**Status:** Merged  
**Description:**  
Created dateHelpers.ts with formatTaskDate function. Also refactored some component structure.

**Issues:** PR mixes utility creation with refactoring. date-fns was already being used in TaskItem.tsx, so now we have two date formatting approaches.

---

## PR #41: Create useTasks custom hook
**Author:** diana-qa  
**Status:** Merged  
**Description:**  
Extracted task management logic into a reusable hook. This will make it easier to share task state across components.

**Issues:** Hook was created but App.tsx still uses its own state management. The hook is not actually being used anywhere, creating duplication.

---

## PR #42: Add TaskCard component
**Author:** bob-contributor  
**Status:** Merged  
**Description:**  
New TaskCard component for displaying tasks with a card-based layout. Provides alternative to TaskItem.

**Issues:** Duplicates TaskItem functionality. Both components exist now but only TaskItem is used. Should have consolidated instead of creating parallel implementation.

---

## PR #43: Add TaskStats component
**Author:** alice-dev  
**Status:** Merged  
**Description:**  
Component to display task statistics (total, active, completed counts). Ready for future dashboard features.

**Issues:** Component was merged but never integrated into the app. It's unused code that adds maintenance burden.

---

## PR #44: Improve error handling in storage utils
**Author:** charlie-maintainer  
**Status:** Open  
**Description:**  
Added try-catch blocks to storage functions. Better error messages.

**Issues:** Good start but doesn't fully address localStorage quota issues mentioned in issue #51.

---

## PR #45: Fix mobile layout issues
**Author:** diana-qa  
**Status:** Open  
**Description:**  
Adjusted padding and spacing for mobile devices. Made filter buttons stack on small screens.

**Issues:** Only addresses part of issue #46. Doesn't fully solve responsive design problems.
