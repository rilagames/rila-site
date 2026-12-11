---
layout: default
title: Dungeons
permalink: /dungeons/
nav_order: 93
---
# Dungeons

{% capture fire_dungeon_description %}<a href="{{ '/morgan-gorgola/' | relative_url }}">Morgan Gorgola</a> is the dungeon’s boss. <a href="{{ '/fire-warrior/' | relative_url }}">Fire Warrior</a>, <a href="{{ '/fire-demon/' | relative_url }}">Fire Demon</a>, <a href="{{ '/runik/' | relative_url }}">Runik</a>, <a href="{{ '/phoenix/' | relative_url }}">Phoenix</a>, and <a href="{{ '/magma-giant/' | relative_url }}">Magma Giant</a> are found here.{% endcapture %}
{% capture stonefall_description %}A wooden pier sits on the north shore of this rocky peninsula in eastern Felucca. Its Earth Boss is <a href="{{ '/kharzug/' | relative_url }}">Kharzug, the Gilded Colossus</a>. <a href="{{ '/earth-warrior/' | relative_url }}">Earth Warriors</a> and four Stonefall creatures roam the accessible parts of the peninsula.{% endcapture %}
{% capture twilightvale_description %}Mountains enclose this valley in Felucca. <a href="{{ '/master-angel/' | relative_url }}">Master Angel</a> and the Angel Warriors hold the north, while <a href="{{ '/master-devil/' | relative_url }}">Master Devil</a> and the Devil Warriors hold the south. A ruined castle stands in the middle.{% endcapture %}
{% capture terathan_keep_description %}Acid-soaked ground covers the pit around Terathan Keep in Felucca, and mountains close it in on every side. <a href="{{ '/medusa/' | relative_url }}">Medusa</a> waits in the keep’s courtyard. <a href="{{ '/acid-warrior/' | relative_url }}">Acid Warrior</a>s roam the keep’s rooms and the pit.{% endcapture %}

<div class="towns-gallery">
{% include dungeon-card.html id="fire-dungeon" title="Fire Dungeon" image="/assets/img/dungeons/fire-dungeon.webp" alt="World Map view of the active Fire Dungeon area" description=fire_dungeon_description creatures_page="/Monsters/" creatures_label="See Fire Dungeon creatures" loading="eager" %}
{% include dungeon-card.html id="stonefall" title="Stonefall" image="/assets/img/dungeons/stonefall-world-map.webp" alt="Overhead World Map view of the Stonefall peninsula" description=stonefall_description creatures_page="/Monsters/" creatures_label="See Stonefall creatures" %}
{% include dungeon-card.html id="twilightvale" title="Twilightvale" image="/assets/img/dungeons/twilightvale-world-map.webp" alt="Overhead World Map view of Twilightvale" description=twilightvale_description creatures_page="/Monsters/" creatures_label="See Twilightvale creatures" %}
{% include dungeon-card.html id="terathan-keep" title="Terathan Keep" image="/assets/img/dungeons/terathan-keep-world-map.webp" alt="Overhead World Map view of the Terathan Keep pit" description=terathan_keep_description creatures_page="/Monsters/" creatures_label="See Terathan Keep creatures" %}
</div>
