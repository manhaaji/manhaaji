# tools/verify — فحص الداتا قبل أي دفع

**التثبيت (مرة واحدة بعد أي clone):**

```sh
tools/verify/install-hooks.sh
```

بعدها أي `git push` بيشغّل `table-check` على ملفات الداتا المتغيّرة، ولو فيه جدول رقمي غلط الدفع بيقف.

## إيه اللي بيتفحص

| السكربت | النوع | بيوقف الدفع؟ |
|---|---|---|
| `table-check.js` | كل جدول رقمي مولّد (نموذج مساحة / جدول ضرب): كل خلية = الصف × العمود، ومجموع الخلايا = مجموع الصفوف × مجموع الأعمدة | **آه** (exit 1) |
| `equation-check.js` | كل `أ × ب = ج` و`أ ÷ ب = ج` مكتوبة نصًّا في الداتا | لأ (استشاري) |

الاستثناءات في `exceptions.json` بمفتاح `<مسار الملف>#<موقع الجدول>` وكل واحد ليه سبب مكتوب. الجداول اللي بتخرج عن القاعدة عمدًا (زي تمرين وضع العلامة العشرية) بتتسجّل هناك.

## التشغيل اليدوي

```sh
tools/verify/run-checks.sh                       # ملفات الداتا المتغيّرة مقابل origin/main
node tools/verify/table-check.js data/primary/g5/pri_g5_t1_math.js
node tools/verify/equation-check.js data/primary/g5/pri_g5_t1_math.js
```
