---
name: openclaw-cron-setup
description: Configure OpenClaw scheduled tasks and reminders. Use when setting up cron jobs, scheduled messages, periodic tasks, or troubleshooting cron not firing.
---

# OpenClaw Cron Setup

Configure scheduled tasks, reminders, and periodic jobs in OpenClaw.

## Cron Basics

OpenClaw cron supports three schedule types:
- **at**: One-time execution at specific time
- **every**: Recurring interval
- **cron**: Standard cron expression

## Quick Examples

### One-time Reminder

```javascript
// Remind in 30 minutes
cron.add({
    name: "reminder",
    schedule: { kind: "at", at: "2026-02-11T15:00:00+08:00" },
    payload: { kind: "systemEvent", text: "⏰ 提醒：该开会了！" },
    sessionTarget: "main"
})
```

### Daily Task

```javascript
// Every day at 7 AM Beijing time
cron.add({
    name: "daily-report",
    schedule: { kind: "cron", expr: "0 7 * * *", tz: "Asia/Shanghai" },
    payload: { 
        kind: "agentTurn", 
        message: "Generate and send daily work report to QQ" 
    },
    sessionTarget: "isolated"
})
```

### Interval Task

```javascript
// Every 6 hours
cron.add({
    name: "check-updates",
    schedule: { kind: "every", everyMs: 21600000 },
    payload: { kind: "agentTurn", message: "Check for system updates" },
    sessionTarget: "isolated"
})
```

## Payload Types

### systemEvent (Main Session)

Injects text into main session as system message:

```javascript
{
    payload: { kind: "systemEvent", text: "Your reminder text" },
    sessionTarget: "main"  // REQUIRED for systemEvent
}
```

### agentTurn (Isolated Session)

Runs agent with task in isolated session:

```javascript
{
    payload: { 
        kind: "agentTurn", 
        message: "Do something...",
        model: "claude-sonnet",  // optional
        timeoutSeconds: 300      // optional
    },
    sessionTarget: "isolated"  // REQUIRED for agentTurn
}
```

## ⚠️ Critical: Heartbeat Requirement

**Cron jobs won't fire without heartbeat configured!**

By default, cron uses `wakeMode: "next-heartbeat"`, which waits for the next heartbeat poll to trigger jobs.

### Fix: Enable Heartbeat

Add to `openclaw.json`:

```json
{
    "agents": {
        "defaults": {
            "heartbeat": {
                "every": "30m"
            }
        }
    }
}
```

Then restart OpenClaw:

```bash
openclaw gateway restart
```

### Alternative: Force Immediate Wake

For time-sensitive jobs, use `wakeMode: "now"`:

```javascript
cron.add({
    name: "urgent-task",
    schedule: { kind: "at", at: "..." },
    payload: { ... },
    sessionTarget: "isolated",
    wakeMode: "now"  // Fires immediately at scheduled time
})
```

## Management Commands

```javascript
// List all jobs
cron.list()

// List including disabled
cron.list({ includeDisabled: true })

// Run job immediately
cron.run({ jobId: "xxx" })

// Disable job
cron.update({ jobId: "xxx", patch: { enabled: false } })

// Delete job
cron.remove({ jobId: "xxx" })

// View run history
cron.runs({ jobId: "xxx" })
```

## Cron Expression Reference

```
┌───────────── minute (0-59)
│ ┌───────────── hour (0-23)
│ │ ┌───────────── day of month (1-31)
│ │ │ ┌───────────── month (1-12)
│ │ │ │ ┌───────────── day of week (0-6, Sun=0)
│ │ │ │ │
* * * * *
```

| Expression | Description |
|------------|-------------|
| `0 7 * * *` | Daily 7 AM |
| `0 9 * * 1-5` | Weekdays 9 AM |
| `*/30 * * * *` | Every 30 minutes |
| `0 0 1 * *` | First of month |
| `0 8,12,18 * * *` | 8 AM, 12 PM, 6 PM |

## Troubleshooting

| Issue | Cause | Solution |
|-------|-------|----------|
| Job not firing | No heartbeat | Add heartbeat config |
| Wrong timezone | UTC default | Add `tz: "Asia/Shanghai"` |
| Job fires twice | Duplicate jobs | Check `cron.list()` |
| isolated job silent | No delivery | Add delivery config or check logs |
