#!/usr/bin/env node

/**
 * Daily Digest Helper Script
 * 
 * Provides weather data and digest generation utilities
 * for the OpenClaw Daily Digest skill.
 * 
 * Usage:
 *   node digest.js weather          — Fetch current weather
 *   node digest.js tip              — Get a random productivity tip
 *   node digest.js generate         — Generate a full digest (JSON)
 */

import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// ─── Tips Database ───────────────────────────────────────────────────────────

const TIPS = [
  { emoji: '🐸', text: "Start with your hardest task — eat the frog!" },
  { emoji: '🍅', text: "Take a 5-minute break every 25 minutes (Pomodoro Technique)" },
  { emoji: '💧', text: "Drink a glass of water before diving into work" },
  { emoji: '🏆', text: "Review yesterday's wins before planning today" },
  { emoji: '🔕', text: "Block 2 hours for deep work — no notifications!" },
  { emoji: '📝', text: "Write tomorrow's top 3 tasks before you finish today" },
  { emoji: '🚶', text: "A short walk can boost creativity by 60%" },
  { emoji: '⚡', text: "Batch similar tasks together to maintain flow" },
  { emoji: '🎯', text: "Focus on progress, not perfection" },
  { emoji: '🌿', text: "Step outside for 5 minutes of fresh air — your brain will thank you" },
  { emoji: '📚', text: "Read for 15 minutes to spark new ideas" },
  { emoji: '🧘', text: "Start with 2 minutes of deep breathing to center yourself" },
];

// ─── Weather ─────────────────────────────────────────────────────────────────

async function fetchWeather() {
  const apiKey = process.env.WEATHER_API_KEY;
  const city = process.env.WEATHER_CITY || 'Mumbai';

  if (!apiKey || apiKey === 'YOUR_OPENWEATHERMAP_API_KEY_HERE') {
    return {
      available: false,
      message: `⚠️ Weather data unavailable. Set WEATHER_API_KEY in openclaw.json to enable.`,
      city,
    };
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API returned ${response.status}`);
    }

    const data = await response.json();

    return {
      available: true,
      city: data.name,
      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      high: Math.round(data.main.temp_max),
      low: Math.round(data.main.temp_min),
      humidity: data.main.humidity,
      conditions: data.weather[0]?.description || 'unknown',
      icon: getWeatherEmoji(data.weather[0]?.main),
    };
  } catch (err) {
    return {
      available: false,
      message: `⚠️ Weather fetch failed: ${err.message}`,
      city,
    };
  }
}

function getWeatherEmoji(condition) {
  const map = {
    Clear: '☀️',
    Clouds: '☁️',
    Rain: '🌧️',
    Drizzle: '🌦️',
    Thunderstorm: '⛈️',
    Snow: '❄️',
    Mist: '🌫️',
    Haze: '🌫️',
    Fog: '🌫️',
  };
  return map[condition] || '🌤️';
}

// ─── Tip of the Day ──────────────────────────────────────────────────────────

function getRandomTip() {
  // Use day-of-year as seed for consistent daily tip
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - start) / (1000 * 60 * 60 * 24));
  const tip = TIPS[dayOfYear % TIPS.length];
  return `${tip.emoji} ${tip.text}`;
}

// ─── Time of Day ─────────────────────────────────────────────────────────────

function getTimeOfDay() {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  return 'evening';
}

function getGreeting() {
  const time = getTimeOfDay();
  const greetings = {
    morning: '🌅 Good morning',
    afternoon: '☀️ Good afternoon',
    evening: '🌙 Good evening',
  };
  return greetings[time];
}

// ─── Generate Digest ─────────────────────────────────────────────────────────

async function generateDigest() {
  const weather = await fetchWeather();
  const tip = getRandomTip();
  const timeOfDay = getTimeOfDay();
  const greeting = getGreeting();
  const date = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const digest = {
    greeting,
    date,
    timeOfDay,
    weather,
    tip,
    generatedAt: new Date().toISOString(),
  };

  return digest;
}

// ─── CLI Interface ───────────────────────────────────────────────────────────

const command = process.argv[2] || 'generate';

switch (command) {
  case 'weather': {
    const weather = await fetchWeather();
    if (weather.available) {
      console.log(`${weather.icon} Weather in ${weather.city}:`);
      console.log(`   ${weather.temp}°C — ${weather.conditions}`);
      console.log(`   Feels like: ${weather.feelsLike}°C`);
      console.log(`   High: ${weather.high}°C / Low: ${weather.low}°C`);
      console.log(`   Humidity: ${weather.humidity}%`);
    } else {
      console.log(weather.message);
    }
    break;
  }

  case 'tip':
    console.log(`💡 Tip of the Day: ${getRandomTip()}`);
    break;

  case 'generate': {
    const digest = await generateDigest();
    console.log(JSON.stringify(digest, null, 2));
    break;
  }

  case 'greeting':
    console.log(getGreeting());
    break;

  default:
    console.log('Usage: node digest.js [weather|tip|generate|greeting]');
    process.exit(1);
}
