Voter Information System — JSON Search Offline
===============================================

ব্যবহার:
1. ZIP Extract করে চারটি ফাইল (index.html, sw.js, manifest.webmanifest, icon.svg)
   GitHub repository-র root-এ upload করুন।
2. Settings > Pages > Deploy from a branch > main / root সেট করুন।
3. HTTPS Pages URL Chrome-এ ইন্টারনেটসহ খুলুন। Service Worker cache হওয়ার জন্য
   একবার পুরো লোড হতে দিন; পরে অফলাইনে চালু হবে।
4. অ্যাপ খুলে প্রথমবার ৮+ অক্ষরের পাসওয়ার্ড বানান।
5. JSON আপলোড অংশে voters_result.json নির্বাচন করে আপলোড করুন।
6. সার্চ ফিল্ড বেছে লিখুন। প্রতিটি ফলাফলে কপি ও PDF বাটন পাবেন।
7. PDF বাটনে Android Print dialog খুলবে; Save as PDF বেছে নিন।
   সব ফলাফল PDF করতে "সব ফলাফল PDF" চাপুন।
8. নিয়মিত "এনক্রিপ্টেড ব্যাকআপ" ডাউনলোড করে নিরাপদে রাখুন।

সমর্থিত JSON:
- Root array: [ {...}, {...} ]
- অথবা { "records": [ ... ] } / { "data": [ ... ] }
- আপনার voters_result.json-এর ফিল্ডগুলো: serial_no, voter_no, name,
  father_name, mother_name, occupation, birth_date, gender, ward_no,
  postcode, post_office, address, area_code, upazila, file.

গুরুত্বপূর্ণ:
- JSON ফাইলটি অ্যাপের মধ্যে লোকালি পড়া হয়; সার্ভারে পাঠানো হয় না।
- রেকর্ড IndexedDB-তে পাসওয়ার্ড থেকে তৈরি AES-GCM key দিয়ে এনক্রিপ্ট করে রাখা হয়।
- একই Chrome ও একই HTTPS সাইটে ডেটা থাকবে। অন্য ব্রাউজার/অন্য সাইটে নিজে থেকে যাবে না।
- Chrome Site Data মুছবেন না; মুছে গেলে ডেটা হারাতে পারেন। ব্যাকআপ রাখুন।
- GitHub-এ ভোটার JSON বা ব্যাকআপ ফাইল আপলোড করবেন না।
- PDF তৈরিতে Chrome/Android-এর Print > Save as PDF ব্যবহৃত হয়।
- এটি ব্যক্তিগত ব্যবহারের প্রোটোটাইপ; স্বাধীন নিরাপত্তা অডিট করা হয়নি।
