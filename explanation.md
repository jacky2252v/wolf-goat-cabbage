# Wolf, Goat, & Cabbage Game: Code Explanation

This document explains the step-by-step logic and the structure behind our browser-based implementation of the classic "Wolf, Goat, and Cabbage" river crossing puzzle. 

## 1. Project Architecture

The project is built entirely with vanilla web technologies, organized into three files:
- **`index.html`**: The skeleton of our game. It structures the page into the left bank, the river (containing the boat), the right bank, and a modal pop-up for the win/lose states. 
- **`style.css`**: Defines the premium, animated look of the game. The river has a constant flowing wave animation, the boat moves smoothly using CSS transitions (`transform: translateX()`), and items hover using 3D button effects.
- **`script.js`**: Holds the game state, validates actions, and updates the HTML DOM dynamically when you click elements.

---

## 2. Managing the Game State

Games operate based on a defining "state". In `script.js`, we define the initial positions of the boat and the entities (wolf, goat, cabbage).

```javascript
let state = {
    boatPosition: 'left', // The boat starts on the 'left' side
    items: {
        wolf: 'left',    // Items start on the 'left' bank
        goat: 'left',
        cabbage: 'left'
    },
    boatOccupant: null    // The boat is initially empty
};
```
Whenever something happens (an item is clicked, or the boat moves), we update this object to keep an accurate source of truth for the logic validating step.

---

## 3. Game Interaction Logic (Clicks)

When the player clicks on an animal/cabbage, the `handleItemClick(itemId)` function runs. Here's a step-by-step breakdown:

1. **If the item is currently inside the boat**:
   We simply remove it from the boat. Its new location becomes the same as the `boatPosition`. For example, if the boat is on the right bank, the item moves to the right bank. `state.boatOccupant` becomes `null`.
   
2. **If the item is currently on a bank**:
   - First, we check if the boat is actually on the same bank. We can't put a wolf in a boat that is across the river! If it's on the wrong bank, `shakeBoat()` executes.
   - Second, we check if the boat is full. Our boat capacity is 1 (plus the farmer). If `state.boatOccupant !== null`, the boat shakes.
   - If both checks pass, the item's location updates to `'boat'`, and we append the item into the boat's DOM element.

---

## 4. Crossing the River

When you click the **"Cross River"** button, this simple logic is triggered:
```javascript
state.boatPosition = state.boatPosition === 'left' ? 'right' : 'left';
```
This toggles the boat position between left and right. 
It also swaps CSS class names on the boat (`.at-left` and `.at-right`), triggering a 1-second CSS `transition`.

Once the 1-second animation finishes, a `setTimeout` triggers `checkGameState()`.

---

## 5. Game Rule Validations

The classic rules of the game state that:
- You cannot leave a **Wolf** and a **Goat** alone together. The wolf eats the goat.
- You cannot leave a **Goat** and a **Cabbage** alone together. The goat eats the cabbage.

The farmer (boat) travels to one side, leaving whatever is on the other side "alone". So our logic is as follows:

### Validating Loss Conditions
1. **If the boat is on the Right Bank:** The Farmer is on the right. We check the Left Bank.
   - Do the `leftItems` array contain `wolf` AND `goat`? -> You lose.
   - Do the `leftItems` array contain `goat` AND `cabbage`? -> You lose.

2. **If the boat is on the Left Bank:** The Farmer is on the left. We check the Right Bank.
   - Do the `rightItems` array contain `wolf` AND `goat`? -> You lose.
   - Do the `rightItems` array contain `goat` AND `cabbage`? -> You lose.

### Validating the Win Condition
```javascript
// Check win condition
if (rightItems.length === 3 && state.boatPosition === 'right') {
    gameOver('Congratulations! You successfully transported everyone...', true);
}
```
If the array of items on the right bank contains 3 items (all of them), the user has won the game!

---

By adhering strictly to checking the logic *after* the boat reaches the target bank, this implementation accurately models the classic logic puzzle in real time.
