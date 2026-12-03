# LingoLab — لینگولب

آموزش تعاملی انگلیسی از A1 تا C2 و آیلتس: خواندن، نوشتن، شنیدن و حرف زدن.
یک اپ کاملاً آفلاین با HTML/CSS/JS که هم به‌صورت وب‌اپ (PWA) و هم به‌صورت اپ اندروید اجرا می‌شود.

## اجرا

- **وب:** [amirhossin-mortezaee.github.io/LingoLab](https://amirhossin-mortezaee.github.io/LingoLab/)
- **اندروید:** فایل `dist/LingoLab.apk` را از [Releases](https://github.com/amirhossin-mortezaee/LingoLab/releases) نصب کن.
- **تک‌فایل آفلاین:** `dist/lingolab-offline.html` را باز کن یا برای کسی بفرست.

## تازه در ۱.۴.۷

- **رفع رفتن نوار بالا زیر نوار وضعیت/نوچ:** محتوا حالا با پدینگ واقعیِ سیستم‌بارها جابه‌جا می‌شود (قبلاً پدینگ روی WebView اثر نمی‌کرد).
- نسخه‌ی اندروید `1.4.7` (versionCode 10407).

## نسخه ۱.۴.۶

- **سازگاری کامل با Google Play:** `targetSdkVersion` به ۳۶ (اندروید ۱۶) ارتقا پیدا کرد.
- **خروجی AAB:** فایل `dist/LingoLab.aab` برای آپلود در Play Console ساخته می‌شود (`android/build_aab.ps1`).
- **پشتیبانی از edge-to-edge اندروید ۱۶:** محتوا دیگر زیر نوار وضعیت و نوار ناوبری نمی‌رود.
- بسته‌ی APK دیگر فایل‌های اضافی مثل `.git` را داخل خودش ندارد.

## نسخه ۱.۴.۵

- **تصحیح گفتار با توجه به لهجه:** نمره‌دهی سخت‌گیرانه‌تر شد و یک نمره‌ی جداگانه‌ی «لهجه و وضوح» اضافه شد.
- **رد خودکار مرحله:** اگر نمره‌ی تلفظ ۹۰ یا بالاتر شود، اپ خودش مرحله را رد می‌کند. از «تنظیمات ← تلفظ» می‌شود خاموشش کرد.

## ساخت

```bash
# وب‌اپ تک‌فایل
node tools/build_single.js

# اندروید (JDK 17 + Android SDK)
powershell -ExecutionPolicy Bypass -File .\android\build_apk.ps1
```

جزئیات اندروید در [`android/README.md`](android/README.md) آمده است.

## ساختار

```
index.html, manifest.json, sw.js   وب‌اپ / PWA
css/app.css                        استایل
js/core.js                         روتر، وضعیت، XP و streak
js/exercises.js                    تمرین‌ها (از جمله ضبط و تصحیح گفتار)
js/speech.js                       نمره‌دهی تلفظ و لهجه
js/lesson.js                       موتور درس
js/pages.js                        صفحه‌ها (خانه، مسیر، تنظیمات، …)
js/data/*.js                       محتوای آموزشی A1 تا C2 و آیلتس
assets/                            صداها و فونت‌ها
android/                           پوسته‌ی WebView و اسکریپت ساخت APK
dist/                              خروجی‌های آماده
```
