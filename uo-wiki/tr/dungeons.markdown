---
layout: default
title: Zindanlar
permalink: /tr/dungeons/
nav_order: 93
lang: tr
original_url: /dungeons/
---
# Zindanlar

{% capture fire_dungeon_description %}Zindanın boss’u <a href="{{ '/tr/morgan-gorgola/' | relative_url }}">Morgan Gorgola</a>. <a href="{{ '/tr/fire-warrior/' | relative_url }}">Fire Warrior</a>, <a href="{{ '/tr/fire-demon/' | relative_url }}">Fire Demon</a>, <a href="{{ '/tr/runik/' | relative_url }}">Runik</a>, <a href="{{ '/tr/phoenix/' | relative_url }}">Phoenix</a> ve <a href="{{ '/tr/magma-giant/' | relative_url }}">Magma Giant</a> burada bulunur.{% endcapture %}
{% capture stonefall_description %}Felucca’nın doğusundaki bu kayalık yarımadanın kuzey kıyısında ahşap bir iskele var. Bölgenin Earth Boss’u <a href="{{ '/tr/kharzug/' | relative_url }}">Kharzug, the Gilded Colossus</a>. <a href="{{ '/tr/earth-warrior/' | relative_url }}">Earth Warrior</a> ve dört Stonefall yaratığı yarımadanın yürünebilir kesimlerinde bulunur.{% endcapture %}
{% capture twilightvale_description %}Felucca’da dağların çevrelediği bu vadinin kuzeyinde <a href="{{ '/tr/master-angel/' | relative_url }}">Master Angel</a> ve Angel Warrior’lar, güneyinde <a href="{{ '/tr/master-devil/' | relative_url }}">Master Devil</a> ve Devil Warrior’lar bulunur. Vadinin ortasında yıkık bir kale yükselir.{% endcapture %}

<div class="towns-gallery">
{% include dungeon-card.html id="fire-dungeon" title="Fire Dungeon" image="/assets/img/dungeons/fire-dungeon.webp" alt="Fire Dungeon’ın kullanılan bölümünün World Map görünümü" description=fire_dungeon_description creatures_page="/tr/Monsters/" creatures_label="Fire Dungeon yaratıklarını gör" loading="eager" %}
{% include dungeon-card.html id="stonefall" title="Stonefall" image="/assets/img/dungeons/stonefall-world-map.webp" alt="Stonefall yarımadasının yukarıdan World Map görünümü" description=stonefall_description creatures_page="/tr/Monsters/" creatures_label="Stonefall yaratıklarını gör" %}
{% include dungeon-card.html id="twilightvale" title="Twilightvale" image="/assets/img/dungeons/twilightvale-world-map.webp" alt="Twilightvale vadisinin yukarıdan World Map görünümü" description=twilightvale_description creatures_page="/tr/Monsters/" creatures_label="Twilightvale yaratıklarını gör" %}
</div>
