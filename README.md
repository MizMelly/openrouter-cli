# OpenRouter CLI Application

A simple Command Line Interface (CLI) application built with Node.js that accepts a user prompt, sends it to the OpenRouter AI API, and prints the AI-generated response to the console.

## Features

* Accepts user prompts via command-line arguments
* Sends prompts to OpenRouter using a direct API call
* Retrieves and displays AI-generated responses
* Uses environment variables for API credentials and model configuration
* Keeps sensitive information secure by loading variables from a `.env` file

## Requirements

* Node.js installed
* An OpenRouter account
* An OpenRouter API key

## Installation

Clone the repository:

```bash
git clone https://github.com/MizMelly/openrouter-cli.git
cd openrouter-cli
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root and add:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
MODEL_NAME=anthropic/claude-3.5-haiku
```

> Note: The `.env` file is excluded from version control using `.gitignore`.

## Usage

Run the application from the terminal:

```bash
node main.js "What is Artificial Intelligence?"
```

Example output:

```text
AI Response:

Artificial Intelligence (AI) is a branch of computer science...
```

## Project Structure

```text
openrouter-cli/
│
├── main.js
├── package.json
├── .gitignore
├── README.md
└── .env (not committed)
```

## Technologies Used

* Node.js
* Axios
* Dotenv
* OpenRouter API

## Author

Joy Kuroko

## License

This project is created for educational purposes.
