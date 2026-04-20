# Learnsly

## Project Overview

An iOS app built with **Expo** and **React Native** in **TypeScript**. Learnsly is a Duolingo-style app that gamifies learning History — replacing language lessons with historical topics, events, and figures.

## Core Features

- **Streaks** — daily engagement tracking to encourage habit formation
- **Scores** — points earned per lesson/challenge
- **Challenges** — quiz-style interactions (multiple choice, fill-in-the-blank, timelines, etc.)

## Tech Stack

- **Framework**: Expo (managed workflow)
- **Language**: TypeScript
- **Platform target**: iOS
- **Preview**: Expo Go on iPhone (physical device)

## Developer Notes

- The developer is new to React Native — prefer clear, idiomatic patterns with minimal magic
- Favor Expo SDK libraries over bare React Native modules for compatibility with Expo Go
- Avoid bare workflow features or native modules that require `expo prebuild` / ejecting
- Keep components simple and well-named; avoid premature abstraction
