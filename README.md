# Baku

Baku is a scheduled job runner designed to generate content using Large Language Models (LLMs) and publish the results to the Otakemaru ecosystem. It supports multiple LLM providers and uses standard Cron syntax for scheduling.

## Features

- **Scheduled Execution**: Leverages `node-cron` for precise job scheduling.
- **Multi-LLM Support**: Integration with Google Gemini and Ollama.
- **Prompt Management**: Prompts are stored in separate Markdown files for easy maintenance.
- **Automated Publishing**: Seamlessly publishes generated content as Markdown documents to the Otakemaru S2S API.
- **Configuration Validation**: Uses Joi to ensure job configurations are valid before execution.

## Prerequisites

- [Node.js](https://nodejs.org/) (v20 or higher recommended)
- Access to an LLM provider (Google Gemini API Key or a local Ollama instance)
- Credentials for the Otakemaru S2S API

## Getting Started

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd baku
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure environment variables**:
    Create a `.env` file in the root directory and add the following:
    ```env
    # Required
    OTAKEMARU_S2S_USER=your_user
    OTAKEMARU_S2S_PASSWORD=your_password

    # Optional
    GEMINI_API_KEY=your_gemini_api_key
    OLLAMA_BASE_URL=http://localhost:11434
    OTAKEMARU_API_URL=http://localhost:4000
    NODE_ENV=development
    ```

4.  **Define your jobs**:
    Add JSON files to the `jobs/` directory and corresponding prompts to the `prompts/` directory (see [Job Configuration](#job-configuration)).

5.  **Run the application**:
    ```bash
    # Development mode (with nodemon)
    npm run dev

    # Production mode
    npm start
    ```

## Job Configuration

Jobs are defined as JSON files in the `jobs/` directory. Each job must follow this structure:

```json
{
  "id": "my-daily-report",
  "name": "Daily Summary Report",
  "cron": "0 9 * * *",
  "llm": {
    "provider": "gemini",
    "model": "gemini-1.5-flash"
  },
  "prompts": {
    "system_path": "./prompts/report-system.md",
    "user_path": "./prompts/report-user.md"
  },
  "output": {
    "target_identifier": "target@example.com",
    "title_template": "Daily Report - {YYYY-MM-DD}"
  }
}
```

### Fields

- `id`: Unique identifier for the job.
- `name`: Display name for logging.
- `cron`: Standard Cron syntax (e.g., `* * * * *` for every minute).
- `llm`:
    - `provider`: `gemini` or `ollama`.
    - `model`: The specific model ID (e.g., `gemini-1.5-flash`, `llama3`).
- `prompts`: Paths to the Markdown files containing the system and user prompts.
- `output`:
    - `target_identifier`: The target recipient or category in Otakemaru.
    - `title_template`: The title of the published document. Supports `{YYYY-MM-DD}` placeholder.

## Development

- **Linting**: `npm run lint`
- **Formatting**: `npm run format`
- **Testing**: `npm test`
