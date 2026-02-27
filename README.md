# Project Title
OpenClaw Daily Digest — Personal AI Assistant

## The Problem
Managing daily tasks, keeping up with the weather, staying updated with news, and scheduling can be overwhelming when spread across multiple disparate applications. Users often face excessive context switching and need a centralized, intelligent, and private way to track their to-dos and receive timely daily summaries without losing focus.

## Our Solution
A locally-hosted personal AI assistant built on the OpenClaw framework. It seamlessly integrates a Task Manager to track to-dos with priorities, and a Daily Digest skill to provide personalized morning briefings and evening wrap-ups (including weather and task updates). All interactions happen naturally through a conversational messaging interface, providing an all-in-one assistant experience.

## Solution Architecture
The system utilizes the OpenClaw Gateway as the core engine running locally on the user's machine, ensuring quick response times and better privacy. It connects to Large Language Models (like Google Gemini) via API to process natural language. Custom instructions (`SOUL.md` and `AGENTS.md`) define the AI's friendly professional persona. "Skills" (`daily-digest` and `task-manager`) are implemented as modular Node.js scripts that the core engine invokes to fetch external data (e.g., OpenWeatherMap) or manage local state for task tracking.

## Deliverables
- A fully configured OpenClaw workspace environment (`openclaw.json`).
- Custom AI persona profiles (`SOUL.md`, `AGENTS.md`).
- A `task-manager` skill supporting CRUD operations and prioritization for to-do items.
- A `daily-digest` skill with integrated weather updates and summary briefings.
- Lightweight Python and Shell entrypoint scripts (`main.py`, `start_agent.sh`) for easy local agent discovery and startup.

## Tech Stack
- **Framework:** OpenClaw 
- **Languages:** Node.js (JavaScript), Python, Shell Scripting
- **AI/LLM:** Google Gemini (configured as default model), OpenAI/Anthropic (optional)
- **APIs:** OpenWeatherMap API

## Business Impact
This solution directly increases personal and organizational productivity by reducing the time spent managing fragmented task lists and seeking daily updates. In business or enterprise contexts, deploying similar lightweight, locally-running AI agents can protect sensitive data privacy while simultaneously automating routine administrative and tracking tasks. This leads to reduced operational friction, better task adherence, and overall improved efficiency across teams.

## Project Snapshots (Minimum 5 Pictures)
*(Please add your project screenshots in this section)*
1. ![Dashboard / Gateway Running](placeholder_image_1.png)
2. ![Daily Digest Conversation](placeholder_image_2.png)
3. ![Task Manager in Action](placeholder_image_3.png)
4. ![Agent Interaction Console](placeholder_image_4.png)
5. ![Project Code Structure](placeholder_image_5.png)

## Project URL
[Insert your GitHub or live project URL here]

## Project Video
**Create a video of the project.**

**What to do:** Create a video of the project explaining the input, output, tool, how it works, and its features. The video length should not be more than 10 minutes. 
Use Bandicam for video recording: https://www.bandicam.com/downloads/?srsltid=AfmBOoqh7HLvcn6QlHlaKSW8cW3S9q8TeH2sChkfZJq2qNf8K0VCMKH3

**Share the video file.** The video file name should be the project name. Load the video to Google Drive and send the direct view URL for download.
*(Insert your Google Drive URL here once recorded)*
