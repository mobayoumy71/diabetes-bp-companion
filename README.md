# رفيق السكري والضغط — Diabetes & Blood Pressure Companion

تطبيق أندرويد لمتابعة قياسات السكري وضغط الدم، مبني بـ [Capacitor](https://capacitorjs.com)
(واجهة ويب داخل تطبيق أندرويد أصلي). بيشتغل من غير إنترنت، وبياناتك بتتحفظ على تليفونك بس.

An Android app for tracking blood glucose and blood pressure, built with
[Capacitor](https://capacitorjs.com) (web UI wrapped as a native Android app).
Works fully offline; your data stays on your phone.

## المميزات / Features

- **٦ لغات / 6 languages**: العربية (لهجة مصرية، RTL)، English، Français، Español، Türkçe، اردو (RTL)
- تسجيل سكر سريع بلوحة أرقام كبيرة، mg/dL أو mmol/L، صايم / بعد الأكل / عشوائي، وبيقبل الأرقام العربية
  Fast glucose logging with a big keypad, mg/dL or mmol/L, fasting / after-meal / random, Arabic-Indic digits accepted
- قياس ضغط بجلسة قياسين ومتوسط، ومتوسطات صباح / مساء و٣–٧ أيام
  Two-reading BP sessions with average, morning/evening and 3–7 day averages
- لوحة ملخص: آخر قياس، متوسطات ٧ و٣٠ يوم، الوقت في النطاق، تصنيف الضغط بألوان هادية
  Dashboard: latest readings, 7/30-day averages, time-in-range, calm BP categories
- رسوم اتجاه وسجل قابل للتعديل والحذف / Trend charts and editable history
- إرشاد آمن وهادي عند هبوط السكر (<70 و<54 mg/dL حسب ADA) مع مؤقت إعادة قياس
  Safe low-glucose guidance (<70 and <54 mg/dL per ADA) with a recheck timer
- أدوية بمواعيد تذكير، تأشير جرعات، تأجيل وتخطي، أوقات هدوء، تنبيه قبل ما الدواء يخلص
  Medications with reminder times, dose check-off, snooze/skip, quiet hours, low-stock warning
- عادات يومية (مية، خطوات، وزن) وسلسلة متابعة متسامحة وملخص أسبوعي من غير لوم
  Daily habits (water, steps, weight), forgiving streaks, gentle weekly summary
- ملفات عائلية منفصلة، إخفاء القياسات، قفل برقم سري، وضع خط كبير
  Separate family profiles, hide-readings, PIN lock, large-font mode
- تقرير دكتور ٧/٣٠/٩٠ يوم: عرض وطباعة وإرسال واتساب وتصدير CSV ونسخة احتياطية — مجانًا دايمًا
  Doctor report (7/30/90 days): view, print, WhatsApp share, CSV export, backup — always free
- بيانات تجريبية موسومة بوضوح تقدر تمسحها وتبدأ بقياساتك
  Clearly labeled demo data you can clear to start fresh

## تنبيه طبي / Medical disclaimer

التطبيق بيساعدك تتابع قياساتك وتنظمها، لكنه **مش بيشخّص ومش بديل عن الدكتور**.
لو حسيت بأعراض خطيرة أو قياسك في منطقة خطر، اطلب مساعدة طبية فورًا.

This app helps you track and organise your readings. It **does not diagnose and
is not a replacement for your doctor**. If you feel seriously unwell or a
reading is in a danger zone, seek medical help immediately.

## بناء APK / Building the APK

### عن طريق GitHub Actions (الأسهل) / Via GitHub Actions (easiest)

1. ارفع المشروع على GitHub / Push this project to GitHub.
2. افتح تبويب **Actions** في الريبو / Open the **Actions** tab.
3. Workflow اسمه **Build Android APK** هيشتغل تلقائيًا مع كل push على `main`،
   أو شغّله يدويًا من **Run workflow**.
   The **Build Android APK** workflow runs on every push to `main`, or manually via **Run workflow**.
4. لما يخلص، نزّل الـ APK من قسم **Artifacts** تحت اسم `diabetes-bp-companion-debug-apk`.
   When it finishes, download the APK from **Artifacts** (`diabetes-bp-companion-debug-apk`).
5. انقل الـ APK لتليفونك وثبّته (ممكن تحتاج تسمح بالتثبيت من مصادر غير معروفة).
   Copy the APK to your phone and install it (you may need to allow installs from unknown sources).

> ده APK تجريبي (debug) للتجربة الشخصية. النشر على Google Play محتاج نسخة release موقعة بمفتاحك.
> This is a debug APK for personal testing. Google Play publishing needs a signed release build (AAB).

### محليًا بـ Android Studio / Locally with Android Studio

```bash
npm install
npx cap sync android
npx cap open android   # يفتح Android Studio / opens Android Studio
```

أو من سطر الأوامر (محتاج JDK 17 و Android SDK) / Or from the command line (needs JDK 17 + Android SDK):

```bash
npm install
npx cap sync android
cd android && ./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

## هيكل المشروع / Project structure

```
www/                  واجهة التطبيق (HTML/CSS/JS من غير build) / app UI, no build step
  index.html
  styles.css
  app.js              كل المنطق واللغات الست / all logic + 6 languages
android/              مشروع أندرويد المولّد من Capacitor / Capacitor-generated Android project
capacitor.config.json appId: com.mobayoumy.diabetesbp
.github/workflows/    بناء APK تلقائي / automatic APK build
```

## ملحوظات / Notes

- البيانات بتتحفظ محليًا في `localStorage` داخل التطبيق. اعمل نسخة احتياطية من الإعدادات قبل تغيير التليفون.
  Data is stored locally in `localStorage`. Export a backup from Settings before changing phones.
- التذكيرات داخل التطبيق حاليًا؛ الإشعارات الحقيقية (push) والبلوتوث لأجهزة القياس خطوات جاية.
  Reminders are in-app for now; real push notifications and Bluetooth meter support are future steps.
