# إنجليزي ابتدائي ٢ — الترم الثاني (`primary/g2/pri_g2_t2_english`) — بنك الأسئلة

**النمط:** «بنك مقابل المصدر» (قرار الأب ١٢ ديسمبر ٢:٤٥ م). الكتاب ده مالوش خطوات ولا بلوكات في الداتا؛ اللي الطالب بيشوفه = صفحة درس فيها وصف + لينك PDF على Google Drive + فيديو يوتيوب + ٣ تابات نص (مفردات / تلخيص / قواعد)، وبنك أسئلة في `data/primary/g2/pri_g2_t2_english_revision.js` (٤٧٧ عنصر على ٥ وحدات).

## المصدر (اتأكد قبل أي حكم)
الـ٥ لينكات في `units[].pdf` نزّلت واتفتحت: كلها كتاب الوزارة نفسه، وصفحة أول كل ملف فيها عنوان الوحدة وعنوان الدرس وجدول Learning Outcomes:

| الوحدة | عنوان الوحدة في الـPDF | صفحات PDF | أوفست مطبوع |
|---|---|---:|---|
| ١ | Unit 1 Our Environment (Lesson 1 At the Park · 2 Long Vowel Sounds · 3 A Walk in the Park · 4 Keep it Clean) | ١٦ | مطبوع = PDF + ٤ (ص٥–٢٠) |
| ٢ | Unit 2 At the Store (My School Supplies · Long Vowel Sounds · The Stationery Shop · Shopping) | ١٦ | مطبوع = PDF + ٢٠ (ص٢١–٣٦) |
| ٣ | Unit 3 Sports (Sports I Play · Final Blends · Let's Play Together · At the club) | ٢٢ | مطبوع = PDF + ٣٦ (ص٣٧–٥٨) |
| ٤ | Unit 4 Transportation (Means of Transportation · Phonics · Life in the City · Fun City Trip) | ١٨ | مطبوع = PDF + ٥٨ (ص٥٩–٧٦) |
| ٥ | Unit 5 The Pyramids | ٣٥ | مطبوع = PDF + ٧٦ (ص٧٧–١١١) |

## بنية البنك وعدّه
٥ وحدات × ٥ تابات (`mcq` · `tf` · `text` · `Reorder` · `matching`)، كل تاب المفروض ٢٠ عنصر:

| الوحدة | mcq | tf | text | Reorder | matching | الإجمالي |
|---|---:|---:|---:|---:|---:|---:|
| ١ | ٢٠ | ٢٠ | ٢٠ | ٢٠ | ٢٠ | ١٠٠ |
| ٢ | ٢٠ | ٢٠ | ٢٠ | ٢٠ | ٢٠ | ١٠٠ |
| ٣ | ٢٠ | ٢٠ | ٢٠ | ٢٠ | **١٩** | ٩٩ |
| ٤ | ٢٠ | ٢٠ | ٢٠ | ٢٠ | ٢٠ | ١٠٠ |
| ٥ | ٢٠ | ٢٠ | ٢٠ | **١٣** | **٥** | ٧٨ |
| **المجموع** | ١٠٠ | ١٠٠ | ١٠٠ | ٩٣ | ٨٤ | **٤٧٧** |

**نقص عدّ مسجّل (مش بيتصلح بالتخمين):** الوحدة ٣ ناقصة عنصر matching واحد، والوحدة ٥ ناقصة ٧ Reorder و١٥ matching = **٢٢ عنصرًا ناقصًا** عن ٥٠٠.

## فحص آلي على الـ٤٧٧ (بنية بس)
- إجابة mcq مش موجودة في خياراتها: **٠**.
- tf بإجابة غير True/False: **٠**.
- عنصر بلا `exp` (شرح): **٠**.
- matching: عدد المفاتيح مش مطابق لعدد `colA` أو قيمة مش في `colB`: **٠**.
- **٢٨ تكرارًا**: نفس الجملة موجودة في تاب `mcq` وتاب `text` جوه نفس الوحدة (كل الـ٢٨ من نوع mcq↔text). التلميذ بيشوف الجملة مرتين في تابين مختلفين. مسجّل كقرار محتوى (الكتاب عنده تمرين «Circle the correct word» وتمرين «Fill in the blanks» منفصلين بجمل مختلفة).

## تدقيق الإجابات — الوحدة ١ (٦٠ عنصرًا من ٦٠)
راجعت كل عنصر على نص الكتاب نفسه (At the Park · Long Vowel Sounds · A Walk in the Park · Keep it Clean):
- **mcq ٢٠/٢٠ صح** ومطابقة للكتاب (big · green · bench · red · pick · beautiful · bee · honey · game · line · five · gate · kite · cake · clean · bin · grass · pick · grow · river).
- **tf ٢٠/٢٠ صح** (منها «There isn't a bench here.» = True من حوار الدرس ٣، و«The tree is small» = False من «a big tree»).
- **text ٢٠/٢٠ صح**، وكل الكلمات موجودة حرفيًا في نص الكتاب.
- **٠ إجابة غلط · ٠ سؤال مش في الكتاب** في الوحدة ١.
- matching/Reorder الوحدة ١ لسه (يتراجعوا مع بقية الوحدات).

## تدقيق الإجابات — الوحدة ٢ (٦٠/٦٠)
راجعت الستين على نص الكتاب (My School Supplies · Long Vowel Sounds · The Stationery Shop · Shopping): **٢٠ mcq + ٢٠ tf + ٢٠ fill كلهم صح**، وكل جملة ليها أصل في الكتاب (منها «That will be seventy pounds» = رقم الحوار، و«Add -s for plurals» من صندوق Remember، و«The shop owner sells school supplies» من تمرين Read and check). **٠ إجابة غلط · ٠ سؤال مش في الكتاب.**

## تدقيق الإجابات — الوحدة ٤ (٦٠/٦٠)
**٦٠/٦٠ صح.** اللي اتأكد من الكتاب: أسئلة الفهم من نص «Means of Transportation» ومن حوار «Fun City Trip» (النيل · السيرك · المهرّجين · مدينة الملاهي · المول)، وتصنيف person/place/thing من صندوق Language in Use، وأسئلة long vowels وfinal blends من دروس الفونكس. **٠ إجابة غلط · ٠ سؤال مش في الكتاب.**

## إزاحة الصفحات (مقيسة صفحة صفحة من فوتر الـPDF)
| الوحدة | فوتـر PDF ص٢ | مطبوع = PDF + |
|---|---:|---:|
| ١ | ٦ | **٤** |
| ٢ | ٢٢ | **٢٠** |
| ٣ | ٣٨ | **٣٦** |
| ٤ | (ص١ = ٥٩) | **٥٨** |
| ٥ | ٧٨ | **٧٦** |

## تكرار mcq↔text — اتنفذ (قرار الأب ٢:٤٨ م)
اتشال **٢٨ عنصرًا** من تاب `text` (الأصل في `mcq` اتساب)، كلهم نفس الجملة حرفيًا جوه نفس الوحدة. الدليل: قائمة السطور قبل الحذف + الفرق `git diff` = ٢٨ سطرًا محذوفًا بس.

| الوحدة | text قبل | text بعد |
|---|---:|---:|
| ١ | ٢٠ | **٧** |
| ٢ | ٢٠ | **١٧** |
| ٣ | ٢٠ | **١٦** |
| ٤ | ٢٠ | ٢٠ |
| ٥ | ٢٠ | **١٢** |

الجمل المشالة (٢٨): وحدة ١ — «Let's not ..... the flowers» · «The park is .....» · «There is a ..... on the flower» · «Bees make .....» · «I play a .....» · «The ..... is tasty» · «The man opens the .....» · «I draw a straight .....» · «I can fly a .....» · «We can count up to .....» · «We must keep it .....» · «If you see rubbish, ..... it up» · «Let them ..... for everyone». وحدة ٢ — «I want a bag and some ......» · «That will be seventy ......» · «There aren't ..... pencil cases on the table». وحدة ٣ — «I'm playing ..... with my friends» · «The ball is over the ..... in volleyball» · «After tennis, let's go .....» · «We kick the ball into the .....». وحدة ٥ — «We walk in the .....» · «They ride .....» · «It has the body of a .....» · «The Sphinx is very tall and .....» · «The boy ..... his food» · «She ..... her juice» · «My brother ..... with a ball» · «We ..... the day».

**أثر لازم قرار:** تاب `text` بقى رفيع (٧ و١٢ في وحدتين). محتاج بنود بديلة من الكتاب نفسه — مسجّل مع الـ٢٢ الناقصة، متنفذش.

## تدقيق الإجابات — الوحدة ٣ (٦٠/٦٠)
نفس النتيجة: **٦٠/٦٠ صح**. الثلاثة اللي شكيت فيهم («goal» في mcq ٥ وtf ٥، و«We hit the ball into the net» في mcq ٦) اتأكدوا من الدرس ٤ «At the club»: «We kick the ball into the goal. We play basketball. We hit the ball into the net.» — يعني من الكتاب. **٠ إجابة غلط · ٠ سؤال مش في الكتاب.**

## تدقيق الإجابات — الوحدة ٤ (٦٠/٦٠)
**٦٠/٦٠ صح.** اللي اتأكد من الكتاب: أسئلة الفهم من نص «Means of Transportation» ومن حوار «Fun City Trip» (النيل · السيرك · المهرّجين · مدينة الملاهي · المول)، وتصنيف person/place/thing من صندوق Language in Use، وأسئلة long vowels وfinal blends من دروس الفونكس. **٠ إجابة غلط · ٠ سؤال مش في الكتاب.**

## إزاحة الصفحات (مقيسة صفحة صفحة من فوتر الـPDF)
| الوحدة | فوتـر PDF ص٢ | مطبوع = PDF + |
|---|---:|---:|
| ١ | ٦ | **٤** |
| ٢ | ٢٢ | **٢٠** |
| ٣ | ٣٨ | **٣٦** |
| ٤ | (ص١ = ٥٩) | **٥٨** |
| ٥ | ٧٨ | **٧٦** |

## تكرار mcq↔text — اتنفذ (قرار الأب ٢:٤٨ م)
اتشال **٢٨ عنصرًا** من تاب `text` (الأصل في `mcq` اتساب)، كلهم نفس الجملة حرفيًا جوه نفس الوحدة. الدليل: قائمة السطور قبل الحذف + الفرق `git diff` = ٢٨ سطرًا محذوفًا بس.

| الوحدة | text قبل | text بعد |
|---|---:|---:|
| ١ | ٢٠ | **٧** |
| ٢ | ٢٠ | **١٧** |
| ٣ | ٢٠ | **١٦** |
| ٤ | ٢٠ | ٢٠ |
| ٥ | ٢٠ | **١٢** |

الجمل المشالة (٢٨): وحدة ١ — «Let's not ..... the flowers» · «The park is .....» · «There is a ..... on the flower» · «Bees make .....» · «I play a .....» · «The ..... is tasty» · «The man opens the .....» · «I draw a straight .....» · «I can fly a .....» · «We can count up to .....» · «We must keep it .....» · «If you see rubbish, ..... it up» · «Let them ..... for everyone». وحدة ٢ — «I want a bag and some ......» · «That will be seventy ......» · «There aren't ..... pencil cases on the table». وحدة ٣ — «I'm playing ..... with my friends» · «The ball is over the ..... in volleyball» · «After tennis, let's go .....» · «We kick the ball into the .....». وحدة ٥ — «We walk in the .....» · «They ride .....» · «It has the body of a .....» · «The Sphinx is very tall and .....» · «The boy ..... his food» · «She ..... her juice» · «My brother ..... with a ball» · «We ..... the day».

**أثر لازم قرار:** تاب `text` بقى رفيع (٧ و١٢ في وحدتين). محتاج بنود بديلة من الكتاب نفسه — مسجّل مع الـ٢٢ الناقصة، متنفذش.

## التابات النصية (نص التلميذ بيقراه)
٣ تابات لكل وحدة، وكلها **مكتوبة من دماغنا مش منقولة من الكتاب** — فقاعدة «الكتاب حرفيًا» بتنطبق عليها بالحرف (قرار الأب ٢:٤٥ م، بند ٥):

| الوحدة | Vocabulary | Summary / Reading | Grammar |
|---|---:|---:|---:|
| ١ | ٣١ سطرًا | ١٣ | ٢٧ |
| ٢ | ٢١ | ١٣ | ١٦ |
| ٣ | ٢٣ | ٩ | ٢٤ |
| ٤ | ٢٤ | ١٣ | ٢١ |
| ٥ | ٢٩ | ١٣ | ١٨ |

أمثلة على حاجة مش في الكتاب:
- تاب Vocabulary بيضيف سطر **Plural** لكل كلمة (الكتاب بيسرد الكلمة بس: flower · park · grass …) وبيضيف تعريف إنجليزي لكل كلمة (الكتاب مفيهوش تعريفات).
- تاب Summary مبني على قالب **Characters / Setting / Main Event** — القالب ده مش موجود في الكتاب خالص.
- تاب Grammar فيه قواعد وأمثلة؛ بعضها مطابق لصندوق «Language in Use» في الكتاب وبعضها مضاف.

مسجّل كبند شغل جاي: مراجعة الـ١٥ تاب سطرًا بسطر على الكتاب، وأي سطر مش في الكتاب يتشال أو يتصاغ من الكتاب نفسه، وكل تعديل بدليله.

## اللي لسه
- الوحدات ٢–٥: تدقيق الإجابات على الكتاب + أوفست كل وحدة + matching/Reorder للوحدة ١.
- التابات النصية (مفردات/تلخيص/قواعد) لكل وحدة على قاعدة «الكتاب حرفيًا».
- الفيديوهات الخمسة (يوتيوب) — تتفحص مع باس الفيديوهات.

## قرارات محتوى (متنفذش)
1. **٢٢ عنصرًا ناقصًا** في الوحدتين ٣ و٥: تتكتب من الكتاب ولا تتساب؟
2. **٢٨ تكرارًا** mcq↔text: تتبدل بجمل تانية من الكتاب ولا تتساب؟
