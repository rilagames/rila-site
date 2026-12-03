---
layout: default
title: Potion Sistemi
permalink: /tr/potion-system/
nav_order: 3.6
lang: tr
original_url: /potion-system/
---
# Potion Sistemi

Her karakter **20 Heal, 20 Cure ve 20 Mana hakkıyla** başlar. Haklar karaktere kaydedilir ve oyundan çıkınca ya da sunucu yeniden başlayınca korunur. İki elin doluyken ve çantanda potion olmadan kullanabilirsin.

## Potion kullanımı

| Tuş | Potion | Etki |
| --- | --- | --- |
| 1 | Heal | Maksimum canın %20’sini anında doldurur ve can yenilenmesini 3 saniye boyunca ikiye katlar. |
| 2 | Cure | Zehri gidermeyi dener. Güçlü zehirlerde başarısız olabilir. |
| 3 | Mana | En fazla mana sınırına kadar, maksimum mananın %30'unu yeniler. |

HUD'daki ikona tıkla veya ilgili tuşa bas. HUD her potion için kalan hakkı 20 üzerinden gösterir. 10'un altına inince sayaç kırmızı olur. Kullanım kabul edilirse bir hak düşer. Canın ya da manan doluysa, Cure için zehirli değilsen, bekleme süresi bitmediyse veya hakkın yoksa kullanım reddedilebilir. Reddedilen deneme hak harcamaz. Heal ve Mana'nın bekleme süresi 10 saniyedir.

<figure class="interface-figure">
  <img src="{{ '/assets/img/potion-system/hud.png' | relative_url }}" width="224" alt="HUD üzerinde 1, 2 ve 3 kısayollarıyla Heal, Cure ve mavi Mana ikonları" loading="lazy">
  <figcaption>Oyun içi HUD'daki üç potion kısayolu ve kalan hakları.</figcaption>
</figure>

## Trade Zone'da dolum

**Potion Refill** teknesine çift tıkla. Pencere kalan haklarını ve üçünü de 20'ye tamamlamanın ücretini gösterir. Bu pencerede 20/20 yeşil, eksik değerler kırmızıdır. Sağ üstteki **?** bu sayfayı açar.

<figure class="interface-figure">
  <img src="{{ '/assets/img/potion-system/vat.png' | relative_url }}" width="204" alt="Mor sıvı, kabarcıklar ve altın kuşaklarla Potion Refill teknesi" loading="lazy">
  <figcaption>Trade Zone'da büyük Potion Refill teknesini bul.</figcaption>
</figure>

<figure class="interface-figure">
  <img src="{{ '/assets/img/potion-system/refill.png' | relative_url }}" width="534" alt="Dört Heal hakkı eksik olan ve dolum bedeli 2.000 altın gösteren pencere" loading="lazy">
  <figcaption>Oyun içi dolum örneği. Dört eksik Heal hakkı 2.000 altın. Görsel, renkli sayaçlar ve yardım düğmesi eklenmeden önce çekildi.</figcaption>
</figure>

**Doldur** düğmesine basınca ücret çantandaki altından alınır. Eksik hak başına **500 altın** ödersin. Üçü de boşsa 60 hak için **30.000 altın**, yalnızca bir hak eksikse **500 altın** gerekir. Hakların doluysa veya altının yetmiyorsa para harcanmaz.
