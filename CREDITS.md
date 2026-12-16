# CREDITS — مكتبات وأكواد خارجية

كل حاجة مستخدمة في الصفحة من برّه، مع الترخيص.

## الخطوط
| الخط | الاستخدام | الترخيص | المصدر |
| --- | --- | --- | --- |
| Cairo | كل النصوص العربية والأرقام | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Cairo |
| Playfair Display | عنوان «Always Stay on Top» فقط | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Playfair+Display |

الملفات مستضافة جوّه الريبو في `assets/fonts/` (woff2) — مفيش أي طلب لسيرفر خارجي وقت التشغيل.
نص الترخيص: https://openfontlicense.org/open-font-license-official-text/

## أيقونات
- `assets/icons3d/*.png` — أيقونات المشروع، مصدرها حزمة الأيقونات اللي المستخدم وفّرها.

## ملاحظة
أي مكتبة أو كود خارجي جديد يتضاف لازم يتسجل هنا قبل ما يتدفع على main.

## قارئ PDF
- PDF.js (pdf.min.js + pdf.worker.min.js + cmaps + standard_fonts) — Mozilla — رخصة Apache 2.0 — https://github.com/mozilla/pdf.js
  - مستضاف جوّه الريبو في `assets/pdfjs/` (مفيش أي طلب لسيرفر خارجي وقت التشغيل).
  - الترخيص: https://www.apache.org/licenses/LICENSE-2.0

## قراءة نص الصور (OCR)
- Tesseract.js v5 (tesseract.min.js) — رخصة Apache 2.0 — https://github.com/naptha/tesseract.js
  - بيتحمّل من CDN وقت الحاجة: `https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js`
  - بيستخدم في «استخراج النص من صورة الواجب»: بيقرا الصورة بالعربي والإنجليزي وبيحط النص في خانة الواجب.
  - الترخيص: https://www.apache.org/licenses/LICENSE-2.0
