# فجوات تدقيق — إنجليزي إعدادي ٣ · الترم الأول (`prep/g3/pre_g3_t1_english`)

## ملاحظات بنية (قبل بدء المراجعة صفحة صفحة)
1. **الكتاب سكانر:** الـ٧ ملفات PDF مفيهاش طبقة نص (`pdftotext` بيرجع صفر كلمة)، فكل صفحة لازم تتقرا بالعين على رندر ١١٠–٢٠٠ dpi. ده بيخلي المراجعة أبطأ من الكتب اللي ليها نص.
2. **الصور:** الداتا فيها **٠ صورة** في الوحدات السبعة، والكتاب فيه صور ورسوم في كل صفحة تقريبًا. يعني الصور ساقطة من الداتا — نفس حالة إنجليزي تانية ابتدائي. (محتاج تأكيد بالعين صفحة صفحة وتضيف.)
3. **تكرار أقسام المراجعة:** الوحدة ٣ فيها قسم «Review 1» (٦ خطوات) والوحدة ٦ فيها «Review 2» (٣ خطوات)، ونفس الأقسام موجودة في الوحدة ٧ «General Review». القاعدة: أقسام المراجعة المكررة تتشال والوحدة المستقلة تفضل → يتشال S9 من الوحدة ٣ وS9 من الوحدة ٦.
4. الوحدة ٧ عنوانها «General Review — Term 1 (Review 1 + Review 2)» ومحتواها = الوحدتين المكررتين بالظبط.

## عيوب عرض
### الوحدة ١ · Lesson 1 (ص١٤)
- **الكلمات المطلوب تخمين معناها مش بارزة:** الكتاب بيقول «Guess the meanings of the words in bold» والكلمات البارزة في النص (identity · background · values · beliefs · strengths · stressed · self-discovery · unique · strength · self-respect) كانت في الداتا نص عادي من غير أي تمييز. اتصلح: اتعملها `<b>` في نص «Who I Am Beyond My Looks». (كوميت مع الدفعة الجاية)

## قرارات محتوى
(لسه)

### الوحدة ١ · Lesson 1 (ص١٥) — Speaking
- **اقتباس فقاعة الكلام كان غلط:** الداتا كانت «Hard work? It shapes our future.» والكتاب: «I value hard work. It shapes our future.» — اتصلح.
- **ملاحظة داخلية ظاهرة:** البلوك كان بيبدأ بـ «Speech-bubble prompt on the page:» — اتشال (ملاحظة معلم مش نص كتاب).
- اتصلح كمان تنسيق سؤال Pair ليطابق الكتاب (نقطتين تحت بعض).

## أسئلة ترقيم محتاجة قرار
- في تمارين «Fill in the blanks» الترقيم في الداتا «5.1 · 5.2 · 5.3 · 5.4» والكتاب بيرقّم «1 · 2 · 3 · 4» تحت التمرين. نفس النمط غالبًا متكرر في الكتاب كله — محتاج قرار: نرقّم زي الكتاب في كل الكتاب، ولا نسيب النمط الحالي؟

### الوحدة ١ · Lesson 2 (ص١٧) — Language in use: Present Perfect
- **٧.٧ إجابة غلط في الداتا:** الكتاب «The window has ………… (broken).» والمطلوب «broken»، والداتا كانت «been broken» — اتصلحت لـ«broken».
- **ملاحظات داخلية كانت هتظهر للتلميذ:** ٧.٤ كان فيها «(the book prints "Has" before "you")» و٧.٦ «(Have you never been to Aswan?)» — اتحولوا لـ`_exp` مخفي.
- ٦.١–٦.٥ و٧.١–٧.٥ و٨.١–٨.٦ مطابقين للكتاب.

## قاعدة مطبقة (قرار الوالد ١٢:٥١ م) — ترقيم التمارين
- الرقم اللي التلميذ بيشوفه يمشي على **ترقيم الكتاب** (1 · 2 · 3) مش `5.1` و`5.2`. اتطبق على **إنجليزي إعدادي ٣ كله**: ١٠٥ سؤال اتعدّل رقمهم الظاهر (مثال: `5.2` → `2.`)، والـids والمراجع الداخلية ما اتلمستش.
- الكتب التانية اللي فيها نفس النمط: **إنجليزي ابتدائي ٣ ت١** (`data/primary/g3/pri_g3_t1_english.js` — ٢٦ سؤال). الفرع `audit/g3eng-pending` بيتدمج في `main` في دوره (قرار الوالد ١٢:٥٤ م) وقاعدة الترقيم بتتطبق عليه في نفس الباس. مفيش كتاب تاني في الريبو فيه النمط ده.

## عيوب عرض — إنجليزي إعدادي ٣ (باقي الوحدات)
- **ملاحظات سكربت الصوت كانت ظاهرة للتلميذ:** ١٤ بلوك `story` كان فيها note زي «Audio script, Lesson 2 page 16 Exercise 2 (book Audioscripts, printed pp103-104)» — اتحولت لـ`_exp` مخفي.

## عيوب عرض — الوحدة ١ (مراجعة صفحة بصفحة، ص١٤–٢٦)
- **عناوين التمارين كانت ناقصة من الداتا كلها:** الكتاب بيحط رقم التمرين + تعليماته في سطر بارز (١ Answer the following questions · ٢ Read the following text… · ٣ Listen again and answer… إلخ) والداتا كانت بتنزل الأسئلة على طول. اتضافت عناوين `teach` بالرقم والتعليمات زي الكتاب في: L1 (١، ٢، ٣)، L2 (١، ٣، ٤، ٥، ٦، ٧، ٨)، L3 (١، ٢)، L4 (١، ٢، ٤، ٥)، L5 (١، ٢، ٣، ٤)، Assessment Corner (١، ٢، ٣).
- **L1 Speaking:** اتضاف «6. Ask and answer about your identity.» قبل بلوك Topic. **L2 Speaking:** «5. Ask and answer questions about your personality.».
- **L4:** عنوان الخطوة الرابعة بقى «6. Critical thinking» زي الكتاب، وبادئات «T/F » اتشالت من أسئلة التمرين ٥.
- **L3:** تمرين «Tasks after reading» مقسوم في الكتاب a و b — اتضاف عنوانين a./b.، والترقيم الداخلي `3a.1`/`3b.1` بقى `1.` زي الكتاب، وسؤال b الرابع (Have you ever felt unsure…) بقى «4.».
- **L5:** سؤال ٣ كان فيه لاحقة «(open answer)» ظاهرة — اتشالت. تعليمات Role-Play اتضافت كعنوان، والملاحظة المكررة جوه بلوك النص اتحولت `_exp`.
- **Assessment Corner:** الترقيم كان `A.1 · A.2 · A.3` والكتاب «1 · 2 · 3» — اتعدّل. الإجابات اتأكدت من الكتاب: ١ → c. curious، ٢ → c. strength، ٣ → d. popular. ✔
- **الكلمات البارزة:** L3 (adjusting · confident · values · Strong · Creative · Curious · strength)، L4 (honest · depressing · honesty · proud · worth)، L5 المحادثة والـRole-Play (noticed · honesty · supportive · strength · confident · self-respect)، L6 (عناوين أجزاء الفقرة: Topic Sentence · Explanation · Evidence / Example · Ending Sentence) — كلها اتقفلت `<b>` زي الكتاب.
- **ترقيم فرعي تاني في الكتاب كله:** نمط `Na.N` و`a.N` (٢٩ سؤال في و١ و٢ و٣ و٧) اتعدّل لترقيم الكتاب.
- **ملاحظات داخلية كانت ظاهرة:** «(printed order)» في تمارين المطابقة (٣ مواضع)، و«(letters follow the printed order of column B)» في الإجابات — اتحولت `_exp`.
- **بلوك مكرر:** في L1 كان في بلوك «think» فيه نفس أسئلة التمرين ٣ الأربعة، وبعده أربع `reveal` بنفس الأسئلة — البلوك المكرر اتشال.

## عيوب عرض — الوحدة ٢ (ص٢٧–٤٠)
- **عناوين التمارين ناقصة** زي الوحدة ١: اتضافت عناوين `teach` بالرقم والتعليمات في L1 (١، ٢، ٣، ٤، ٥)، L2 (١، ٢، ٣، ٤، ٥، ٦، ٧، ٨، ٩)، L3 (١، ٢، ٣ + a/b)، L4 (١، ٢، ٣، ٤، ٥ + «6. Critical thinking»)، L5 (١، ٢، ٣، ٤)، Assessment Corner (١، ٢، ٣، ٤).
- **L2 تمرين ٨:** الثلاث جمل كانت مكبوسة في بلوك واحد بصيغة «3. Complete: …» — اتفصلت ١/٢/٣ تحت عنوان «8. Complete the sentences.».
- **L3 Vocabulary:** رقم التمرين في الكتاب «2» مش ٤، والتعليمات «Write the correct word in front of its definition.» — اتظبط.
- **L5 Role-Play:** تعليمات التمرينين ٣ و٤ (وصندوق العبارات) كانت ناقصة — اتضافت.
- **Assessment Corner:** تمرين A كان مقسوم غلط (تعليمات في بلوك و«Match» في بلوك تاني) — اتدمجوا في تمرين واحد بعنوانه وترقيمه.
- **نصوص داخلية ظاهرة:** «Speech bubbles on the page:» في L1 Speaking، و«(open)» في ٣ مواضع — اتشالوا. و«Model paragraph» كان ملاحظة داخلية على نص L6 — اتحولت `_exp`.
- **ملاحظات الكتاب على نصوص القراءة** (سؤال «قبل القراءة») كانت بتظهر جوه صندوق النص مكررة مع العنوان — اتحولت `_exp` في L1–L5.
- **الكلمات البارزة:** L1 (communication · connection · misunderstood · respectful · supportive · bond · resolve)، L3 (silence · awkward · distractions · frustrated · meaningful gesture · reconnect)، L4 (researched · proposal · courage · deserves · determination · talents · shared) — اتقفلت `<b>`.

## عيوب عرض — الوحدة ٣ (ص٤١–٥٨ + Review 1)
- **L1 (ص٤٢–٤٣):** عناوين ١/٢/٣/٤/٥ اتضافت (منها «2. Read the following text about Artificial Intelligence.» و«4. Read the text again, then in pairs write the words in bold…»)، والكلمات البارزة (robot · tasks · advanced · behavior · limits · emotions · humans) اتقفلت `<b>`، وبلوك Speaking اتعاد ترتيبه زي الكتاب (Think / Pair بـ٣ أسئلة مرقّمة / Share).
- **تنظيف عام في الوحدة ٣:** «Speech bubbles on the page:» و«Speech bubbles:» و«(open)» اتشالوا من ٨ بلوكات.
- **L2 (ص٤٤–٤٥):** عناوين ٢–٨ اتضافت (منها «2. Listen to a conversation between Adham and Lina and match words to their synonyms.» بجدول A/B، و«3. Listen again and put True [T] or False [F].»)، وبادئات «T/F » اتشالت، و«6/7/8» اتضافوا فوق تمارين Language in Use، والترقيم الداخلي `Sentence N` / `Mistake N` بقى `N.` زي الكتاب.
- **L3 (ص٤٦–٤٧):** عناوين ١ و٢ و«a. Read again and choose the correct answer.» و«b. Answer the following questions.» و«3. Match the words in column A to their meanings in column B.» (بالعمودين) و«4.» Speaking اتضافوا، والكلمات البارزة (surprising · shiny · confused · customized · instantly · feedback · notice · connection) اتقفلت `<b>`.
- **L4 (ص٤٨–٤٩):** عناوين ١–٦ اتضافت (مع «Read together again. Then, in pairs, do the following tasks» و«6. Critical thinking.»)، والكلمات البارزة (initiative · donations · honest · quit · disappointed · climate) اتقفلت.
- **L5 (ص٥٠–٥١):** عناوين ١ و٢ و٣ اتضافت، وتعليمات Role-Play اتشالت من جوه بلوك النص وبقت عنوانها زي الكتاب، وعنوان الخطوة بقى «Before you read this conversation, ask a classmate».
- **L6 (ص٥٢):** «Target Vocabulary» + «Try to include at least 6 of these words in your paragraph.» و«Writing · Read and complete using the Passive Future form.» و«Your task» اتضافوا.
- **Assessment Corner (ص٥٣–٥٤):** عناوين ١ و٢ و٣ اتضافت، وSelf-Reflection مطابق للكتاب (٧ محاور).
- **Review 1 (ص٥٥–٥٨):** عناوين «Lesson 1» و«Lesson 2» والتمارين ١–٥ اتضافت بترقيم الكتاب، و«Match» و«Blanks» اتحولوا لعناوين التمارين الحقيقية، والأرقام الغريبة `A1`/`A2`/`5B.1`/`5B.2` بقت `1`/`2` زي الكتاب، و«Rewrite 1–3» بقت `1–3`.


## عيوب عرض — الوحدة ٤ (ص٥٩–٧١)
- **عناوين التمارين ناقصة** زي الوحدات السابقة: اتضافت عناوين `teach` بالرقم والتعليمات في L1 (١–٦)، L2 (١–٨ + a/b)، L3 (١، ٢ + a/b)، L4 (١–٧)، L5 (١–٥)، L6 («Target vocabulary» و«Writing» و«Your task»)، Assessment Corner (١–٤).
- **L1 Vocabulary:** عنوان التمرين وتعليماته كانوا ناقصين — اتضافوا.
- **L2 Match:** التمرين كان سطر واحد («Match: …») — اتبنى بجدول A/B زي الكتاب.
- **L2 Language in Use ٥–٨:** عناوين ٥/٦/٧/٨ اتضافت، وبادئات «Sentence» و«Connector» و«Write» اتشالت وبقت `1. 2. 3.` زي الكتاب.
- **L3:** عنوانا «a» و«b» اتضافوا، و«(open)» اتشال.
- **L4:** عناوين ١–٧ اتضافت + Match بجدول A/B + الكلمات البارزة اتقفلت `<b>`.
- **L5:** عناوين ١–٥ اتضافت، وتمرينا ٤ و٥ كانوا مكبوسين في بلوك واحد — اتفصلوا بلوكات مرقّمة بإجابة لكل بند.
- **L6:** «Target vocabulary» و«Writing · Read and complete with sequence adverbs.» و«Your task» اتضافوا.
- **Assessment Corner:** عناوين ١–٤ اتضافت، وكلمات الصندوق اتشالت من جوه البند الأول وبقت في سطر العنوان، وSelf-Reflection مطابق للكتاب.

## عيوب عرض — الوحدة ٥ (ص٧٢–٨٤)
- **عناوين التمارين ناقصة** في L1 (١–٦، منها «2. Read this text and underline the designer skills mentioned in the passage.» و«4. Read again and write the correct word in front of its definition.» و«5. Complete the following sentences with words from the box.»)، وL2 (١–٤ + «3. Listen again. Then, do the following tasks.» + a/b)، وL3 (١، ٢ + a/b)، وL4 (١–٦ + عنوان الخطوة «Read together again. Then, in pairs do the following tasks»)، وL5 (١–٤ + عنوان الخطوة «Before you read this conversation, ask a classmate»)، وL6 («Target vocabulary» و«Writing · Read and complete with sequence adverbs.» و«Your task»)، وAssessment Corner (١–٣).
- **Match بجدول A/B:** L2 (practical / sprint / crazy / ideation) وL5 (come up with / make sense / perfect / process) — كانوا سطر واحد، اتبنوا بالعمودين.
- **الكلمات البارزة اتقفلت `<b>`:** L1 (problem-solvers · schedule · stylish · points of view · prototypes · Creativity) وL4 (agriculture · quit · dedicated · trust).
- **بادئات داخلية اتشالت:** «T/F » في L2 وL4، و«Mistake N.» بقت `N.` في Language in Use، و«Speech bubbles on the page:» في L1 Speaking، و«(open)» في ٣ مواضع.
- **بلوك مكسور:** مفتاح `html` زايد في بلوك `reveal` في L6 اتشال.
- **ملاحظات داخلية كانت بتظهر للتلميذ:** ٦ إجابات `reveal` كانت بتقول «الكتاب مطبوع من غير مفتاح إجابات» أو بتنقل سكربت الاستماع — اتشالت.

## عيوب عرض — الوحدة ٦ (ص٨٥–١٠٢)
- **عناوين التمارين ناقصة** في L1 (١، ٢، ٤، ٥)، وL2 (١، ٢، ٣ + a/b، واللغة ٥–٨)، وL3 (١، ٢، ٣، ٤، ٥)، وL4 (١–٦)، وL5 (١، ٢، ٣)، وL6 («Target vocabulary» و«Writing»)، وAssessment Corner (١–٣)، وReview 2 (١، ٢، ٣ + a/b، و«The Story» ٣ A/B، و٤ «Write from ONE HUNDRED (100)…»).
- **MCQ ناقصة الخيارات:** L2 تمرين b (سؤال ١ و٢) كانت الإجابة بتشاور على «b» و«d» والخيارات نفسها مش موجودة — اتضافت خيارات الكتاب الأربعة.
- **Match بجدول A/B:** L4 (ambition / special / symbol / courage).
- **الكلمات البارزة اتقفلت `<b>`:** L1 (various · moral · points of view · empathy · conflicts · critically · spark · mentally · aware) وL4 (helping · honest · ambition · special · determination · symbol · courage · strength).
- **Tip 1 (Types of stories)** كان جوه خطوة «Before you read» — اتنقل لخطوة القراءة زي الكتاب.
- **عنوان مكرر:** «A. Answer the following questions.» كان مكرر مرتين في «The Story» بتاع Review 2 — اتشال.
- **بادئات داخلية اتشالت:** «T/F » في L2 وL4 وReview 2، و«Report N.» و«Mistake N.» و«A1/A2/B1/B2» بقت `1. 2.` زي الكتاب، و«(open)» في ٣ مواضع.
- **Self-Reflection** مطابق للكتاب (٥ محاور).

## حالة الكتاب — مقفول (١٢ ديسمبر ٢٠٢٦)
- **وحدات الكتاب = وحدات الداتا:** ٦ وحدات مرقّمة + Review 1 (ص٥٥–٥٨) + Review 2 (ص١٠٠–١٠٢). آخر صفحة مطبوعة اتراجعت: **١٠٢**.
- **قرارات محتوى (متسجلة، مش متنفذة):**
  1. **وحدة «General Review - Term 1» (U7) في الداتا مكرّرة:** نفس Review 1 وReview 2 اللي موجودين جوه الوحدة ٣ والوحدة ٦ بالظبط. الكتاب مافيهوش قسم «General Review» — الصفحات ٥٥–٥٨ و١٠٠–١٠٢ مطبوعة مرة واحدة بعد الوحدة ٣ والوحدة ٦. الحذف مش متنفذ لأنه بيغيّر عدد وحدات الكتاب في الكتالوج (`app/catalog.js` فيه ٧ وحدات و١٧٨ خطوة و٥٤٧ سؤال للمادة) — محتاج قرار مازن: نشيل الوحدة السابعة ونظبط أرقام الكتالوج، ولا نسيبها؟
  2. **الصور:** صفر بلوك `img` في الوحدات السبعة. ده حال أغلب كتب المنصة (٦٠ كتاب تقريبًا كلهم صفر) — مش عيب خاص بالكتاب، بس لو مازن عايز صور الدروس تتضاف، ده باس منفصل.


## باس الصور — الوحدة ١ (ص١٣–٢٦، `p3u1.pdf` ١٤ ص)

المصدر: `/downloads/p3u1.pdf` (سكانر، بدون طبقة نص). الإزاحة مؤكدة: **pdf N = مطبوع N+١٢** (pdf ٢ = ص١٤ «Beyond My Looks»).

| pdf | مطبوع | فيها رسومات؟ |
|---|---|---|
| ١ | ١٣ | غلاف الوحدة (صورة ولد أمام المرآة) |
| ٢ | ١٤ | صورة الولد أعلى الصفحة + صورة الولدين أمام المرآة مع النص |
| ٣ | ١٥ | لأ — جداول وأسئلة بس |
| ٤ | ١٦ | صورتان: الطالبتان باللابتوب + د. مجدي يعقوب |
| ٥ | ١٧ | صورة الطالبين في Think-Pair-Share |
| ٦ | ١٨ | صورة البنت أمام المرآة + صورة داخل النص |
| ٧ | ١٩ | لأ — أسئلة ومفردات بس |
| ٨ | ٢٠ | صورة البنت في الحديقة + صورة داخل النص |
| ٩ | ٢١ | صورة الطالبين أعلى Lesson 5 |
| ١٠ | ٢٢ | لأ — حوار وصندوق Conversation Tip |
| ١١ | ٢٣ | لأ — Role-Play وحوار |
| ١٢ | ٢٤ | صورة الولد بالشنطة أعلى Lesson 6 + الجرافيك أورجانيزر |
| ١٣ | ٢٥ | صورة الولد على المكتب في Assessment Corner |
| ١٤ | ٢٦ | صورة التلاميذ في الفصل (Self-Reflection) |

ملاحظة: في `media/prep/g3/pre_g3_t1_english/` ٥٦ صورة webp قديمة (`u1-l1-s1.webp` …) من كوميت `3931a87`، **مش مربوطة بالداتا خالص** (٠ إشارة). متلمستهاش ومتحذفتش — مسجلة هنا للسؤال.

### تصحيح بعد القص والمراجعة بالعين (الجدول النهائي للوحدة ١)
- صفحات فيها رسومات: **١٣ · ١٤ · ١٦ · ١٨ · ٢٠ · ٢٢ · ٢٤ · ٢٥ · ٢٦** (٩ صفحات).
- صفحات بلا رسومات: **١٥ · ١٧ · ١٩ · ٢١ · ٢٣** (الجدول الأول فوق كان بيحط ص١٧ وص٢١ بالغلط في اللي فيها رسومات، والرسومات في ص٢٢).
- اتقصّوا ٩ ملفات webp: `media/prep/g3/pre_g3_t1_english/u1-p13.webp` … `u1-p26.webp`، واتحطوا في الداتا بلوكات `img` (واحد لكل صفحة، واللي فيها صورتين مدموجين في نفس الـwebp)، واتظبطت `tall:True` للطويلة.
- **الـ٥٦ صورة اليتيمة** (`u1-l1-s1.webp` … من كوميت ٣٩٣١a٨٧): مش مربوطة بالداتا، مسجلة هنا كيتيمة ومتلمستش، وبتدخل لستة اليتامى النهائية مع بنك الأسئلة اليتيم.

## فيديوهات الوحدات — فحص المنصة كلها
- فحصت **٢٧٣ معرّف يوتيوب** في الداتا كلها (صورة الغلاف + صفحة المشاهدة + oEmbed): ٢٧٢ شغالين، **١ ميت**.
- **الميت: `jbCVoxTqV7o` — فيديو الوحدة ٦ (Why Do We Like Stories?).** صفحة المشاهدة بترجع «Video unavailable» وoEmbed بيرجع 403، بينما باقي فيديوهات الوحدة بترجع عنوان عادي.
- **اتشال بلوك الفيديو من الوحدة ٦** (حقل `vid` اتحذف) — مشغّل مكسور أسوأ من مفيش فيديو. **محتاج بديل من مازن** (باقي الوحدات فيديوهاتها شغالة: و١ 5xQ4_UHgM2o · و٢ vxBlcQrvahE · و٣ 0ow08cAIrxk · و٤ 2UH5Cg3xSJU · و٥ pj4rA61iv7w).
- ملاحظة: المستطيل الأبيض اللي بيبان في السكرينات تحت هيدر الوحدة هو مشغّل يوتيوب مش متحمّل في رندر الـheadless — مش عيب في السايت.

## باس الصور — الوحدة ٢ (ص٢٧–٤٠، `p3u2.pdf` ١٤ ص)
الإزاحة مؤكدة: **pdf N = مطبوع N+٢٦** (صفحة ١٤ من الـPDF = ص٤٠).

| مطبوع | فيها رسومات؟ | الموضع في الداتا |
|---|---|---|
| ٢٧ | غلاف الوحدة (بنت وولد بالموبايل) | S1 st1 |
| ٢٨ | صورة المدرسة/الكنبة + صورة العيلة على السفرة | S2 st1 |
| ٢٩ | رسمتا المحادثة في Think-Pair-Share | S2 st5 |
| ٣٠ | صورة البنتين في Before you start | S3 st1 |
| ٣١ · ٣٣ · ٣٥ · ٣٧ | **لأ** | — |
| ٣٢ | صورة + عيلة على السفرة (Language in use) | S3 st3 |
| ٣٤ | رسمة الفصل (Story Time Chapter Two) | S5 st2 |
| ٣٦ | صورة الطالبتين (Conversation) | S6 st2 |
| ٣٨ | صورة الفصل (Lesson 6) | S7 st1 |
| ٣٩ | صورة الولد على المكتب (Assessment) | S8 st1 |
| ٤٠ | صورة التلاميذ (Self-Reflection) | S8 st4 |

١٠ بلوكات `img` (`u2-p27.webp` … `u2-p40.webp`). إجمالي صور المادة بعد الوحدتين: **١٩**.

## باس الصور — الوحدة ٣ (ص٤١–٥٨، `p3u3.pdf` ١٨ ص، منها Review 1 ص٥٥–٥٨)
الإزاحة مؤكدة: **pdf N = مطبوع N+٤٠** (صفحة ١٨ من الـPDF = ص٥٨).

| مطبوع | فيها رسومات؟ | الموضع في الداتا |
|---|---|---|
| ٤١ | غلاف الوحدة (روبوت + طالبة) | S1 st1 |
| ٤٢ | صورتان: ولدان (Before you start) + روبوت في المستشفى (جوّا نص Reading) | S2 st1 · S2 st2 |
| ٤٣ | رسمة Think-Pair-Share (بنتين + روبوتات) | S2 st4 |
| ٤٤ | صورة Before you start (معمل AI) | S3 st1 |
| ٤٥ | **لأ** | — |
| ٤٦ | صورتان: ولد باللاب توب + فصل فيه روبوت مدرّس | S4 st1 · S4 st2 |
| ٤٧ | رسمة Think-Pair-Share | S4 st4 |
| ٤٨ | رسمة القصة (زينة وأمل في الجنينة) | S5 st2 |
| ٤٩ | **لأ** | — |
| ٥٠ | صورة Before you read (طالبين) | S6 st1 |
| ٥١ | رسمة Role-Play (ولدين) | S6 st3 |
| ٥٢ | صورة Lesson 6 (ولد وروبوت) | S7 st1 |
| ٥٣ | صورة Assessment Corner | S8 st1 |
| ٥٤ | صورة Self-Reflection | S8 st4 |
| ٥٥–٥٨ | **لأ** (Review 1 كله نص) | — |

١٤ بلوك `img` على ١٢ صفحة (`u3-p41` … `u3-p54`). **صفحتان اتقسموا لبلوكين** (ص٤٢ · ص٤٦) لأن رسمتيهم في تمرينين مختلفين، فكل رسمة قاعدة مع تمرينها (`u3-p42a/42b` · `u3-p46a/46b`). إجمالي صور المادة بعد الوحدات ١–٣: **٣٣**.

## باس الصور — الوحدة ٤ (ص٥٩–٧١، `p3u4.pdf` ١٣ ص)
الإزاحة مؤكدة من أرقام الصفحات المطبوعة على الرندر: **مطبوع = صفحة الـPDF + ٥٨** (صفحة ١ = ص٥٩). الأوفست المسجّل في الخريطة (+٣٩) بيخص رقم صفحة الـPDF الكامل، مش صفحة ملف الوحدة.

| مطبوع | فيها رسومات؟ | الموضع في الداتا |
|---|---|---|
| ٥٩ | غلاف الوحدة (ولد على المكتب ليلًا) | S1 st1 |
| ٦٠ | صورتان: ولد وبنت بالتابلت (Before you start) + كولاج ٤ صور جوّا نص Reading | S2 st1 · S2 st2 |
| ٦١ | رسمة Think-Pair-Share (ولدين + فقاعتي كلام) | S2 st5 |
| ٦٢ | صورة Before you start (بنتين + تابلت) | S3 st1 |
| ٦٣ | **لأ** (صناديق Tip بس) | — |
| ٦٤ | صورة Before you start (ولد بالموبايل) | S4 st1 |
| ٦٥ | رسمة القصة (جنينة المدرسة وزينة) | S5 st2 |
| ٦٦ | **لأ** (تمارين) | — |
| ٦٧ | صورة Before you read (ولد وست بحجاب) | S6 st1 |
| ٦٨ | **لأ** (Role-Play + Tips) | — |
| ٦٩ | صورة Before you write (ولد بتابلت) | S7 st1 |
| ٧٠ | صورة Assessment Corner | S8 st1 |
| ٧١ | صورة Self-Reflection | S8 st4 |

١١ بلوك `img` على ٩ صفحات (`u4-p59` … `u4-p71`)، صفحتان اتقسموا لبلوكين (ص٦٠) لأن صورتيهم في تمرينين مختلفين. طويلة (`tall`): ص٥٩ · ص٦٥ · ص٧١. إجمالي صور المادة بعد الوحدات ١–٤: **٤٤**.

## باس الصور — الوحدة ٥ (ص٧٢–٨٤، `p3u5.pdf` ١٣ ص)
الإزاحة مؤكدة من أرقام الصفحات على الرندر: **مطبوع = صفحة الـPDF + ٧١** (صفحة ١ = ص٧٢).

| مطبوع | فيها رسومات؟ | الموضع في الداتا |
|---|---|---|
| ٧٢ | غلاف الوحدة (لوحة ستيكي نوتس + ولد على المكتب) | S1 st1 |
| ٧٣ | صورتان: ولد بالشنطة (Before you start) + رسمة الولد بالمريل جوّا نص Reading | S2 st1 · S2 st2 |
| ٧٤ | رسمة Think-Pair-Share (ولدين) | S2 st5 |
| ٧٥ | صورة Before you start (ولد + روبوت) | S3 st1 |
| ٧٦ | **لأ** (Language in Use + Tips) | — |
| ٧٧ | صورة Before you read (مدرسة وفصل) | S4 st1 |
| ٧٨ | رسمة القصة (زينة في الجنينة) | S5 st2 |
| ٧٩ | **لأ** (تمارين) | — |
| ٨٠ | صورة Before you read (ولدين) | S6 st1 |
| ٨١ | **لأ** (Role-Play + Vocabulary) | — |
| ٨٢ | **لأ** (Lesson 6 نصوص وجداول) | — |
| ٨٣ | صورة Assessment Corner | S8 st1 |
| ٨٤ | صورة Self-Reflection | S8 st4 |

١٠ بلوكات `img` على ٨ صفحات (`u5-p72` … `u5-p84`)، صفحة واحدة اتقسمت لبلوكين (ص٧٣). طويلة (`tall`): ٧٢ · ٧٣a · ٧٧ · ٧٨ · ٨٠ · ٨٤. إجمالي صور المادة بعد الوحدات ١–٥: **٥٤**.

## باس الصور — الوحدة ٦ (ص٨٥–١٠٢، `p3u6.pdf` ١٨ ص)
الإزاحة: **مطبوع = صفحة الـPDF + ٨٤** (صفحة ١ = ص٨٥، صفحة ١٨ = ص١٠٢).

| مطبوع | فيها رسومات؟ | الموضع في الداتا (تقديري لحد ما يتأكد) |
|---|---|---|
| ٨٥ | غلاف الوحدة (شجرة/تعلب + بنت بتكتب) | S1 st1 |
| ٨٦ | صورة Before you start (تلميذين بيقروا) | S2 st1 |
| ٨٧ | رسمة Think-Pair-Share (بنتين) | S2 st5 |
| ٨٨ | صورة Before you start (ولد في المكتبة) | S3 st1 |
| ٨٩ | **لأ** (Language in Use + Tips) | — |
| ٩٠ | ٣ رسومات: تلميذين (Before you read) + تعلب/غراب في عمود القصة + شريط أسفل الصفحة | S4 st1 · S4 st2 |
| ٩١ | **لأ** (جداول + Speaking) | — |
| ٩٢ | صورة The School Garden Project (أطفال في الجنينة) | S5 st2 |
| ٩٣ | **لأ** | — |
| ٩٤ | رسمتين: تلميذين (Lesson 5) + بنتين جوّا المحادثة | S6 st1 · S6 st2 |
| ٩٥ | صورة Pass the Microphone (فصل ومدرسة) | S6 st3 |
| ٩٦ | **لأ** (Lesson 6 كتابة) | — |
| ٩٧ | صورة Your task (أطفال ومدرس) | S7 st1 |
| ٩٨ | صورة Assessment Corner (ولد بيكتب) | S8 st1 |
| ٩٩ | صورة Self-Reflection (مدرس وأطفال) | S8 st4 |
| ١٠٠–١٠٢ | **لأ** (Review 2) | — |

**النتيجة:** ١٤ بلوك `img` على ١١ صفحة (ص٨٥ · ٨٦ · ٨٧ · ٨٨ · ٩٠×٣ · ٩٢ · ٩٤×٢ · ٩٥ · ٩٧ · ٩٨ · ٩٩). بلا رسومات: ٨٩ · ٩١ · ٩٣ · ٩٦ · ١٠٠ · ١٠١ · ١٠٢. طويلة (`tall`): ٨٥ · ٨٦ · ٨٨ · ٩٠b · ٩٢ · ٩٥ · ٩٩. إجمالي صور المادة بعد الوحدات ١–٦: **٦٨**.

**صور يتيمة (مش مربوطة بأي بلوك، متلمستش):** `u6-l1-s1.webp` … `u6-l9-s1.webp` (٩ ملفات قديمة بنمط «درس/خطوة» من غير صفحات). تتضاف للستة النهائية مع الـ٥٦ صورة بتاعة الوحدة ٧ وبنك الـ٧٩ سؤال.
