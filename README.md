# HypeSquad Panel

A clean and lightweight Discord bot panel for HypeSquad house selection.

## Features

* Clean and minimal Discord interface
* HypeSquad house selection
* Bravery, Brilliance and Balance
* Private interaction flow
* Discord Components V2
* Environment variable configuration
* Simple Node.js structure

## Houses

**Bravery**
Courage, presence and determination.

**Brilliance**
Creativity, intelligence and innovation.

**Balance**
Balance, calm and harmony.

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/hypesquad-panel.git
cd hypesquad-panel
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file in the project root and configure your environment variables:

```env
DISCORD_TOKEN=your_bot_token
OWNER_ID=your_discord_user_id
```

Start the bot:

```bash
node .
```

Or, if configured in `package.json`:

```bash
npm start
```

## Configuration

The project uses `.env` for sensitive configuration.

Example:

```env
DISCORD_TOKEN=your_bot_token
OWNER_ID=your_discord_user_id
```

Make sure `.env` is included in `.gitignore`:

```gitignore
.env
node_modules/
```

**Never commit your bot token or other private credentials to GitHub.**

## Usage

Once the bot is running, use the configured command to open the HypeSquad panel and select the desired house.

## Project Structure

```text
hypesquad-panel/
├── src/
│   ├── commands/
│   ├── handlers/
│   └── events/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── index.js
```

## Disclaimer

This project is provided for educational and development purposes.

Use the project only with accounts and environments you are authorized to use, and comply with Discord's Terms of Service and Developer Policy.

## License

This project is provided as-is for educational purposes.
