---
layout: default
title: Dungeons
permalink: /dungeons/
nav_order: 93
---
# Dungeons

{% capture fire_dungeon_description %}<a href="{{ '/morgan-gorgola/' | relative_url }}">Morgan Gorgola</a> is the dungeon’s boss. <a href="{{ '/fire-warrior/' | relative_url }}">Fire Warrior</a>, <a href="{{ '/fire-demon/' | relative_url }}">Fire Demon</a>, <a href="{{ '/runik/' | relative_url }}">Runik</a>, <a href="{{ '/phoenix/' | relative_url }}">Phoenix</a>, and <a href="{{ '/magma-giant/' | relative_url }}">Magma Giant</a> are found here.{% endcapture %}
{% capture stonefall_description %}A wooden pier sits on the north shore of this rocky peninsula in eastern Felucca. Its Earth Boss is <a href="{{ '/kharzug/' | relative_url }}">Kharzug, the Gilded Colossus</a>. <a href="{{ '/earth-warrior/' | relative_url }}">Earth Warriors</a> and four Stonefall creatures roam the accessible parts of the peninsula.{% endcapture %}

<div class="towns-gallery">
{% include dungeon-card.html id="fire-dungeon" title="Fire Dungeon" image="/assets/img/dungeons/fire-dungeon.webp" alt="World Map view of the active Fire Dungeon area" description=fire_dungeon_description creatures_page="/Monsters/" creatures_label="See Fire Dungeon creatures" loading="eager" %}
{% include dungeon-card.html id="stonefall" title="Stonefall" image="/assets/img/dungeons/stonefall-world-map.webp" alt="Overhead World Map view of the Stonefall peninsula" description=stonefall_description creatures_page="/Monsters/" creatures_label="See Stonefall creatures" %}
</div>
