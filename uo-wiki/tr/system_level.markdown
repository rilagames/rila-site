---
layout: default
title: Level Sistemi
permalink: /tr/level-system/
nav_order: 1
lang: tr
original_url: /level-system/
---

# Level Sistemi

**Level 1** ile başla; uygun yaratıkları öldürerek XP kazan ve **Level 60** hedefine ilerle. HUD; Level, sonraki Level’a ilerleme ve harcanmamış stat puanlarını gösterir. Level penceresini açmak için gelişim alanına tıkla.

<figure class="interface-figure">
  <a href="{{ '/assets/img/interface/level-20261127.webp' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/assets/img/interface/level-20261127.webp' | relative_url }}" width="1040" height="700" alt="Unvanlar, XP ve STR/DEX/INT dağılımıyla karakter gelişimi" loading="lazy"></a>
  <figcaption>Örnek Level 34 karakter. XP, puan ve stat değerleri örnektir. Görseli tam boyutta açabilirsin.</figcaption>
</figure>

## Level Penceresini Kullanma

Pencereyi [karakter profilindeki]({{ '/tr/player-profile/' | relative_url }}) **Level** düğmesinden, HUD gelişim alanından veya `.RilaLevel` ile aç. Solda altı unvan basamağı; sağda XP, kullanılabilir stat puanı, birikmiş skill puanı ve üç stat kartı görünür.

- Bir puan dağıtmak için **+** düğmesine tıkla. Tekrarlamak için **+** veya **-** düğmesini basılı tut.
- **-**, şu anda yaptığın seçimlerden bir puanı geri alır. Daha önce uygulanmış puanları geri vermez.
- **Apply** bekleyen seçimlerini gönderir. **Reset choices**, uygulamadan önce seçimlerini temizler.
- Sınıra ulaştığında, puanın kalmadığında veya geri alınacak seçim olmadığında ilgili düğme pasifleşir.

**Apply** seçeneğine basana kadar değişiklikler beklemede kalır. Bekleyen seçimleri uygulamadan çıkmak için Escape kullan veya sağ tıkla.

## XP Kazanımı

Sonraki Level için gereken XP, **4 × sonraki Level² + 10** formülüyle hesaplanır. Bu değer yalnız ilgili adımın bedelidir; birikimli toplam değildir.

| Sonraki Level | Bu adım için XP |
| --- | ---: |
| 2 | 26 |
| 10 | 410 |
| 20 | 1,610 |
| 30 | 3,610 |
| 40 | 6,410 |
| 50 | 10,010 |
| 60 | 14,410 |

Yaratığın XP’si, kill için ortak bir ödül havuzudur. Dağılımı verilen hasar ve uygun party üyeleri belirler; party kurmak toplamı artırmaz. Ayrıntılar için [Party Sistemi]({{ '/tr/party-system/' | relative_url }}).

## Level Ödülleri

- Her yeni Level **5 stat puanı** verir.
- Üçe bölünebilen Levellarda **5 ek stat puanı** verilir.
- Level 60’a ulaşınca ayrıca **5 stat puanı** kazanılır.
- Her yeni Level ayrıca **1 skill puanı** biriktirir. Mevcut skill ağacı yetenekleri önizlemek içindir; bu puanları harcamaz ve açılma yolları dayatmaz.

Stat puanlarını gelişim penceresinde dağıt. Temel sınırlar **400 STR, 200 DEX ve 100 INT** değerleridir. Ekipman bonusları ayrıca hesaplanır.

## Unvanlar

| Level | Unvan |
| --- | --- |
| 1–9 | Novice |
| 10–19 | Journeyman |
| 20–29 | Expert |
| 30–39 | Adept |
| 40–49 | Master |
| 50–60 | Grandmaster |

Level penceresini `.RilaLevel` ile açabilirsin. Temel kontroller için [Başlangıç Rehberi]({{ '/tr/new-player-helper/' | relative_url }}) sayfasına bak.
