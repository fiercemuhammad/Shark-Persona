# Shark Persona

Shark Persona is a web-based gamified personality quiz that I built. It has many categories of sharks and a 1 in a 100 rare shark. You basically take a quiz, and after that it links your personality with the closest shark using probabilistic determination.

## The Idea

I recently got back from Karachi, and I have been fascinated with marine life and sea creatures. I got the idea to make Shark Persona when I visited another animal-based personality quiz. I decided to add a touch of the sea, and hence I made Shark Persona. Through Shark Persona, I wish to give people a pleasant experience and to really understand themselves.

I didn't initially plan to include an encyclopedia, but while researching facts and behavioural info about sharks, I realized that there was just too much info about them and that it would be a good way to learn if I included an encyclopedia page in Shark Persona as well.

## Features

1. **Personality quiz:** Shark Persona has a 12-question-based personality quiz that links your personality to a shark.
2. **Rare shark:** It has a 1 in a 100 rare shark that is purely probabilistic and probably took me the longest to code.
3. **Shark encyclopedia:** Allows you to get facts and cool info about sharks. It is a way to learn more about them.
4. **Logbook:** Saves your previous results locally.
5. **Search and filters:** I've added search and filters to add more interactivity.

## Technologies Used

1. **HTML5:** Used to build the skeleton of the webpage.
2. **CSS3:** Used to style and enhance the layout of the page.
3. **JavaScript:** To code interactivity and a dynamic website feel.
4. **NanoBanana:** Used to make the images of the sharks as uniform in the sea.

## Problems and Challenges

This project was the largest and most time-taking thing I've ever developed in the website category. I faced a ton of challenges while building Shark Persona, starting off strong with my Hackatime not being properly connected for the first 2 hours, so I didn't track them.

Another challenge I faced was finding the images of the sharks. I initially tried using icons, but those looked terrible, so I asked NanoBanana to give me the images of the fish.

The most significant challenge I faced, from which I probably learnt the most, was the 1 in a 100 odds coding of the rare shark. I've never coded probability in a website, especially through JavaScript, and this allowed me to learn it. Although it was hard, it was fun.

## Setup Instructions

To run Shark Persona, here are the steps:

### Method 1: Clone the repository

1. Clone the repo:

   ```bash
   git clone https://github.com/fiercemuhammad/Shark-Persona.git
   ```

2. Open the folder:

   ```bash
   cd Shark-Persona
   ```

3. Open the `index.html` file.

### Method 2: Download the ZIP file

Another way to set it up is to download the ZIP file. For that, here are the instructions:

1. Open the repo in GitHub here: https://github.com/fiercemuhammad/Shark-Persona
2. Download the ZIP file.
3. Extract the ZIP file.
4. Open the `index.html` file.

## Keyboard Controls

I've added keyboard-based controls to make navigation in the quiz much easier.

| Key | Actual function |
|---|---|
| `1` | Select the first answer |
| `2` | Select the second answer |
| `3` | Select the third answer |
| `4` | Select the fourth answer |
| `←` Left Arrow | Go to the previous question |
| `→` Right Arrow | Go to the next question, if an answer is selected |
| `Enter` | Continue to the next question, or submit on the final question |

Some important logic I coded in it is that:

- You cannot move to the next question until you enter an answer.
- You cannot go back before the first question, even using the Left Arrow.
- It does not submit unless you have answered all 12 questions.
- The shortcuts are handled by a keyboard event listener.

## Screenshots

### Homepage

![Shark Persona homepage](assets/screenshots/homepage.png)

### Quiz

![Shark Persona quiz](assets/screenshots/quiz.png)

### Results

![Shark Persona results page](assets/screenshots/results.png)

### Shark Encyclopedia

![Shark Persona shark encyclopedia](assets/screenshots/encyclopedia.png)

## AI Disclosure

I initially used Gemini to see the layout and logic of the website and used NanoBanana to make the images for the sharks. After this, I coded the entire website from scratch myself, which took approximately 14 to 15 hours.

## Author

Created by: Muhammad Bin Haseeb

GitHub (you're already here): https://github.com/fiercemuhammad
