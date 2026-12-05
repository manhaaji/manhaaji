# تعليمات للـ AI Agent — توليد الصور التوضيحية لمنصة منهجي

The app at https://manhaaji.com/app/ shows a dashed **image slot** in every lesson step that needs an illustration.
Each slot carries the image description. When a file shows up at its path, the slot turns into the image by itself.

## What to do
1. Read `media/needed.json`. `items[]` lists every missing image:
   - `path`: where to save it, e.g. `media/primary/g4/science_g4_t1/u1-l2-s3.webp`
   - `subject`, `grade`, `term`, `unit`, `lesson`, `step`, `lessonTitle`, `stepTitle`
   - `description`: what the step says. The image must explain exactly this.
   - `prompt`: a ready English prompt. You may improve it, but keep the style line.
2. Generate one image per item.
   - Size: **1600×900 (16:9)**, saved as **.webp** (quality ~82, under 250 KB).
   - Style: clean flat vector, the platform's blue palette (#0a5bd8, #12a5f0, #eef5ff), white background.
   - No text or letters inside the image. The lesson already has the text.
   - Scientifically and culturally correct for Egyptian students. No faces of real people.
3. Save every file at its exact `path` in this repository (`manhaaji/manhaaji`) and push.
4. Done. Within about 2 minutes the workflow `.github/workflows/app-catalog.yml` re-indexes `media/`, rewrites `app/media.js` and refreshes `needed.json`. The image then appears in the lesson and in «ركن الوسائط».

## Rules
- Do not touch `data/`, `app/` or any existing file. Only add images under `media/`.
- Work in batches (one subject at a time) and commit with a clear message, e.g. `media: science g4 t1 unit 1 images`.
- Image generation can cost credits. Run only with the owner's explicit approval and the budget he names.
- Do not overwrite an existing image unless asked to replace it.

## Sounds (optional)
- A step's narration can be added as `media/<key>/uN-lN-sN.mp3`.
- The old lesson audio that is missing goes in repo `manhaaji/manhaaji-audio` at the path shown in «ركن الوسائط».
