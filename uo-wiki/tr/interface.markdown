---
layout: default
title: Arayüz ve Kısayollar
permalink: /tr/interface/
nav_order: 3.2
lang: tr
original_url: /interface/
---

# Arayüz ve Kısayollar

Rila HUD; can, mana, Level ilerlemesi, spell ve potion kısayollarını oyun alanının yanında bir araya getirir.

<figure class="interface-figure">
  <a href="{{ '/assets/img/interface/hud-20261127.webp' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/assets/img/interface/hud-20261127.webp' | relative_url }}" width="930" height="233" alt="Can ve mana küreleri, spell tuşları, potion yuvaları ve gelişim alanıyla Rila HUD" loading="lazy"></a>
  <figcaption>Örnek karakter değerleri ve varsayılan kısayollarla HUD. Görseli tam boyutta açabilirsin.</figcaption>
</figure>

## Can, Mana ve Gelişim

Kırmızı ve mavi küreler can ile manayı gösterir. Gelişim alanında Level, XP ve armor değerleri; kullanılabilir stat ve skill puanı bildirimleri bulunur. Stat dağıtmak için bu alana tıkla. Hayattaki oyuncuların stamina değeri dolu kalır; HUD’da ayrı stamina küresi yoktur.

## Spell Kısayolları

- Dört ana yuvanın varsayılan tuşları **Q, W, E ve R**’dir. Klasik bir Magery spell’i veya desteklenen savaş yeteneğini seçmek için ikona sağ tıkla.
- İki destek yuvasının varsayılan tuşları **D ve F**’dir. Heal, Greater Heal, Cure ve Arch Cure seçeneklerini sunar; hedefli iyileştirme veya cure spelllerini kendine uygular.
- Tuş atamasını değiştirmek için tuş etiketine tıkla. İstemci diğer macrolarla çakışmayı işaretler; mevcut atamanın üzerine yazmaz.
- Sohbete veya başka bir giriş alanına yazarken kısayollar spell kullanmaz.

Level ruleset içinde 64 klasik Magery spell’i reagent gerektirmez ve tüketmez. Mana, hedef ve diğer cast koşulları geçerlidir.

## Potion Kısayolları

Dört potion yuvası varsayılan olarak **1–4** tuşlarını kullanır. Potion türünü sağ tıklayarak seç; kullanmak için tıkla veya atanmış tuşa bas. Backpack’inde gerçek potion bulunmalıdır. Seçimler karaktere özel kaydedilir.

Mevcut varsayılan kurallarda mana potion, **maksimum mananın %30’unu** yeniler ve **10 saniye cooldown** uygular. Mana doluyken potion tüketilmez.

## Hedef Sıfırlama

Son hedefini ve son saldırı hedefini temizlemek için Escape ikonuna tıkla. Hedef imleci açıksa Escape onu iptal eder; imleç kapalıysa kayıtlı hedefleri temizler.

## Üst Menü

<figure class="interface-figure">
  <a href="{{ '/assets/img/interface/topbar-20261127.webp' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/assets/img/interface/topbar-20261127.webp' | relative_url }}" width="755" height="44" alt="Map, Wiki, Journal, World Map, Connection, Rila Assist ve Market üst menüsü" loading="lazy"></a>
  <figcaption>Güncel üst menü. Market, en sağdaki altın renkli etikettir. Görseli tam boyutta açabilirsin.</figcaption>
</figure>

Menüde **Map**, **Wiki**, **Journal**, **World Map**, **Connection**, **Rila Assist** ve **Market** bulunur. Soldaki okla menüyü daraltabilir veya açabilirsin. Help ve Level artık üst menüde değil, karakter penceresindedir. **Market**, [önizleme kataloğunu]({{ '/tr/market/' | relative_url }}) açar.

## Diğer Arayüz Rehberleri

[Help Menüsü]({{ '/tr/help-menu/' | relative_url }}) · [Backpack Düzeni]({{ '/tr/backpack/' | relative_url }}) · [Karakter Pencereleri]({{ '/tr/player-profile/' | relative_url }})

## Haritalar ve İletişim

Oyun dünyası, world map ve minimap aynı [kalıcı keşif kaydını]({{ '/tr/exploration/' | relative_url }}) kullanır. Karakterinin üzerinde kısa ifadeler göstermek için [Emote Çarkı’nı]({{ '/tr/emotes/' | relative_url }}) kullan.

[Karakter pencereleri]({{ '/tr/player-profile/' | relative_url }}) · [Level Sistemi]({{ '/tr/level-system/' | relative_url }})
