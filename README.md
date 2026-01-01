# Notification system using BullMQ

This project is a part of learning BullMQ which uses for background works. This project is for handling delayed notification, when we set a delay to notification it only show that notification at a particular time which we gave


## Installing

  ### Requirements

  1. Bun js
  2. Redis
  3. Git

  ### Installation

  ```bash
  git clone https://github.com/Midhun-u/BullMQ-tutorial.git
  ```
  ```bash
  cd BullMQ-tutorial
  ```
  
  Create two tab in terminal

  First terminal
  ```bash
  bun install && bun start
  ```

  second terminal
  ```bash
  bun run worker
  ```