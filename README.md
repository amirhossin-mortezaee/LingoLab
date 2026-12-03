# LingoLab — لینگولب

آموزش تعاملی انگلیسی از A1 تا C2 و آیلتس: خواندن، نوشتن، شنیدن و حرف زدن.
یک اپ کاملاً آفلاین با HTML/CSS/JS که هم به‌صورت وب‌اپ (PWA) و هم به‌صورت اپ اندروید اجرا می‌شود.

## اجرا

- **وب:** [amirhossin-mortezaee.github.io/LingoLab](https://amirhossin-mortezaee.github.io/LingoLab/)
- **اندروید:** فایل `dist/LingoLab.apk` را از [Releases](https://github.com/amirhossin-mortezaee/LingoLab/releases) نصب کن.
- **تک‌فایل آفلاین:** `dist/lingolab-offline.html` را باز کن یا برای کسی بفرست.

## تازه در ۱.۴.۵

- **تصحیح گفتار با توجه به لهجه:** نمره‌دهی سخت‌گیرانه‌تر شد و یک نمره‌ی جداگانه‌ی «لهجه و وضوح» اضافه شد؛ کلمه‌هایی که با تلفظ متفاوت شنیده می‌شوند حالا در نمره و نکته‌ها اثر می‌گذارند.
- **رد خودکار مرحله:** اگر نمره‌ی تلفظ ۹۰ یا بالاتر شود، اپ خودش مرحله را رد می‌کند. از «تنظیمات ← تلفظ» می‌شود خاموشش کرد.
- به‌روزرسانی نسخه‌ی اندروید به `1.4.5` (versionCode 10405).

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
