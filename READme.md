# Module 415 | Mod 9 | Lab 9.2: State and Events

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Questions](#questions)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)


## Overview

In this lab, you will create an interactive character counter application that demonstrates state management and event handling in React. The application will allow users to input text and see real-time statistics about their input, including character count, word count, and reading time. This lab focuses on state management, event handling, and component interaction using React hooks.

~ Workplace Context ~
Imagine you are a frontend developer working on a content management system. Your team needs a component that helps content writers track their progress while writing articles. The component should provide immediate feedback about the content length and estimated reading time, helping writers meet specific content requirements.

This lab will help you practice building interactive features that respond to user input in real-time, a common requirement in modern web applications.

### The challenge

- Implement state management using the useState hook.
- Create and handle user events effectively.
- Build components that update their UI based on state changes.
- Implement the callback pattern for component communication.
- Create a responsive and user-friendly interface.

### Screenshot

### Links

- Assignment URL: https://ps-lms.vercel.app/curriculum/se/415/lab-2
- GitHub URL: https://github.com/agross705/Lab-9.2.git

## My process

- Created a textarea component to capture user input
- Implemented functions to calculate statistics
- Connected calculations to the state
- Tested the componet with different imputs

### Built with

- React
- TypeScript

### Questions

1. How did you handle state updates when the text changed?
- By using React state to store the current text input and updated it through an onChange handler tied to the textarea. Each time the user typed, the handler updated the state with the new value, which triggered recalculations for word count, character count, and estimated reading time.

2. What considerations did you make when calculating reading time?
- Reading time was calculated based on the total word count and the average reading speed of about 3 words per min (based off of the example given in the lab).

3. How did you ensure the UI remained responsive during rapid text input?
- By keeping the calculations lightweight and performing them directly from the updated text state instead of making any asynchronous or heavy calculations, thus unsuring that updates happened instantly without slowing down typing.

4. What challenges did you face when implementing the statistics calculations?
- Accurately counting words while ignoring extra spaces or line breaks, which was resolved by splitting the text carefully so the word count stayed accurate even when users typed quickly.

### What I learned

How to build interactive components that update in real time based on user input. Including managing state changes efficiently, calculating dynamic ststistics (word count & reading time), and ensuring the UI remains responsive during rapid typing. This also reinforced the importance og handling edge cases to keep calculations accurate

### Continued development

- Add CSS styling

### Useful resources

- MDN | https://developer.mozilla.org/en-US/

## Author

- GitHub | agross705 | https://github.com/agross705

## Acknowledgments

Quinn Shannon
