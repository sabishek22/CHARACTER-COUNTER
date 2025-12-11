# Character Counter

A simple **Character Counter** web app built using HTML, CSS, and JavaScript. 
It allows users to type a message in a textarea, shows the live character count, and enforces a maximum limit of 200 characters with a clear warning message.

## Features

- Live character count display in the format `current/200`.
- Maximum limit of 200 characters enforced for the textarea.
- Extra characters are automatically trimmed once the limit is reached.
- Warning message appears when the user hits the maximum character limit.
- Clean, responsive UI with a gradient card layout and background image.

## Technologies Used

- **HTML5** for structure
- **CSS3** for styling and layout
- **JavaScript (ES6)** for character counting logic

## How It Works

- The textarea listens for the `input` event.
- The current character length is calculated using `value.length`.
- If the length exceeds 200, the text is trimmed using `substring(0, maxChars)`.
- The character counter text (`0/200`) is updated dynamically.
- A warning message is shown when the limit is reached and hidden when below the limit.

## Project Structure

character-counter/
│
├── index.html # Main HTML file
├── style.css # Styles for layout and design
└── script.js # JavaScript character counter logic


## Author

Created by **Abishek S**  
MERN Stack learner | Frontend enthusiast  

Feel free to use, modify, or improve this projec
