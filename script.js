const quotes = [
  {
    text: 'সফল হতে হলে আগে নিজের উপর বিশ্বাস রাখতে হবে।',
    author: 'স্বামী বিবেকানন্দ',
  },

  {
    text: 'যে নিজের ভাগ্য বদলাতে চায়, সে-ই ইতিহাস গড়ে।',
    author: 'নেপোলিয়ন বোনাপার্ট',
  },

  {
    text: 'কঠোর পরিশ্রম কখনো ব্যর্থ হয় না।',
    author: 'এ পি জে আব্দুল কালাম',
  },

  {
    text: 'আজকের কষ্টই আগামী দিনের শক্তি।',
    author: 'এ পি জে আব্দুল কালাম',
  },

  {
    text: 'ভয়কে জয় করতে পারলেই সফলতা আসে।',
    author: 'নেলসন ম্যান্ডেলা',
  },

  {
    text: 'নিজেকে বদলাতে পারলেই পৃথিবী বদলায়।',
    author: 'মহাত্মা গান্ধী',
  },

  {
    text: 'ছোট ছোট চেষ্টা বড় সফলতা আনে।',
    author: 'রবীন্দ্রনাথ ঠাকুর',
  },

  {
    text: 'সময় ও স্রোত কারো জন্য অপেক্ষা করে না।',
    author: 'চাণক্য',
  },

  {
    text: 'অন্ধকার যত গভীর, আলো তত কাছাকাছি।',
    author: 'হুমায়ূন আহমেদ',
  },

  {
    text: 'স্বপ্ন দেখার সাহস থাকলেই পথ তৈরি হয়।',
    author: 'হুমায়ূন আহমেদ',
  },

  {
    text: 'নিজের কাজে মন দিলে সাফল্য নিশ্চিত।',
    author: 'সক্রেটিস',
  },

  {
    text: 'ভুল থেকেই মানুষ সবচেয়ে বেশি শেখে।',
    author: 'আলবার্ট আইনস্টাইন',
  },

  {
    text: 'পরিশ্রম ভাগ্যের দরজা খুলে দেয়।',
    author: 'চাণক্য',
  },

  {
    text: 'সময় নষ্ট করা মানে জীবন নষ্ট করা।',
    author: 'বেনজামিন ফ্র্যাংকলিন',
  },

  {
    text: 'আত্মবিশ্বাসই মানুষের সবচেয়ে বড় শক্তি।',
    author: 'স্বামী বিবেকানন্দ',
  },

  {
    text: 'যে নিজেকে বিশ্বাস করে, সে কখনো হারে না।',
    author: 'নেপোলিয়ন হিল',
  },

  {
    text: 'কাজ শুরু করলেই অর্ধেক কাজ শেষ।',
    author: 'এরিস্টটল',
  },

  {
    text: 'চেষ্টা করলে অসম্ভব কিছুই নেই।',
    author: 'নেলসন ম্যান্ডেলা',
  },

  {
    text: 'আজ না হলে কাল, শুরু করতেই হবে।',
    author: 'অজানা',
  },

  {
    text: 'প্রতিদিন একটু একটু করে এগোলেই স্বপ্ন পূরণ হয়।',
    author: 'অজানা',
  },
];

// ২০টা সুন্দর color রাখলাম
const colors = [
  '#FF6B6B', // লাল হালকা
  '#6BCB77', // সবুজ
  '#4D96FF', // নীল
  '#FFD93D', // হলুদ
  '#845EC2', // বেগুনি
  '#FF9671', // কমলা
  '#00C9A7', // টারকোয়েজ
  '#F9F871', // হালকা হলুদ
  '#0081CF', // গাঢ় নীল
  '#C34A36', // ব্রাউন
  '#2C73D2', // deep blue
  '#B39CD0', // soft purple
  '#FF8066', // coral
  '#00C2A8', // greenish
  '#FFC75F', // light orange
  '#F3C5FF', // pinkish
  '#D65DB1', // pink
  '#008F7A', // dark green
  '#FF5E78', // rose
  '#4B4453', // dark gray
];

let body = document.body;
let quote = document.querySelector('.quote');
let quoteAuthor = document.querySelector('.quote-author');
let btn = document.querySelector('#btn');
let copyBtn = document.querySelector('#copy-btn');

function DisplayData() {
  let random = Math.floor(Math.random() * 20);

  // Display
  quote.innerHTML = quotes[random].text;
  quoteAuthor.innerHTML = quotes[random].author;

  // Change background.
  body.style.backgroundColor = colors[random];
}

function copy() {
  let fullText = quote.innerText + ' - ' + quoteAuthor.innerText;
  navigator.clipboard.writeText(fullText);
}

btn.addEventListener('click', DisplayData);
copyBtn.addEventListener('click', copy);

DisplayData();
