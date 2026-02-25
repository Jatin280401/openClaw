---
name: daily-digest
description: Generate personalized daily digest summaries with tasks, weather, and productivity tips. Supports morning and evening briefings.
homepage: https://openclaw.ai
user-invocable: true
metadata: { "openclaw": { "emoji": "📰", "os": ["darwin", "linux", "win32"] } }
---

# Daily Digest Skill

Generate a personalized daily digest for the user. This skill combines task status, weather information, and productivity tips into a concise briefing.

## Usage

The user can invoke this skill by saying things like:
- "Give me my daily digest"
- "Morning briefing"
- "What's my evening summary?"
- `/digest`
- `/digest morning`
- `/digest evening`

## Instructions

When the user requests a digest:

1. **Determine the time of day** based on the current time:
   - Morning (before 12:00): Use the morning template
   - Afternoon (12:00–17:00): Use a midday check-in
   - Evening (after 17:00): Use the evening template

2. **Gather task data** by running the task manager script:
   ```bash
   node {baseDir}/../task-manager/scripts/tasks.js list --format json
   ```

3. **Get weather data** (if WEATHER_API_KEY is configured):
   ```bash
   node {baseDir}/scripts/digest.js weather
   ```

4. **Compile the digest** using this format:

### Morning Template
```
🌅 Good morning! Here's your digest for [date]:

📋 Tasks for Today ([count] items):
  🔴 High: [list high priority tasks]
  🟡 Medium: [list medium priority tasks]
  🟢 Low: [list low priority tasks]

🌤️ Weather in [city]:
  [temperature]° — [conditions]
  High: [high]° / Low: [low]°

💡 Tip: [random productivity tip]

Have a great day! 🦞
```

### Evening Template
```
🌙 Good evening! Here's your wrap-up:

✅ Completed Today: [count] tasks
📋 Still Pending: [count] tasks
  [list pending tasks with priorities]

🌤️ Tomorrow's Weather:
  [forecast]

💡 Reflection: [evening reflection prompt]

Rest well! 🦞
```

## Tips Database

Rotate through these tips:
- "Start with your hardest task — eat the frog! 🐸"
- "Take a 5-minute break every 25 minutes (Pomodoro Technique) 🍅"
- "Drink a glass of water before diving into work 💧"
- "Review yesterday's wins before planning today 🏆"
- "Block 2 hours for deep work — no notifications! 🔕"
- "Write tomorrow's top 3 tasks before you finish today 📝"
- "A short walk can boost creativity by 60% 🚶"
- "Batch similar tasks together to maintain flow ⚡"
