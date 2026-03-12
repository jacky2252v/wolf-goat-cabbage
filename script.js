document.addEventListener('DOMContentLoaded', () => {
    // Game Entities and their locations
    let state = {
        boatPosition: 'left', // 'left' or 'right'
        items: {
            wolf: 'left',
            goat: 'left',
            cabbage: 'left'
        },
        boatOccupant: null
    };

    const DOM = {
        leftBank: document.querySelector('#left-bank .items-container'),
        rightBank: document.querySelector('#right-bank .items-container'),
        boatSlot: document.getElementById('boat-slot'),
        boat: document.getElementById('boat'),
        moveBoatBtn: document.getElementById('move-boat-btn'),
        modal: document.getElementById('modal'),
        modalTitle: document.getElementById('modal-title'),
        modalMessage: document.getElementById('modal-message'),
        restartBtn: document.getElementById('restart-btn')
    };

    const emojis = {
        wolf: '🐺',
        goat: '🐐',
        cabbage: '🥬'
    };

    function initGame() {
        state = {
            boatPosition: 'left',
            items: {
                wolf: 'left',
                goat: 'left',
                cabbage: 'left'
            },
            boatOccupant: null
        };
        
        DOM.leftBank.innerHTML = '';
        DOM.rightBank.innerHTML = '';
        DOM.boatSlot.innerHTML = '';
        DOM.boat.className = 'boat at-left';
        
        ['wolf', 'goat', 'cabbage'].forEach(item => {
            const el = document.createElement('div');
            el.className = 'item';
            el.id = item;
            el.textContent = emojis[item];
            el.title = item.charAt(0).toUpperCase() + item.slice(1);
            
            el.addEventListener('click', () => handleItemClick(item));
            DOM.leftBank.appendChild(el);
        });

        DOM.modal.classList.add('hidden');
    }

    function handleItemClick(itemId) {
        const itemLocation = state.items[itemId];
        
        if (itemLocation === 'boat') {
            // Unload from boat to current bank
            state.items[itemId] = state.boatPosition;
            state.boatOccupant = null;
            moveElementToDOM(itemId, state.boatPosition === 'left' ? DOM.leftBank : DOM.rightBank);
        } else {
            // Try to load item from bank to boat
            if (itemLocation !== state.boatPosition) {
                // Cannot load item if boat is not on the same bank
                shakeBoat();
                return;
            }
            if (state.boatOccupant !== null) {
                // Boat is full!
                shakeBoat();
                return;
            }
            // Load to boat
            state.items[itemId] = 'boat';
            state.boatOccupant = itemId;
            moveElementToDOM(itemId, DOM.boatSlot);
        }
    }

    function moveElementToDOM(itemId, targetContainer) {
        const el = document.getElementById(itemId);
        if (el && targetContainer) {
            targetContainer.appendChild(el);
        }
    }

    function shakeBoat() {
        DOM.boat.style.transform += ' rotate(5deg)';
        setTimeout(() => {
            DOM.boat.style.transform = DOM.boat.style.transform.replace(' rotate(5deg)', '');
        }, 150);
    }

    DOM.moveBoatBtn.addEventListener('click', () => {
        // Move the boat
        state.boatPosition = state.boatPosition === 'left' ? 'right' : 'left';
        DOM.boat.className = `boat at-${state.boatPosition}`;
        
        // After transition time (1s), validate state
        setTimeout(checkGameState, 1000); 
    });

    function checkGameState() {
        // Get items on left and right bank
        const leftItems = Object.keys(state.items).filter(k => state.items[k] === 'left');
        const rightItems = Object.keys(state.items).filter(k => state.items[k] === 'right');

        // Check loss conditions. Farmer is with the boat.
        if (state.boatPosition === 'right') {
            if (leftItems.includes('wolf') && leftItems.includes('goat')) {
                gameOver('You left the wolf with the goat! The wolf ate the goat.', false);
                return;
            }
            if (leftItems.includes('goat') && leftItems.includes('cabbage')) {
                gameOver('You left the goat with the cabbage! The goat ate the cabbage.', false);
                return;
            }
        }
        
        if (state.boatPosition === 'left') {
            if (rightItems.includes('wolf') && rightItems.includes('goat')) {
                gameOver('You left the wolf with the goat! The wolf ate the goat.', false);
                return;
            }
            if (rightItems.includes('goat') && rightItems.includes('cabbage')) {
                gameOver('You left the goat with the cabbage! The goat ate the cabbage.', false);
                return;
            }
        }

        // Check win condition
        if (rightItems.length === 3 && state.boatPosition === 'right') {
            gameOver('Congratulations! You successfully transported everyone across the river!', true);
        }
    }

    function gameOver(message, isWin) {
        DOM.modalTitle.textContent = isWin ? 'You Won! 🎉' : 'Game Over! 💀';
        DOM.modalTitle.className = isWin ? 'win-title' : 'lose-title';
        DOM.modalMessage.textContent = message;
        DOM.modal.classList.remove('hidden');
    }

    DOM.restartBtn.addEventListener('click', initGame);

    initGame();
});
