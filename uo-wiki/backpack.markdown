---
layout: default
title: Backpack and Layout
permalink: /backpack/
nav_order: 3.4
---
# Backpack and Layout

Open your backpack from the backpack icon in your [character panel]({{ '/player-profile/' | relative_url }}). The Rila backpack has a small arrow near its upper-right edge. Click it to show the layout menu beside the bag; click it again to hide the menu.

<figure class="interface-figure">
  <a href="{{ '/assets/img/interface/backpack-20261127.webp' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/assets/img/interface/backpack-20261127.webp' | relative_url }}" width="406" height="221" alt="Rila backpack with its layout menu expanded and Save Layout and Restore Layout buttons" loading="lazy"></a>
  <figcaption>An empty example backpack with the layout menu open. Open the image for a full-size view.</figcaption>
</figure>

## Save Layout

Arrange your items, then choose **Save Layout** to remember their positions. Saving again replaces the previous layout for your character. The layout covers movable items directly inside your backpack, rather than the contents of bags nested inside it.

## Restore Layout

Choose **Restore Layout** to return matching items still directly inside your backpack to their saved positions. Items added after the save keep their positions. Missing or removed items are not recreated, and items inside another container are not moved into your backpack.

Finish dragging items and close active trades before saving or restoring. The server requires a living character with a valid backpack and briefly limits repeated organizer requests. Saving is refused if the backpack has more than 512 direct items.

You can also use `.RilaPackSave` and `.RilaPackRestore`.

[Character Panels]({{ '/player-profile/' | relative_url }}) · [Interface and Shortcuts]({{ '/interface/' | relative_url }})
