# اتطمن (Ittammen) — Diabetes & Blood Pressure Companion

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
- بيانات تجريبية موسومة بوضوح تقدر تمسحها وتبدأ بقياساتك (للزائر/أول تشغيل)
  Clearly labeled demo data you can clear to start fresh (guest/first run)
- **حسابات على الجهاز / On-device accounts**: تسجيل بالبريد الإلكتروني (Gmail) وكلمة سر
  أو المتابعة كضيف. كل حساب بياناته منفصلة تمامًا على نفس التليفون (قياسات، أدوية، عادات،
  ملفات عيلة)، وكلمة السر بتتحفظ مشفرة (salted SHA-256) ومش بتتبعت لأي مكان.
  Sign up with email + password, or continue as guest. Each account's data is fully
  partitioned on the same phone; passwords are stored as salted SHA-256 hashes and
  never leave the device. **ملحوظة صادقة / Honest note:** ده فصل حسابات على الجهاز،
  وتسجيل الدخول الحقيقي بحساب Google محتاج Google Cloud OAuth client وهييجي في خطوة جاية.
  This is on-device account separation; real Sign in with Google needs a Google Cloud
  OAuth client and is a future step.
- **إشعارات في معادها / On-time notifications**: تذكيرات الدواء إشعارات أصلية
  (@capacitor/local-notifications) بتتكرر يوميًا في مواعيدها حتى والتطبيق مقفول،
  مع طلب إذن الإشعارات (أندرويد 13+) وإذن المنبه الدقيق، وزر إشعار تجريبي في شاشة الأدوية.
  Medication reminders are native local notifications repeating daily at their exact
  times, with Android 13+ permission handling, exact-alarm permission, and a test button.
- **الاسم واللوجو / Name & logo**: التطبيق اسمه «اتطمن» وأيقونته جهاز قياس ضغط.
  الأيقونات وشاشات البداية بتتولد تلقائيًا وقت البناء من `scripts/generate-icons.mjs`
  (sharp) عن طريق `capacitor:sync:after`، فمش محتاج ترفع صور على GitHub.
  The app is called «اتطمن» with a blood-pressure-device icon, generated at build time
  by `scripts/generate-icons.mjs` (sharp) via the `capacitor:sync:after` hook.
- الشريط العلوي في الشاشة الرئيسية بس، وباقي الشاشات مستقلة، مع احترام مساحات
  أندرويد الآمنة (شريط الإشعارات فوق وشريط التنقل تحت).
  Top bar on Home only; other screens are independent, with Android safe-area insets respected.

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
capacitor.config.json appId: com.mobayoumy.diabetesbp · appName: اتطمن
scripts/generate-icons.mjs  توليد الأيقونة وشاشات البداية وقت البناء / icon+splash generation
.github/workflows/    بناء APK تلقائي / automatic APK build
```

## ملحوظات / Notes

- البيانات بتتحفظ محليًا في `localStorage` داخل التطبيق. اعمل نسخة احتياطية من الإعدادات قبل تغيير التليفون.
  Data is stored locally in `localStorage`. Export a backup from Settings before changing phones.
- تذكيرات الدواء إشعارات محلية أصلية في مواعيدها. لو أندرويد منع المنبه الدقيق،
  التطبيق هيطلب منك تسمح بـ«المنبهات والتذكيرات» من الإعدادات. البلوثوث لأجهزة القياس خطوة جاية.
  Medication reminders are native local notifications at their exact times. If Android
  blocks exact alarms, the app asks you to allow "Alarms & reminders" in Settings.
  Bluetooth meter support is a future step.
- الحسابات محلية على الجهاز؛ مفيش مزامنة سحابية لسه، فاعمل نسخة احتياطية قبل تغيير التليفون.
  Accounts are local to the device; there is no cloud sync yet, so back up before changing phones.


## تحديث 1.1.0
- اختيار اللغة أول مرة بس، وبعد كده من الإعدادات (المزيد).
- شاشة ترحيب ثانيتين باسم المريض، بتتخطى باللمس.
- تعديل الأدوية والجرعات والمواعيد والمخزون والملحوظات (مش حذف بس).
- الاتجاهات: يوم / أسبوع / شهر / 6 شهور / سنة / الكل، بكل التسجيلات محفوظة وإحصائيات الفترة.
- الإشعارات محلية على الجهاز (من غير نت): منبهات دقيقة لآخر 14 يوم تتجدد مع فتح التطبيق، وتأكيد الجرعة بيلغي تذكير اليوم. اسمح بـ«المنبهات والتذكيرات» واستثنِ التطبيق من توفير البطارية على بعض التليفونات.
- تقرير الدكتور PDF ورقة A4 يتحمل على التليفون: بيانات المريض وحالته وأدويته ومتوسطات السكر والضغط ورسوم الاتجاهات وجدول القياسات. الصفحات مرسومة كصور عشان العربي يطلع سليم دايمًا (النص مش قابل للنسخ من الـ PDF).
