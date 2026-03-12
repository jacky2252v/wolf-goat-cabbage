--- script.js	(Original JavaScript Code)
+++ script.js	(With Easy Explanations)
@@ -1,13 +1,21 @@
+// STEP 1: We wait for the entire webpage to load before running any of our game code.
 document.addEventListener('DOMContentLoaded', () => {
-    // Game Entities and their locations
+
+    // STEP 2: Imagine 'state' as the game's memory. It remembers where everything is at all times.
     let state = {
-        boatPosition: 'left', // 'left' or 'right'
+        // The boat always starts on the left side of the river
+        boatPosition: 'left', 
+        
+        // We also start all our characters (wolf, goat, cabbage) on the left bank
         items: {
             wolf: 'left',
             goat: 'left',
             cabbage: 'left'
         },
+        
+        // 'boatOccupant' tracks what item is currently sitting inside the boat. 'null' means the boat is empty.
         boatOccupant: null
     };
 
@@ -14,6 +23,7 @@
 
+    // STEP 3: We grab all the important parts of our webpage (banks, boat, buttons) so JavaScript can interact with them later.
     const DOM = {
         leftBank: document.querySelector('#left-bank .items-container'),
         rightBank: document.querySelector('#right-bank .items-container'),
@@ -28,6 +39,7 @@
     };
 
+    // These are the emojis we use to represent our characters on the screen
     const emojis = {
         wolf: '🐺',
         goat: '🐐',
@@ -34,6 +46,7 @@
     };
 
+    // STEP 4: This is the "Reset Button". It cleans everything up and starts a fresh new game.
     function initGame() {
         state = {
@@ -43,6 +56,7 @@
             boatOccupant: null
         };
         
+        // Empty out the banks and the boat on the webpage visually
         DOM.leftBank.innerHTML = '';
         DOM.rightBank.innerHTML = '';
         DOM.boatSlot.innerHTML = '';
@@ -49,6 +63,7 @@
         DOM.boat.className = 'boat at-left';
         
+        // Loop through our 3 items to recreate them on the webpage one by one
         ['wolf', 'goat', 'cabbage'].forEach(item => {
             const el = document.createElement('div');
@@ -58,6 +73,7 @@
             el.textContent = emojis[item];
             el.title = item.charAt(0).toUpperCase() + item.slice(1);
             
+            // Make it so that something happens whenever the player clicks on an item!
             el.addEventListener('click', () => handleItemClick(item));
             DOM.leftBank.appendChild(el);
@@ -64,15 +80,18 @@
 
+        // Hide the "Game Over" popup screen since we are just starting
         DOM.modal.classList.add('hidden');
     }
 
+    // STEP 5: This runs whenever the player clicks an animal or the cabbage
     function handleItemClick(itemId) {
+        // First, check where this item currently is (left bank, right bank, or inside the boat?)
         const itemLocation = state.items[itemId];
         
         if (itemLocation === 'boat') {
-            // Unload from boat to current bank
+            // If it's already in the boat, move it OUT of the boat and drop it onto the current bank
             state.items[itemId] = state.boatPosition;
             state.boatOccupant = null; // Boat is empty now
             moveElementToDOM(itemId, state.boatPosition === 'left' ? DOM.leftBank : DOM.rightBank);
         } else {
-            // Try to load item from bank to boat
+            // If it's currently on a bank, we try to put it INTO the boat.
             if (itemLocation !== state.boatPosition) {
-                // Cannot load item if boat is not on the same bank
+                // But wait! If the boat is on the opposite side of the river, we can't put it in! Give it a warning shake.
                 shakeBoat();
                 return;
             }
@@ -79,7 +98,7 @@
             if (state.boatOccupant !== null) {
-                // Boat is full!
+                // If the boat already has something inside it, we can't add another! Shake the boat as a warning.
                 shakeBoat();
                 return;
             }
-            // Load to boat
+            // Everything is okay! Put the item inside the boat.
             state.items[itemId] = 'boat';
             state.boatOccupant = itemId;
@@ -88,6 +107,7 @@
     }
 
+    // STEP 6: This is just a little helper that physically moves the item across the screen
     function moveElementToDOM(itemId, targetContainer) {
         const el = document.getElementById(itemId);
@@ -94,6 +114,7 @@
     }
 
+    // A fun little animation that wiggles the boat if the player tries to make an illegal move
     function shakeBoat() {
         DOM.boat.style.transform += ' rotate(5deg)';
@@ -100,10 +121,12 @@
     }
 
+    // STEP 7: What happens when you click "Cross River"?
     DOM.moveBoatBtn.addEventListener('click', () => {
-        // Move the boat
+        // We look at where the boat is, and flip it to the other side
         state.boatPosition = state.boatPosition === 'left' ? 'right' : 'left';
         DOM.boat.className = `boat at-${state.boatPosition}`;
         
-        // After transition time (1s), validate state
+        // Wait 1 second for the boat's moving animation to finish, then check if anyone ate anyone!
         setTimeout(checkGameState, 1000); 
     });
 
@@ -110,21 +133,26 @@
+    // STEP 8: The Game Rules! After the boat moves, we enforce the rules.
     function checkGameState() {
-        // Get items on left and right bank
+        // Make lists of who is left alone on the Left Bank and who is on the Right Bank
         const leftItems = Object.keys(state.items).filter(k => state.items[k] === 'left');
         const rightItems = Object.keys(state.items).filter(k => state.items[k] === 'right');
 
-        // Check loss conditions. Farmer is with the boat.
+        // SCENARIO A: The farmer is on the Right side right now. This means the animals on the Left side are completely alone!
         if (state.boatPosition === 'right') {
+            // Did we leave the hungry wolf alone with the poor goat?
             if (leftItems.includes('wolf') && leftItems.includes('goat')) {
                 gameOver('You left the wolf with the goat! The wolf ate the goat.', false);
                 return;
             }
+            // Did we leave the hungry goat alone with the cabbage?
             if (leftItems.includes('goat') && leftItems.includes('cabbage')) {
                 gameOver('You left the goat with the cabbage! The goat ate the cabbage.', false);
                 return;
             }
         }
         
+        // SCENARIO B: The farmer is on the Left side right now. This means the animals on the Right side are completely alone!
         if (state.boatPosition === 'left') {
             if (rightItems.includes('wolf') && rightItems.includes('goat')) {
@@ -131,21 +159,25 @@
                 return;
             }
             if (rightItems.includes('goat') && rightItems.includes('cabbage')) {
                 gameOver('You left the goat with the cabbage! The goat ate the cabbage.', false);
                 return;
             }
         }
 
-        // Check win condition
+        // SCENARIO C: You Win! Are all 3 items safely on the Right Bank?
         if (rightItems.length === 3 && state.boatPosition === 'right') {
             gameOver('Congratulations! You successfully transported everyone across the river!', true);
         }
     }
 
+    // STEP 9: The "Game Over / You Won" popup screen behavior
     function gameOver(message, isWin) {
         DOM.modalTitle.textContent = isWin ? 'You Won! 🎉' : 'Game Over! 💀';
@@ -154,8 +186,10 @@
     }
 
+    // When the "Try Again" button is clicked on the popup, start the game over
     DOM.restartBtn.addEventListener('click', initGame);
 
+    // Actually run the setup process to start the game for the very first time!
     initGame();
 });
