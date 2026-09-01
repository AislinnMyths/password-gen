# Password Generator

A web-based app that generates secure passwords as a learning project, using HTML, CSS and JavaScript.

## Description

This generator has a dark mode, options to copy to the clipboard and show/hide the password. The principles of clean code were applied: DRY, YAGNI, KISS and SSOT.

## Demo

[Live demo](https://aislinnmyths.github.io/password-gen/)

## Features

- Slider to choose password length (13-25 characters)
- Guaranteed minimum security with uppercase, numbers and symbols
- Show/hide password toggle
- Light and dark mode
- Copy to clipboard with visual confirmation

## Technical decisions

- `crypto.getRandomValues()` for cryptographically secure randomness (instead of `Math.random()`)
- Fisher-Yates shuffle algorithm for unbiased character randomization
- Modular JS with ES6 `import`/`export`
- No frameworks, no external dependencies

## Status

Finished