# 🦞 OpenClaw Daily Digest — Personal AI Assistant Project

> A simple OpenClaw project featuring a **Daily Digest** skill that helps you manage tasks, get weather updates, and receive daily summaries — all from your favorite messaging app.

## 📋 Overview

This project is built on top of [OpenClaw](https://openclaw.ai/), a personal AI assistant that runs on your own machine. It includes:

- **Daily Digest Skill** — Summarizes your day, tracks tasks, provides weather & news
- **Task Manager Skill** — A lightweight to-do list manager with priorities
- **Custom Configuration** — Pre-configured `openclaw.json` for easy setup
- **Custom Persona** — A friendly, professional assistant persona via `SOUL.md`

## 🚀 Prerequisites

- **Node.js 22+** — [Download here](https://nodejs.org/)
- **OpenClaw CLI** — Install via:
  ```bash
  curl -fsSL https://openclaw.ai/install.sh | bash
  ```

## 🛠️ Setup

### 1. Install OpenClaw (if not already installed)

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

### 2. Clone / Copy this project

```bash
# If you cloned this repo, navigate to it:
cd /path/to/openclaw

# Or copy the skills to your OpenClaw workspace:
cp -r skills/ ~/.openclaw/workspace/skills/
cp SOUL.md ~/.openclaw/workspace/SOUL.md
cp AGENTS.md ~/.openclaw/workspace/AGENTS.md
```

### 3. Configure OpenClaw

Copy the example config to your OpenClaw home:

```bash
cp openclaw.json ~/.openclaw/openclaw.json
```

> ⚠️ **Important**: Edit `~/.openclaw/openclaw.json` and add your API keys!

### 4. Run the onboarding wizard

```bash
openclaw onboard --install-daemon
```

### 5. Start the Gateway

```bash
openclaw gateway --port 18789
```

### 6. Open the Dashboard

```bash
openclaw dashboard
```

## 📂 Project Structure

```
openclaw/
├── README.md                          # This file
├── openclaw.json                      # OpenClaw configuration
├── SOUL.md                            # Custom assistant persona
├── AGENTS.md                          # Agent instructions
├── skills/
│   ├── daily-digest/
│   │   ├── SKILL.md                   # Daily Digest skill definition
│   │   └── scripts/
│   │       └── digest.js              # Digest generation script
│   └── task-manager/
│       ├── SKILL.md                   # Task Manager skill definition
│       └── scripts/
│           └── tasks.js               # Task management script
└── package.json                       # Project metadata & dependencies
```

## 💬 Usage

Once set up, interact with your assistant via any connected channel:

| Command | Description |
|---------|-------------|
| `/digest` | Get your daily digest summary |
| `/digest morning` | Get a morning briefing |
| `/digest evening` | Get an evening wrap-up |
| `/tasks` | List all your tasks |
| `/tasks add Buy groceries` | Add a new task |
| `/tasks done 1` | Mark task #1 as complete |
| `/tasks priority 2 high` | Set task #2 to high priority |

You can also just chat naturally:
- *"What's on my plate today?"*
- *"Add 'call dentist' to my to-do list"*
- *"Give me a summary of my tasks"*

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | OpenAI API key for LLM | Yes (or use Anthropic) |
| `ANTHROPIC_API_KEY` | Anthropic API key for LLM | Yes (or use OpenAI) |
| `WEATHER_API_KEY` | OpenWeatherMap API key | Optional |

### Customization

- Edit `SOUL.md` to change the assistant's personality
- Edit `AGENTS.md` to modify high-level agent behavior
- Edit skill `SKILL.md` files to customize skill instructions
- Edit `openclaw.json` to change model settings and skill configs

## 📚 Resources

- [OpenClaw Website](https://openclaw.ai/)
- [OpenClaw Documentation](https://docs.openclaw.ai/)
- [OpenClaw GitHub](https://github.com/openclaw/openclaw)
- [Skills Documentation](https://docs.openclaw.ai/skills)
- [ClawHub (Community Skills)](https://clawhub.com)

## 📄 License

MIT License — See [LICENSE](./LICENSE) for details.
