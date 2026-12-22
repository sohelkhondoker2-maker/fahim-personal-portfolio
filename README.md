# MD Sohel Khondoker Fahim — Personal Portfolio

React + Vite দিয়ে তৈরি ব্যক্তিগত পোর্টফোলিও ওয়েবসাইট।

## সাইট আপডেট করার নিয়ম

সব লেখা ও তথ্য একটি ফাইলে: [`src/content.js`](src/content.js)

1. GitHub-এ `src/content.js` খুলে পেন্সিল (✏️ Edit) আইকনে চাপুন।
2. উদ্ধৃতি চিহ্নের `"..."` ভেতরের লেখা বদলান। কমা ও বন্ধনী ঠিক রাখুন।
3. **Commit changes** চাপুন।
4. **Actions** ট্যাবে সবুজ টিক এলে ফাইলটি ঠিক আছে। লাল হলে ভুলটি কোথায়, তা সেখানে লেখা থাকবে।

| যা বদলাতে চান | `content.js`-এর অংশ |
|---|---|
| নাম, পদবি, পরিচিতি, মূল ছবি, গুগলে দেখানো বিবরণ | `site` |
| ইমেইল, ফোন, ঠিকানা, সোশ্যাল লিংক | `contact` |
| আমার সম্পর্কে | `about` |
| প্রতিষ্ঠান | `institutions` |
| পুরস্কার ও স্বীকৃতি | `recognition` |
| সংখ্যায় অর্জন | `impact` |
| দক্ষতা | `expertise` |
| প্রকল্প | `projects` |
| প্রযুক্তি | `technologies` |
| পেশাগত যাত্রা | `journey` |
| শিক্ষাগত যোগ্যতা | `education` |
| গ্যালারি | `gallery` |

**নতুন ছবি:** `public/images/` ফোল্ডারে আপলোড করে (WebP বা JPG, সম্ভব হলে ৩০০ KB-এর কম) `gallery`-তে একটি লাইন যোগ করুন।

সেকশনের বড় শিরোনামগুলো `src/main.jsx`-এ এবং রং ও ডিজাইন `src/styles.css`-এ আছে।

## Development

Requires Node.js 22+.

```bash
npm install
npm run dev      # local preview
npm run check    # validate src/content.js
npm run build    # validate + production build into dist/
```

## Deploy (Netlify)

Connect this repository in Netlify; `netlify.toml` already sets the build command and publish directory. Once connected, every commit to `main` publishes automatically. After the first deploy:

- Add the custom domain `fahim.nusaifait.edu.bd`.
- Enable email notifications for the `portfolio-contact` form, then send a test message. The form only works on Netlify.

## Files

- `assets-original/` — original logo and portrait files (not published)
- `fahim-personal-portfolio-final-source.zip` — the original source archive, superseded by this repository
