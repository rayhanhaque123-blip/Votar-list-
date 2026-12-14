Voter Information System — GitHub Pages Offline Setup

ফাইল:
- index.html: মূল অ্যাপ
- sw.js: অফলাইন ক্যাশ / Service Worker
- manifest.webmanifest: PWA সেটিংস
- icon.svg: অ্যাপ আইকন

GitHub Pages:
1. চারটি ফাইল একই Repository-এর root folder-এ আপলোড করুন।
2. Settings > Pages > Deploy from a branch নির্বাচন করুন।
3. Branch: main, Folder: /(root), Save।
4. তৈরি হওয়া HTTPS লিংকটি Android Chrome-এ অনলাইনে একবার খুলুন।
5. পেজ পুরো লোড হওয়া পর্যন্ত অপেক্ষা করুন; এরপর Chrome থেকে Add to Home screen করতে পারেন।
6. ইন্টারনেট বন্ধ করে পরীক্ষা করুন।

গুরুত্বপূর্ণ:
- প্রথমবার Service Worker ইনস্টল হতে ইন্টারনেট লাগবে।
- অ্যাপের অফলাইন কপি চালাতে একই HTTPS GitHub Pages ঠিকানা ব্যবহার করুন।
- ভোটার JSON ফাইল GitHub-এ আপলোড করবেন না; অ্যাপের ভেতরে নিজে ইমপোর্ট করুন।
- IndexedDB-তে থাকা তথ্য একই ব্রাউজার/ডিভাইসে থাকবে। Chrome-এর site data মুছলে তথ্য হারাতে পারে।
- নিয়মিত ব্যাকআপ রাখুন।
- এটি অ্যাপের ফাইল অফলাইনে চালায়; নতুন তথ্য/ওয়েবসাইট আপডেট পেতে ইন্টারনেট লাগবে।
