# 🧩 Signal Decoder: The Invisible Pattern Game

A visual memory puzzle game built with **React** and **Tailwind CSS**. The objective is to memorize a random pattern of prime numbers on a 5x5 grid and recall them after they disappear.

## 🎮 How to Play (Tutorial)

The game tests your short-term memory and pattern recognition.

### **Step 1: Start the Round**
Click the **"Start Game"** button. The game will switch to **"Watch!"** mode.

### **Step 2: Memorize the Pattern (3 Seconds)**
* A 5x5 grid will appear.
* **6 specific boxes** will flash **Yellow**.
* These boxes represent a random selection of **Prime Numbers** (e.g., 2, 5, 11, etc.).
* You have **3 seconds** to memorize their positions.

### **Step 3: The Guessing Phase**
* The timer hits **0**.
* All lights turn **OFF** (Grey).
* The game status changes to **"Guess!"**.

### **Step 4: Recall & Click**
* Click on the boxes you believe were just flashing.
* **Correct Click:** Turns **Green**.
* **Wrong Click:** Turns **Red** and the game ends immediately (**Game Over**).
* **Victory:** If you successfully click all 6 correct boxes, you **Win**.

---

## ⚙️ How it Works (Technical Logic)

The game runs on a strictly defined state machine to handle the gameplay loop.

### 1. The Grid System
The grid consists of **25 cells** (Indices 0 to 24).
We identify **Prime Numbers** within this range: `[2, 3, 5, 7, 11, 13, 17, 19, 23]`.

### 2. Random Pattern Generation
When the game starts, the app selects a unique pattern using a **"Shuffle & Slice"** algorithm:
1.  Take the list of all 9 primes.
2.  Shuffle them randomly using `Math.random()`.
3.  Slice the first **6 items** to create the `activePattern`.

### 3. State Management
The game flows through 4 distinct states (`gameState`):
* `idle`: Waiting for the user to start.
* `memorize`: Showing the pattern (Clicks are disabled).
* `guess`: Hiding the pattern (Clicks are enabled).
* `won` / `lost`: displaying the result.

### 4. Validation Logic
Every time a user clicks a box during the **Guess** phase:
```javascript
if (activePattern.includes(index)) {
  // Good: Add to userClicks array
  // If userClicks.length === 6 -> WIN
} else {
  // Bad: Instant LOSS
}