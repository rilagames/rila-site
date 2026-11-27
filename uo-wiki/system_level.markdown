---
layout: default
title: Level System
permalink: /level-system/
nav_order: 1
---
# Level System

Start at **level 1** and progress to **level 60** by earning experience from eligible creature kills. The HUD shows your level, progress toward the next level and unspent stat points. Click the progression display to open the level window.

<figure class="interface-figure">
  <a href="{{ '/assets/img/interface/level-20261127.webp' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/assets/img/interface/level-20261127.webp' | relative_url }}" width="1040" height="700" alt="Character Progression with ranks, experience and STR DEX INT allocation" loading="lazy"></a>
  <figcaption>Illustrative level 34 character. XP, points and stats are examples. Open the image for a full-size view.</figcaption>
</figure>

## Using the level window

Open it with **Level** in your [character panel]({{ '/player-profile/' | relative_url }}), the HUD progression display or `.RilaLevel`. The left column lists the six rank milestones; the right side shows your current XP, available stat points, saved skill points and three stat cards.

- Click **+** to allocate one available point. Hold **+** or **-** to repeat the adjustment.
- **-** removes a point from the choices you are currently making. It does not reclaim points already applied.
- **Apply** submits your pending choices. **Reset choices** clears them before applying.
- A button becomes inactive when you reach a limit, run out of points or have nothing pending to remove.

Changes remain pending until you choose **Apply**. Close with Escape or a right-click to leave the window without applying pending choices.

## Experience

The XP needed to reach the next level is **4 × next level² + 10**. This is the cost of that individual step, not a cumulative total.

| Next level | XP for that step |
|---|---:|
| 2 | 26 |
| 10 | 410 |
| 20 | 1,610 |
| 30 | 3,610 |
| 40 | 6,410 |
| 50 | 10,010 |
| 60 | 14,410 |

Creature XP is a shared kill budget. Damage contribution and eligible party members determine how that budget is divided; a party does not multiply it. See [Party System]({{ '/party-system/' | relative_url }}).

## Level rewards

- Each level gained awards **5 stat points**.
- Levels divisible by three award **5 additional stat points**.
- Reaching level 60 awards a further **5 stat points**.
- Each level gained also adds **1 skill point** to your saved balance. The skill tree currently previews abilities; it does not spend these points or impose unlock paths.

Spend stat points in the progression window. Base limits are **400 STR, 200 DEX and 100 INT**. Equipment bonuses are separate.

## Titles

| Level | Title |
|---|---|
| 1–9 | Novice |
| 10–19 | Journeyman |
| 20–29 | Expert |
| 30–39 | Adept |
| 40–49 | Master |
| 50–60 | Grandmaster |

Use `.RilaLevel` to open the level window, or follow [Getting Started]({{ '/new-player-helper/' | relative_url }}) for the main controls.

