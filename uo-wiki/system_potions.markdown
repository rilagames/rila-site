---
layout: default
title: Potion System
permalink: /potion-system/
nav_order: 3.6
---
# Potion System

Each character starts with **20 Heal, 20 Cure and 20 Mana charges**. Charges belong to the character and are saved across logouts and server restarts. You can use them with both hands occupied and without a potion in your backpack.

## Use a potion

| Key | Potion | Effect |
| --- | --- | --- |
| 1 | Heal | Instantly restores 20% of maximum health and doubles health regeneration for 3 seconds. |
| 2 | Cure | Attempts to cure poison. Stronger poisons can resist it. |
| 3 | Mana | Restores 30% of maximum mana, up to your mana cap. |

Click a potion on the HUD or press its key. The HUD shows each remaining count out of 20 and turns red below 10. An accepted drink spends one charge. Full health, full mana, no poison where applicable, an active cooldown or no remaining charges can prevent use. A refused attempt spends nothing. Heal and Mana have a 10-second cooldown.

<figure class="interface-figure">
  <img src="{{ '/assets/img/potion-system/hud.png' | relative_url }}" width="224" alt="Heal, Cure and blue Mana potion icons with keys 1, 2 and 3 on the HUD" loading="lazy">
  <figcaption>In-game HUD showing the three potion shortcuts and their charges.</figcaption>
</figure>

## Refill in the Trade Zone

Double-click the **Potion Refill** vat. Its window shows your remaining charges and the price to bring all three back to 20. A full count is green and a count below 20 is red in this window. Use **?** in the upper right to open this page.

<figure class="interface-figure">
  <img src="{{ '/assets/img/potion-system/vat.png' | relative_url }}" width="204" alt="Potion Refill vat with purple liquid, bubbles and gold bands" loading="lazy">
  <figcaption>Look for the large Potion Refill vat in the Trade Zone.</figcaption>
</figure>

<figure class="interface-figure">
  <img src="{{ '/assets/img/potion-system/refill.png' | relative_url }}" width="534" alt="Potion refill window showing four missing Heal charges and a price of 2,000 gold" loading="lazy">
  <figcaption>An in-game refill example. Four missing Heal charges cost 2,000 gold. This capture predates the colored counters and help button.</figcaption>
</figure>

Select **Refill** to pay from your backpack. Each missing charge costs **500 gold**. An empty character needs 60 charges, which costs **30,000 gold**. If only one charge is missing, the cost is **500 gold**. When all three are full or you do not have enough gold, no payment is taken.
