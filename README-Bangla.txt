Voter Information System — Offline-ready package
=================================================

অফলাইনে চলবে: পাসওয়ার্ড, এনক্রিপ্টেড IndexedDB-তে রেকর্ড সংরক্ষণ, সার্চ,
যাচাই করে রেকর্ড সংরক্ষণ, এনক্রিপ্টেড ব্যাকআপ/রিস্টোর এবং টেক্সট PDF পড়া
(প্রথমবার অনলাইনে PDF.js ক্যাশ হওয়ার পর)।

সীমাবদ্ধতা: স্ক্যান করা ছবি-ভিত্তিক PDF-এর OCR এই সংস্করণে নেই।
প্রথমবার GitHub Pages-এর HTTPS ঠিকানায় ইন্টারনেটসহ খুলতে হবে; Service Worker
অ্যাপ ও PDF.js ক্যাশ করবে। তারপর একই Chrome-এ অফলাইনে ব্যবহার করা যাবে।
Chrome-এর Site storage/Data মুছলে রেকর্ড হারাতে পারেন—নিয়মিত ব্যাকআপ নিন।
ভোটার তথ্য, PDF ও ব্যাকআপ GitHub-এ আপলোড করবেন না।

GitHub Pages (Android):
1. ZIP Extract করুন।
2. index.html, sw.js, manifest.webmanifest, icon.svg repository-র root-এ দিন।
3. Settings → Pages → Deploy from a branch → main / root → Save।
4. HTTPS Pages URL Chrome-এ খুলে সম্পূর্ণ লোড হতে দিন।
5. অনলাইনে থাকা অবস্থায় আরেকবার খুলুন; তারপর Add to Home screen / Install app দিন।
6. Airplane mode চালু করে অ্যাপ খুলে পরীক্ষা করুন।

পুরোনো file:// অ্যাপে ডেটা থাকলে আগে সেটি খুলে পাসওয়ার্ড দিন এবং Backup থেকে
.encrypted .visbackup ফাইল নামান। নতুন HTTPS অ্যাপে একই পাসওয়ার্ড সেট করে
Backup → Restore দিয়ে ফাইলটি আনুন।

নিরাপত্তা: এটি ব্যক্তিগত ব্যবহারের প্রোটোটাইপ; স্বাধীন নিরাপত্তা অডিট হয়নি।
পাসওয়ার্ড ভুলে গেলে ডেটা উদ্ধার করা যাবে না। ব্যাকআপ গোপন রাখুন।
