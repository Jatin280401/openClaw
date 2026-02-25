#!/usr/bin/env node

/**
 * Task Manager Script
 * 
 * A lightweight, file-based task manager for OpenClaw.
 * Tasks are stored as JSON in a local data file.
 * 
 * Usage:
 *   node tasks.js list [--format json]       — List all tasks
 *   node tasks.js add "description" [--priority high|medium|low]
 *   node tasks.js done <id>                  — Mark task as complete
 *   node tasks.js priority <id> <level>      — Set task priority
 *   node tasks.js remove <id>                — Remove a task
 *   node tasks.js clear                      — Remove completed tasks
 *   node tasks.js stats                      — Show task statistics
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, '..', 'data');
const TASKS_FILE = join(DATA_DIR, 'tasks.json');

// ─── Priority Config ─────────────────────────────────────────────────────────

const PRIORITY_EMOJI = {
  high: '🔴',
  medium: '🟡',
  low: '🟢',
};

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };

// ─── Data Layer ──────────────────────────────────────────────────────────────

function loadTasks() {
  if (!existsSync(TASKS_FILE)) {
    return { tasks: [], nextId: 1 };
  }
  try {
    const raw = readFileSync(TASKS_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return { tasks: [], nextId: 1 };
  }
}

function saveTasks(data) {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
  writeFileSync(TASKS_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// ─── Commands ────────────────────────────────────────────────────────────────

function listTasks(format = 'text') {
  const data = loadTasks();
  const tasks = data.tasks;

  if (format === 'json') {
    console.log(JSON.stringify(tasks, null, 2));
    return;
  }

  if (tasks.length === 0) {
    console.log('📋 No tasks yet! Add one with: node tasks.js add "Your task"');
    return;
  }

  const active = tasks.filter(t => !t.completed);
  const completed = tasks.filter(t => t.completed);

  console.log(`📋 Your Tasks (${tasks.length} total, ${completed.length} completed):\n`);

  // Group by priority
  for (const priority of ['high', 'medium', 'low']) {
    const group = active.filter(t => t.priority === priority);
    if (group.length > 0) {
      const label = priority.charAt(0).toUpperCase() + priority.slice(1);
      console.log(`${PRIORITY_EMOJI[priority]} ${label} Priority:`);
      for (const task of group) {
        console.log(`  #${task.id} ○ ${task.description}`);
      }
      console.log();
    }
  }

  if (completed.length > 0) {
    console.log(`✅ Completed (${completed.length}):`);
    for (const task of completed.slice(-5)) {
      console.log(`  #${task.id} ✓ ${task.description}`);
    }
    if (completed.length > 5) {
      console.log(`  ... and ${completed.length - 5} more`);
    }
    console.log();
  }
}

function addTask(description, priority = 'medium') {
  if (!description) {
    console.error('❌ Please provide a task description');
    process.exit(1);
  }

  const validPriorities = ['high', 'medium', 'low'];
  if (!validPriorities.includes(priority)) {
    console.error(`❌ Invalid priority "${priority}". Use: high, medium, or low`);
    process.exit(1);
  }

  const data = loadTasks();
  const task = {
    id: data.nextId,
    description,
    priority,
    completed: false,
    createdAt: new Date().toISOString(),
    completedAt: null,
  };

  data.tasks.push(task);
  data.nextId += 1;
  saveTasks(data);

  console.log(`✅ Added: "${description}" (Priority: ${priority}, ID: #${task.id})`);
}

function completeTask(id) {
  const data = loadTasks();
  const task = data.tasks.find(t => t.id === Number(id));

  if (!task) {
    console.error(`❌ Task #${id} not found`);
    process.exit(1);
  }

  if (task.completed) {
    console.log(`ℹ️  Task #${id} is already completed`);
    return;
  }

  task.completed = true;
  task.completedAt = new Date().toISOString();
  saveTasks(data);

  const completedToday = data.tasks.filter(t => {
    if (!t.completedAt) return false;
    const d = new Date(t.completedAt);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  }).length;

  const total = data.tasks.filter(t => !t.completed).length;

  console.log(`🎉 Completed: "${task.description}" — Nice work!`);
  console.log(`   [${completedToday} tasks completed today, ${total} remaining]`);
}

function setPriority(id, priority) {
  const validPriorities = ['high', 'medium', 'low'];
  if (!validPriorities.includes(priority)) {
    console.error(`❌ Invalid priority "${priority}". Use: high, medium, or low`);
    process.exit(1);
  }

  const data = loadTasks();
  const task = data.tasks.find(t => t.id === Number(id));

  if (!task) {
    console.error(`❌ Task #${id} not found`);
    process.exit(1);
  }

  const oldPriority = task.priority;
  task.priority = priority;
  saveTasks(data);

  console.log(`🔄 Task #${id}: "${task.description}" priority changed ${oldPriority} → ${priority}`);
}

function removeTask(id) {
  const data = loadTasks();
  const index = data.tasks.findIndex(t => t.id === Number(id));

  if (index === -1) {
    console.error(`❌ Task #${id} not found`);
    process.exit(1);
  }

  const [removed] = data.tasks.splice(index, 1);
  saveTasks(data);

  console.log(`🗑️  Removed: "${removed.description}"`);
}

function clearCompleted() {
  const data = loadTasks();
  const before = data.tasks.length;
  data.tasks = data.tasks.filter(t => !t.completed);
  const removed = before - data.tasks.length;
  saveTasks(data);

  if (removed === 0) {
    console.log('ℹ️  No completed tasks to clear');
  } else {
    console.log(`🧹 Cleared ${removed} completed task${removed !== 1 ? 's' : ''}`);
  }
}

function showStats() {
  const data = loadTasks();
  const tasks = data.tasks;

  if (tasks.length === 0) {
    console.log('📊 No tasks to show stats for');
    return;
  }

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const active = total - completed;
  const high = tasks.filter(t => !t.completed && t.priority === 'high').length;
  const medium = tasks.filter(t => !t.completed && t.priority === 'medium').length;
  const low = tasks.filter(t => !t.completed && t.priority === 'low').length;

  const completedToday = tasks.filter(t => {
    if (!t.completedAt) return false;
    const d = new Date(t.completedAt);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  }).length;

  console.log('📊 Task Statistics:\n');
  console.log(`   Total Tasks:       ${total}`);
  console.log(`   Active:            ${active}`);
  console.log(`   Completed:         ${completed}`);
  console.log(`   Completed Today:   ${completedToday}`);
  console.log(`   Completion Rate:   ${total > 0 ? Math.round((completed / total) * 100) : 0}%`);
  console.log();
  console.log(`   🔴 High Priority:   ${high}`);
  console.log(`   🟡 Medium Priority: ${medium}`);
  console.log(`   🟢 Low Priority:    ${low}`);
}

// ─── CLI Router ──────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const command = args[0] || 'list';

switch (command) {
  case 'list': {
    const formatFlag = args.indexOf('--format');
    const format = formatFlag !== -1 ? args[formatFlag + 1] : 'text';
    listTasks(format);
    break;
  }

  case 'add': {
    const description = args[1];
    const priorityFlag = args.indexOf('--priority');
    const priority = priorityFlag !== -1 ? args[priorityFlag + 1] : 'medium';
    addTask(description, priority);
    break;
  }

  case 'done':
    completeTask(args[1]);
    break;

  case 'priority':
    setPriority(args[1], args[2]);
    break;

  case 'remove':
    removeTask(args[1]);
    break;

  case 'clear':
    clearCompleted();
    break;

  case 'stats':
    showStats();
    break;

  default:
    console.log(`
📋 Task Manager — OpenClaw Skill

Usage:
  node tasks.js list [--format json]                List all tasks
  node tasks.js add "description" [--priority p]    Add a task (p: high|medium|low)
  node tasks.js done <id>                           Mark task as complete
  node tasks.js priority <id> <level>               Set task priority
  node tasks.js remove <id>                         Remove a task
  node tasks.js clear                               Clear completed tasks
  node tasks.js stats                               Show statistics
    `);
    break;
}
