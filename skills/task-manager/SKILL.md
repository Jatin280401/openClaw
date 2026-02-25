---
name: task-manager
description: Lightweight personal task manager with priorities, statuses, and persistence. Add, complete, and organize tasks via chat.
homepage: https://openclaw.ai
user-invocable: true
metadata: { "openclaw": { "emoji": "✅", "os": ["darwin", "linux", "win32"] } }
---

# Task Manager Skill

A lightweight, file-based task manager that lets the user create, track, prioritize, and complete tasks through natural conversation or slash commands.

## Usage

The user can manage tasks by saying things like:
- "Add a task: Buy groceries"
- "What's on my to-do list?"
- "Mark task 3 as done"
- "Set task 2 to high priority"
- `/tasks`
- `/tasks add <description>`
- `/tasks done <id>`
- `/tasks priority <id> <high|medium|low>`

## Instructions

### Adding Tasks

When the user wants to add a task:

```bash
node {baseDir}/scripts/tasks.js add "<task description>" --priority <high|medium|low>
```

Default priority is `medium` unless the user specifies otherwise.

After adding, confirm with:
```
✅ Added: "<task>" (Priority: <priority>, ID: #<id>)
```

### Listing Tasks

When the user asks to see their tasks:

```bash
node {baseDir}/scripts/tasks.js list
```

For JSON output (used by other skills):
```bash
node {baseDir}/scripts/tasks.js list --format json
```

### Completing Tasks

When the user marks a task as done:

```bash
node {baseDir}/scripts/tasks.js done <id>
```

Celebrate completions:
```
🎉 Completed: "<task>" — Nice work!
[X/Y tasks completed today]
```

### Setting Priority

```bash
node {baseDir}/scripts/tasks.js priority <id> <high|medium|low>
```

### Removing Tasks

```bash
node {baseDir}/scripts/tasks.js remove <id>
```

### Clearing Completed Tasks

```bash
node {baseDir}/scripts/tasks.js clear
```

## Display Format

When listing tasks, present them grouped by priority:

```
📋 Your Tasks (X total, Y completed):

🔴 High Priority:
  #1 ○ Call dentist
  #4 ○ Submit report

🟡 Medium Priority:
  #2 ○ Buy groceries
  #5 ✓ Reply to emails (done)

🟢 Low Priority:
  #3 ○ Organize desk
```

## Data Storage

Tasks are stored in `{baseDir}/data/tasks.json`. The script handles file creation automatically.
