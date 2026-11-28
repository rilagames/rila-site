---
layout: default
title: Backpack Düzeni
permalink: /tr/backpack/
nav_order: 3.4
lang: tr
original_url: /backpack/
---

# Backpack Düzeni

Backpack’i [karakter pencerendeki]({{ '/tr/player-profile/' | relative_url }}) çanta ikonundan aç. Rila backpack’inin sağ üst kenarında küçük bir ok bulunur. Yanındaki düzen menüsünü açmak için oka tıkla; tekrar tıklayarak kapat.

<figure class="interface-figure">
  <a href="{{ '/assets/img/interface/backpack-20261127.webp' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/assets/img/interface/backpack-20261127.webp' | relative_url }}" width="406" height="221" alt="Save Layout ve Restore Layout düğmeleriyle düzen menüsü açık Rila backpack" loading="lazy"></a>
  <figcaption>Düzen menüsü açık, boş bir örnek backpack. Görseli tam boyutta açabilirsin.</figcaption>
</figure>

## Save Layout

Eşyalarını yerleştirip konumlarını saklamak için **Save Layout** seç. Yeniden kaydetmek karakterinin önceki düzenini değiştirir. Yalnız backpack’in doğrudan içindeki taşınabilir eşyalar kaydedilir; iç içe çantaların içerikleri kapsanmaz.

## Restore Layout

Backpack’inin doğrudan içinde kalan eşleşen eşyaları kayıtlı konumlarına taşımak için **Restore Layout** seç. Sonradan eklenen eşyalar yerinde kalır. Eksik veya çıkarılmış eşya yeniden oluşturulmaz; başka bir kapta bulunan eşya backpack’ine taşınmaz.

Kaydetmeden veya düzeni geri yüklemeden önce eşya sürüklemeyi bitir ve açık trade işlemlerini kapat. Karakterin hayatta ve backpack’in geçerli olmalıdır. Sunucu art arda istekleri kısa süreyle sınırlar. Backpack’in doğrudan içinde 512’den fazla eşya varsa kayıt yapılmaz.

Aynı işlemler için `.RilaPackSave` ve `.RilaPackRestore` komutlarını da kullanabilirsin.

[Karakter Pencereleri]({{ '/tr/player-profile/' | relative_url }}) · [Arayüz ve Kısayollar]({{ '/tr/interface/' | relative_url }})
