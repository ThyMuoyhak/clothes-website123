/* ==========================================================================
   BlueThread — internationalisation (English / Khmer / Chinese)
   Keys are flat dot-paths stored per language. Dynamic content re-renders on
   the "languagechange" event.
   ========================================================================== */
window.App = window.App || {};

(function () {
  "use strict";

  var LANGS = [
    { code: "en", label: "English", short: "EN" },
    { code: "km", label: "ខ្មែរ", short: "KM" },
    { code: "zh", label: "中文", short: "ZH" }
  ];

  var STORAGE_KEY = "bluethread.lang";

  var DICT = {
    en: {
      "meta.home": "BlueThread — Everyday essentials in timeless blue",
      "meta.products": "Shop all products — BlueThread",
      "meta.detail": "Product details — BlueThread",
      "meta.contact": "Contact us — BlueThread",

      "nav.home": "Home",
      "nav.shop": "Shop",
      "nav.contact": "Contact",
      "nav.menu": "Menu",
      "nav.close": "Close",
      "nav.search": "Search",
      "nav.bag": "Shopping bag",
      "nav.language": "Language",

      "announce.text": "Free express shipping on orders over $75",
      "announce.link": "Shop now",

      "common.addToCart": "Add to bag",
      "common.quickAdd": "Quick add",
      "common.viewAll": "View all",
      "common.shopNow": "Shop now",
      "common.new": "New",
      "common.sale": "Sale",
      "common.bestseller": "Bestseller",
      "common.reviews": "reviews",
      "common.styles": "styles",
      "common.oneSize": "One size",
      "common.close": "Close",
      "common.loading": "Loading",
      "common.required": "Required",
      "common.all": "All",
      "detail.wishlistSaved": "Saved for later",

      "badge.new": "New",
      "badge.sale": "Sale",
      "badge.best": "Bestseller",

      "hero.badge": "New season 2026",
      "hero.title1": "Everyday essentials",
      "hero.title2": "in timeless blue.",
      "hero.subtitle": "Thoughtfully made clothing for work, weekends and everything between. Organic fabrics, honest pricing and fits you will keep reaching for.",
      "hero.cta1": "Shop the collection",
      "hero.cta2": "Explore new arrivals",
      "hero.stat1": "120+",
      "hero.stat1label": "Everyday styles",
      "hero.stat2": "40k",
      "hero.stat2label": "Happy customers",
      "hero.stat3": "4.9/5",
      "hero.stat3label": "Average rating",
      "hero.shipTitle": "Free shipping",
      "hero.shipDesc": "On orders over $75",
      "hero.returnTitle": "30-day returns",
      "hero.returnDesc": "No questions asked",

      "benefits.1.title": "Free express shipping",
      "benefits.1.desc": "Delivered in 2–4 business days.",
      "benefits.2.title": "30-day returns",
      "benefits.2.desc": "Changed your mind? Return it easily.",
      "benefits.3.title": "Secure checkout",
      "benefits.3.desc": "Encrypted payments, every time.",
      "benefits.4.title": "Real human support",
      "benefits.4.desc": "We reply within 24 hours.",

      "cat.eyebrow": "Shop by category",
      "cat.title": "Find your everyday fit",
      "cat.subtitle": "Four edits, one wardrobe. Start with the pieces you will wear on repeat.",
      "cat.women": "Women",
      "cat.men": "Men",
      "cat.outerwear": "Outerwear",
      "cat.accessories": "Accessories",

      "arrivals.eyebrow": "Just landed",
      "arrivals.title": "New arrivals",
      "arrivals.subtitle": "Fresh cuts and seasonal colours, ready for your next rotation.",
      "best.eyebrow": "Customer favourites",
      "best.title": "Bestsellers this month",
      "best.subtitle": "The pieces our community keeps coming back for.",

      "banner.eyebrow": "The capsule edit",
      "banner.title": "Build a wardrobe that works harder",
      "banner.desc": "Mix, match and layer 12 essential pieces into more than 40 looks. Fewer, better things.",
      "banner.cta": "Shop the capsule",
      "banner.note": "Free shipping over $75 · 30-day returns",

      "values.eyebrow": "Why BlueThread",
      "values.title": "Clean design, considered details",
      "values.subtitle": "Good clothing should feel good to buy, wear and keep.",
      "values.1.title": "Responsible fabrics",
      "values.1.desc": "Organic cotton, recycled denim and low-impact dyes.",
      "values.2.title": "Fair production",
      "values.2.desc": "Made in audited factories with fair wages.",
      "values.3.title": "Designed to last",
      "values.3.desc": "Reinforced seams and quality checks on every piece.",

      "testi.eyebrow": "Loved by 40,000+ customers",
      "testi.title": "What people are saying",
      "testi.subtitle": "Real reviews from people who bought and kept wearing.",
      "testi.1.text": "The hoodie is the softest thing I own. I have washed it 20 times and it still looks new.",
      "testi.1.name": "Sokha M.",
      "testi.1.role": "Phnom Penh",
      "testi.2.text": "Finally a brand where the fit matches the size guide. Delivery took two days.",
      "testi.2.name": "Daniel R.",
      "testi.2.role": "Singapore",
      "testi.3.text": "The denim jacket is beautifully made. It is now the piece I reach for every day.",
      "testi.3.name": "Linh T.",
      "testi.3.role": "Ho Chi Minh City",

      "news.title": "Get 10% off your first order",
      "news.desc": "Join the BlueThread list for early access to drops, restocks and member-only offers.",
      "news.placeholder": "Your email address",
      "news.cta": "Subscribe",
      "news.success": "You are on the list. Check your inbox for your 10% code.",
      "news.error": "Please enter a valid email address.",
      "news.privacy": "No spam. Unsubscribe whenever you want.",

      "shop.eyebrow": "The collection",
      "shop.title": "All products",
      "shop.subtitle": "Twelve essentials, endless combinations. Filter by category, size and price.",
      "shop.search": "Search products",
      "shop.filters": "Filters",
      "shop.clear": "Clear all",
      "shop.category": "Category",
      "shop.size": "Size",
      "shop.price": "Price",
      "shop.maxPrice": "Maximum price",
      "shop.sort": "Sort by",
      "shop.sort.featured": "Featured",
      "shop.sort.priceAsc": "Price: low to high",
      "shop.sort.priceDesc": "Price: high to low",
      "shop.sort.newest": "Newest",
      "shop.sort.rating": "Top rated",
      "shop.showing": "Showing {shown} of {total} products",
      "shop.noResults": "No products found",
      "shop.noResultsDesc": "Try removing a filter or searching for something else.",
      "shop.reset": "Reset filters",
      "shop.loadMore": "Load more",
      "shop.allShown": "All products loaded",
      "shop.apply": "Show {count} products",
      "shop.active": "{count} filters",

      "detail.inStock": "In stock",
      "detail.sku": "SKU",
      "detail.color": "Colour",
      "detail.size": "Size",
      "detail.sizeGuide": "Size guide",
      "detail.quantity": "Quantity",
      "detail.addToCart": "Add to bag",
      "detail.wishlist": "Save for later",
      "detail.bulletsTitle": "Highlights",
      "detail.tabDesc": "Description",
      "detail.tabDetails": "Materials & care",
      "detail.tabShipping": "Shipping & returns",
      "detail.care": "Machine wash cold with similar colours. Do not bleach. Tumble dry low. Warm iron if needed.",
      "detail.shipping": "Free express shipping on orders over $75. Standard delivery takes 2–4 business days and express takes 1–2 business days. Returns are free within 30 days of delivery.",
      "detail.delivery1Title": "Free shipping over $75",
      "detail.delivery1Desc": "Orders ship within 24 hours.",
      "detail.delivery2Title": "30-day returns",
      "detail.delivery2Desc": "Free returns and exchanges.",
      "detail.delivery3Title": "Secure payment",
      "detail.delivery3Desc": "All major cards accepted.",
      "detail.relatedEyebrow": "Complete the look",
      "detail.relatedTitle": "You may also like",
      "detail.relatedSubtitle": "Pairs well with your selection.",
      "detail.reviews": "{count} reviews",
      "detail.notFound": "Product not found",
      "detail.notFoundDesc": "The product you are looking for is not available.",
      "detail.backToShop": "Back to shop",
      "detail.sizeGuideTitle": "Size guide",
      "detail.sizeGuideNote": "Measurements in centimetres. Between sizes? Size up for a relaxed fit.",
      "detail.colSize": "Size",
      "detail.colChest": "Chest",
      "detail.colWaist": "Waist",
      "detail.colLength": "Length",
      "detail.close": "Close",

      "contact.eyebrow": "Contact",
      "contact.title": "Let's talk",
      "contact.subtitle": "Questions about sizing, orders or returns? Our team is here to help every day.",
      "contact.address.title": "Visit our studio",
      "contact.address.value": "No. 42, Street 240, Phnom Penh 12207, Cambodia",
      "contact.phone.title": "Call us",
      "contact.phone.value": "+855 23 456 789",
      "contact.email.title": "Email us",
      "contact.email.value": "hello@bluethread.com",
      "contact.hours.title": "Opening hours",
      "contact.hours.value": "Mon – Sat, 9:00 – 18:00",
      "contact.form.title": "Send us a message",
      "contact.form.subtitle": "Fill in the form and we will reply within 24 hours.",
      "contact.form.name": "Full name",
      "contact.form.email": "Email address",
      "contact.form.subject": "Subject",
      "contact.form.message": "Message",
      "contact.form.namePh": "Your name",
      "contact.form.emailPh": "you@example.com",
      "contact.form.subjectPh": "How can we help?",
      "contact.form.messagePh": "Write your message here...",
      "contact.form.send": "Send message",
      "contact.form.success": "Thanks for reaching out. We will reply within 24 hours.",
      "contact.form.errorRequired": "Please fill in all fields.",
      "contact.form.errorEmail": "Please enter a valid email address.",
      "contact.faq.title": "Frequently asked questions",
      "contact.faq.subtitle": "Quick answers to the questions we hear most.",
      "contact.faq.q1": "How long does delivery take?",
      "contact.faq.a1": "Standard delivery takes 2–4 business days. Express delivery arrives in 1–2 business days and is free on orders over $75.",
      "contact.faq.q2": "What is your return policy?",
      "contact.faq.a2": "You can return any unworn item within 30 days of delivery for a full refund. Returns are free in Cambodia.",
      "contact.faq.q3": "How do I choose the right size?",
      "contact.faq.a3": "Every product page has a size guide with chest, waist and length measurements. Our pieces are cut for a relaxed fit, so size down for a closer fit.",
      "contact.faq.q4": "Do you ship internationally?",
      "contact.faq.a4": "Yes. We ship to most countries in Asia and worldwide. Shipping costs are calculated at checkout.",
      "contact.chat.title": "Need a quick answer?",
      "contact.chat.desc": "Message us on Telegram and we will get back to you during opening hours.",
      "contact.chat.cta": "Chat on Telegram",

      "cart.title": "Your bag",
      "cart.empty": "Your bag is empty",
      "cart.emptyDesc": "Add a few essentials and they will show up here.",
      "cart.continue": "Continue shopping",
      "cart.subtotal": "Subtotal",
      "cart.checkout": "Checkout",
      "cart.note": "Taxes and shipping calculated at checkout.",
      "cart.freeProgress": "You are {amount} away from free shipping",
      "cart.freeDone": "You unlocked free shipping",
      "cart.remove": "Remove",
      "cart.demo": "This is a demo store. No payment will be taken.",
      "cart.added": "Added to your bag",
      "cart.removed": "Removed from your bag",
      "cart.itemCount": "{count} items",

      "footer.about": "Modern essentials in considered fabrics, made to be worn every day.",
      "footer.shop": "Shop",
      "footer.help": "Help",
      "footer.company": "Company",
      "footer.newArrivals": "New arrivals",
      "footer.women": "Women",
      "footer.men": "Men",
      "footer.accessories": "Accessories",
      "footer.contactUs": "Contact us",
      "footer.shipping": "Shipping & returns",
      "footer.sizeGuide": "Size guide",
      "footer.track": "Track order",
      "footer.story": "Our story",
      "footer.sustainability": "Sustainability",
      "footer.stores": "Stores",
      "footer.careers": "Careers",
      "footer.follow": "Follow us",
      "footer.rights": "All rights reserved.",
      "footer.payments": "Secure payments",

      "size.one": "One size",

      "bullet.organic": "Organic cotton with a soft hand feel",
      "bullet.relaxedFit": "Relaxed fit with dropped shoulders",
      "bullet.care": "Machine wash cold, line dry",
      "bullet.fleece": "Brushed inner fleece for warmth",
      "bullet.ribTrim": "Ribbed cuffs and hem hold their shape",
      "bullet.denim": "Mid-weight denim with a soft hand feel",
      "bullet.metalButtons": "Metal shank buttons and chest pockets",
      "bullet.linen": "Breathable linen-cotton blend",
      "bullet.campCollar": "Classic camp collar and side vents",
      "bullet.knit": "Chunky rib knit that softens with wear",
      "bullet.stretch": "Comfort stretch with shape retention",
      "bullet.bias": "Bias-cut satin with a fluid drape",
      "bullet.lined": "Fully lined bodice and skirt",
      "bullet.pique": "Breathable cotton pique",
      "bullet.collar": "Ribbed collar that keeps its shape",
      "bullet.canvas": "Heavyweight cotton canvas",
      "bullet.reinforced": "Reinforced handles and internal pocket",
      "bullet.cap": "Six-panel cotton twill with a curved brim",
      "bullet.adjustable": "Adjustable metal strap, one size",
      "bullet.twill": "Garment-washed cotton twill",
      "bullet.pockets": "Slant pockets and a clean finish",
      "bullet.unstructured": "Unstructured shoulder with full lining",
      "bullet.ethically": "Ethically made in an audited factory"
    },

    km: {
      "meta.home": "BlueThread — សម្លៀកបំពាក់ប្រចាំថ្ងៃក្នុងពណ៌ខៀវអស់កល្ប",
      "meta.products": "ទំនិញទាំងអស់ — BlueThread",
      "meta.detail": "ព័ត៌មានលម្អិតផលិតផល — BlueThread",
      "meta.contact": "ទំនាក់ទំនងយើង — BlueThread",

      "nav.home": "ទំព័រដើម",
      "nav.shop": "ហាង",
      "nav.contact": "ទំនាក់ទំនង",
      "nav.menu": "ម៉ឺនុយ",
      "nav.close": "បិទ",
      "nav.search": "ស្វែងរក",
      "nav.bag": "កាបូបទិញទំនិញ",
      "nav.language": "ភាសា",

      "announce.text": "ដឹកជញ្ជូនឥតគិតថ្លៃ សម្រាប់ការបញ្ជាទិញលើសពី $75",
      "announce.link": "ទិញឥឡូវ",

      "common.addToCart": "ដាក់ក្នុងកាបូប",
      "common.quickAdd": "ដាក់ក្នុងកាបូប",
      "common.viewAll": "មើលទាំងអស់",
      "common.shopNow": "ទិញឥឡូវ",
      "common.new": "ថ្មី",
      "common.sale": "បញ្ចុះតម្លៃ",
      "common.bestseller": "លក់ដាច់",
      "common.reviews": "ការវាយតម្លៃ",
      "common.styles": "ម៉ូដ",
      "common.oneSize": "ទំហំតែមួយ",
      "common.close": "បិទ",
      "common.loading": "កំពុងផ្ទុក",
      "common.required": "ត្រូវបំពេញ",
      "common.all": "ទាំងអស់",
      "detail.wishlistSaved": "បានរក្សាទុកមុន",

      "badge.new": "ថ្មី",
      "badge.sale": "បញ្ចុះតម្លៃ",
      "badge.best": "លក់ដាច់",

      "hero.badge": "រដូវកាលថ្មី 2026",
      "hero.title1": "សម្លៀកបំពាក់ប្រចាំថ្ងៃ",
      "hero.title2": "ក្នុងពណ៌ខៀវអស់កល្ប",
      "hero.subtitle": "សម្លៀកបំពាក់ដែលរចនាយ៉ាងយកចិត្តទុកដាក់ សម្រាប់ពេលធ្វើការ ចុងសប្តាហ៍ និងគ្រប់ឱកាស។ ក្រណាត់សរីរាង្គ តម្លៃសមរម្យ និងទម្រង់ដែលអ្នកនឹងស្រលាញ់ពាក់រាល់ថ្ងៃ។",
      "hero.cta1": "ទិញបណ្តុំសម្លៀកបំពាក់",
      "hero.cta2": "មើលទំនិញថ្មី",
      "hero.stat1": "120+",
      "hero.stat1label": "ម៉ូដប្រចាំថ្ងៃ",
      "hero.stat2": "40k",
      "hero.stat2label": "អតិថិជនពេញចិត្ត",
      "hero.stat3": "4.9/5",
      "hero.stat3label": "ការវាយតម្លៃមធ្យម",
      "hero.shipTitle": "ដឹកជញ្ជូនឥតគិតថ្លៃ",
      "hero.shipDesc": "សម្រាប់ការបញ្ជាទិញលើសពី $75",
      "hero.returnTitle": "ប្តូរវិញបាន 30 ថ្ងៃ",
      "hero.returnDesc": "គ្មានសំណួរអ្វីទេ",

      "benefits.1.title": "ដឹកជញ្ជូនឥតគិតថ្លៃ",
      "benefits.1.desc": "ដល់ដៃក្នុងរយៈពេល 2–4 ថ្ងៃធ្វើការ។",
      "benefits.2.title": "ប្តូរវិញបាន 30 ថ្ងៃ",
      "benefits.2.desc": "ប្តូរចិត្ត? ប្តូរវិញបានយ៉ាងងាយ។",
      "benefits.3.title": "ការទូទាត់មានសុវត្ថិភាព",
      "benefits.3.desc": "ការទូទាត់ត្រូវបានអ៊ិនគ្រីបរាល់ពេល។",
      "benefits.4.title": "ជំនួយពីមនុស្សពិត",
      "benefits.4.desc": "យើងឆ្លើយតបក្នុងរយៈពេល 24 ម៉ោង។",

      "cat.eyebrow": "ទិញតាមប្រភេទ",
      "cat.title": "រកឃើញទម្រង់ប្រចាំថ្ងៃរបស់អ្នក",
      "cat.subtitle": "បួនបណ្តុំ សម្រាប់តុដេកតែមួយ។ ចាប់ផ្តើមជាមួយអ្វីដែលអ្នកនឹងពាក់ម្តងហើយម្តងទៀត។",
      "cat.women": "ស្ត្រី",
      "cat.men": "បុរស",
      "cat.outerwear": "អាវក្រៅ",
      "cat.accessories": "គ្រឿងបន្ថែម",

      "arrivals.eyebrow": "ទើបមកដល់",
      "arrivals.title": "ទំនិញថ្មី",
      "arrivals.subtitle": "ការកាត់ថ្មីៗ និងពណ៌តាមរដូវ ត្រៀមរួចសម្រាប់អ្នក។",
      "best.eyebrow": "ពេញនិយមដោយអតិថិជន",
      "best.title": "ទំនិញលក់ដាច់ខែនេះ",
      "best.subtitle": "អ្វីដែលអតិថិជនយើងតែងតែត្រឡប់មកទិញម្តងទៀត។",

      "banner.eyebrow": "បណ្តុំសំខាន់",
      "banner.title": "បង្កើតតុដេកដែលដំណើរការប្រសើរជាងមុន",
      "banner.desc": "លាយ ផ្គូផ្គង និងស្លៀក 12 មុខទំនិញសំខាន់ៗ ទៅជារូបរាងជាង 40។ តិចជាង តែប្រសើរជាង។",
      "banner.cta": "ទិញបណ្តុំនេះ",
      "banner.note": "ដឹកជញ្ជូនឥតគិតថ្លៃលើសពី $75 · ប្តូរវិញបាន 30 ថ្ងៃ",

      "values.eyebrow": "ហេតុអ្វី BlueThread",
      "values.title": "ការរចនាស្អាត លម្អិតយកចិត្តទុកដាក់",
      "values.subtitle": "សម្លៀកបំពាក់ល្អ គួរតែល្អទាំងពេលទិញ ពេលពាក់ និងពេលរក្សាទុក។",
      "values.1.title": "ក្រណាត់ទទួលខុសត្រូវ",
      "values.1.desc": "កប្បាសសរីរាង្គ ហ្សីនកែច្នៃ និងពណ៌ដែលមិនប៉ះពាល់បរិស្ថាន។",
      "values.2.title": "ផលិតកម្មយុត្តិធម៌",
      "values.2.desc": "ផលិតនៅរោងចក្រដែលត្រួតពិនិត្យ ជាមួយប្រាក់ឈ្នួលយុត្តិធម៌។",
      "values.3.title": "រចនាដើម្បីប្រើបានយូរ",
      "values.3.desc": "ដេរបន្ថែម និងពិនិត្យគុណភាពលើគ្រប់ផលិតផល។",

      "testi.eyebrow": "ពេញនិយមដោយអតិថិជនជាង 40,000",
      "testi.title": "អ្វីដែលអតិថិជននិយាយ",
      "testi.subtitle": "ការវាយតម្លៃពិតពីអ្នកដែលបានទិញ និងពាក់ជាប់។",
      "testi.1.text": "អាវដៃវែងនេះជាអាវដែលទន់បំផុតក្នុងខ្លួនខ្ញុំ។ ខ្ញុំបោក 20 ដងហើយ តែវានៅដូចថ្មី។",
      "testi.1.name": "Sokha M.",
      "testi.1.role": "ភ្នំពេញ",
      "testi.2.text": "ទីបំផុតម៉ាកដែលទម្រង់ត្រូវនឹងការណែនាំទំហំ។ ការដឹកជញ្ជូនយកពេលត្រឹមពីរថ្ងៃ។",
      "testi.2.name": "Daniel R.",
      "testi.2.role": "សិង្ហបុរី",
      "testi.3.text": "អាវហ្សីនធ្វើឡើងយ៉ាងស្អាត។ ឥឡូវនេះវាជាអាវដែលខ្ញុំពាក់រាល់ថ្ងៃ។",
      "testi.3.name": "Linh T.",
      "testi.3.role": "ទីក្រុងហូជីមិញ",

      "news.title": "ទទួលបានបញ្ចុះតម្លៃ 10% សម្រាប់ការបញ្ជាទិញដំបូង",
      "news.desc": "ចូលរួមបញ្ជី BlueThread ដើម្បីទទួលបានការចូលមើលមុន និងការផ្តល់ជូនពិសេស។",
      "news.placeholder": "អាសយដ្ឋានអ៊ីមែលរបស់អ្នក",
      "news.cta": "ចុះឈ្មោះ",
      "news.success": "អ្នកបានចុះឈ្មោះរួចហើយ។ សូមពិនិត្យអ៊ីមែលសម្រាប់កូដ 10%។",
      "news.error": "សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលត្រឹមត្រូវ។",
      "news.privacy": "គ្មានសារឥតបានការ។ អាចឈប់ជាវបានគ្រប់ពេល។",

      "shop.eyebrow": "បណ្តុំទំនិញ",
      "shop.title": "ទំនិញទាំងអស់",
      "shop.subtitle": "ម៉ូដសំខាន់ 12 មុខ ជាមួយការផ្គូផ្គងគ្មានដែនកំណត់។ ត្រងតាមប្រភេទ ទំហំ និងតម្លៃ។",
      "shop.search": "ស្វែងរកទំនិញ",
      "shop.filters": "តម្រង",
      "shop.clear": "លុបទាំងអស់",
      "shop.category": "ប្រភេទ",
      "shop.size": "ទំហំ",
      "shop.price": "តម្លៃ",
      "shop.maxPrice": "តម្លៃអតិបរមា",
      "shop.sort": "តម្រៀបតាម",
      "shop.sort.featured": "ណែនាំ",
      "shop.sort.priceAsc": "តម្លៃ៖ ទាបទៅខ្ពស់",
      "shop.sort.priceDesc": "តម្លៃ៖ ខ្ពស់ទៅទាប",
      "shop.sort.newest": "ថ្មីបំផុត",
      "shop.sort.rating": "វាយតម្លៃខ្ពស់",
      "shop.showing": "បង្ហាញ {shown} ក្នុងចំណោម {total} ទំនិញ",
      "shop.noResults": "រកមិនឃើញទំនិញ",
      "shop.noResultsDesc": "សូមសាកលុបតម្រង ឬស្វែងរកអ្វីផ្សេង។",
      "shop.reset": "កំណត់តម្រងឡើងវិញ",
      "shop.loadMore": "បង្ហាញបន្ថែម",
      "shop.allShown": "បង្ហាញទំនិញទាំងអស់រួចហើយ",
      "shop.apply": "បង្ហាញ {count} ទំនិញ",
      "shop.active": "តម្រង {count}",

      "detail.inStock": "មាននៅក្នុងស្តុក",
      "detail.sku": "លេខកូដ",
      "detail.color": "ពណ៌",
      "detail.size": "ទំហំ",
      "detail.sizeGuide": "ការណែនាំទំហំ",
      "detail.quantity": "ចំនួន",
      "detail.addToCart": "ដាក់ក្នុងកាបូប",
      "detail.wishlist": "រក្សាទុកមុន",
      "detail.bulletsTitle": "លក្ខណៈពិសេស",
      "detail.tabDesc": "ការពិពណ៌នា",
      "detail.tabDetails": "សម្ភារ និងការថែទាំ",
      "detail.tabShipping": "ការដឹកជញ្ជូន និងការប្តូរវិញ",
      "detail.care": "បោកដោយទឹកត្រជាក់ជាមួយសម្លៀកបំពាក់ពណ៌ស្រដៀង។ កុំប្រើសារធាតុធ្វើឱ្យស។ សម្ងួតក្នុងម៉ាស៊ីនកម្រិតទាប។ អាចអ៊ុតកម្រិតក្តៅបន្តិចបើចាំបាច់។",
      "detail.shipping": "ដឹកជញ្ជូនឥតគិតថ្លៃលើសពី $75។ ការដឹកជញ្ជូនធម្មតាយកពេល 2–4 ថ្ងៃធ្វើការ និងប្រញាប់ 1–2 ថ្ងៃ។ ការប្តូរវិញឥតគិតថ្លៃក្នុងរយៈពេល 30 ថ្ងៃ។",
      "detail.delivery1Title": "ដឹកជញ្ជូនឥតគិតថ្លៃលើសពី $75",
      "detail.delivery1Desc": "បញ្ជាទិញចេញក្នុងរយៈពេល 24 ម៉ោង។",
      "detail.delivery2Title": "ប្តូរវិញបាន 30 ថ្ងៃ",
      "detail.delivery2Desc": "ប្តូរ និងសងវិញឥតគិតថ្លៃ។",
      "detail.delivery3Title": "ការទូទាត់មានសុវត្ថិភាព",
      "detail.delivery3Desc": "ទទួលយកកាតធំៗទាំងអស់។",
      "detail.relatedEyebrow": "បំពេញរូបរាង",
      "detail.relatedTitle": "អ្នកប្រហែលជាចូលចិត្ត",
      "detail.relatedSubtitle": "ផ្គូផ្គងបានល្អជាមួយជម្រើសរបស់អ្នក។",
      "detail.reviews": "ការវាយតម្លៃ {count}",
      "detail.notFound": "រកមិនឃើញផលិតផល",
      "detail.notFoundDesc": "ផលិតផលដែលអ្នកកំពុងរកមិនមានទេ។",
      "detail.backToShop": "ត្រឡប់ទៅហាងវិញ",
      "detail.sizeGuideTitle": "ការណែនាំទំហំ",
      "detail.sizeGuideNote": "រង្វាស់ជាសង់ទីម៉ែត្រ។ បើនៅចន្លោះទំហំ សូមជ្រើសទំហំធំជាងសម្រាប់ទម្រង់ធូរស្រាល។",
      "detail.colSize": "ទំហំ",
      "detail.colChest": "ទ្រូង",
      "detail.colWaist": "ចង្កេះ",
      "detail.colLength": "ប្រវែង",
      "detail.close": "បិទ",

      "contact.eyebrow": "ទំនាក់ទំនង",
      "contact.title": "តោះនិយាយគ្នា",
      "contact.subtitle": "សំណួរអំពីទំហំ ការបញ្ជាទិញ ឬការប្តូរវិញ? ក្រុមការងារយើងរង់ចាំជួយរាល់ថ្ងៃ។",
      "contact.address.title": "មកកាន់ស្ទូឌីយោយើង",
      "contact.address.value": "លេខ 42, ផ្លូវ 240, ភ្នំពេញ 12207, កម្ពុជា",
      "contact.phone.title": "ទូរស័ព្ទមកយើង",
      "contact.phone.value": "+855 23 456 789",
      "contact.email.title": "ផ្ញើអ៊ីមែលមកយើង",
      "contact.email.value": "hello@bluethread.com",
      "contact.hours.title": "ម៉ោងបើកដំណើរការ",
      "contact.hours.value": "ចន្ទ – សៅរ៍, 9:00 – 18:00",
      "contact.form.title": "ផ្ញើសារមកយើង",
      "contact.form.subtitle": "បំពេញទម្រង់ខាងក្រោម ហើយយើងនឹងឆ្លើយតបក្នុងរយៈពេល 24 ម៉ោង។",
      "contact.form.name": "ឈ្មោះពេញ",
      "contact.form.email": "អាសយដ្ឋានអ៊ីមែល",
      "contact.form.subject": "ចំណងជើង",
      "contact.form.message": "សារ",
      "contact.form.namePh": "ឈ្មោះរបស់អ្នក",
      "contact.form.emailPh": "you@example.com",
      "contact.form.subjectPh": "តើយើងអាចជួយអ្វីបាន?",
      "contact.form.messagePh": "សរសេរសាររបស់អ្នកនៅទីនេះ...",
      "contact.form.send": "ផ្ញើសារ",
      "contact.form.success": "អរគុណសម្រាប់ការទាក់ទង។ យើងនឹងឆ្លើយតបក្នុងរយៈពេល 24 ម៉ោង។",
      "contact.form.errorRequired": "សូមបំពេញចន្លោះទាំងអស់។",
      "contact.form.errorEmail": "សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលត្រឹមត្រូវ។",
      "contact.faq.title": "សំណួរដែលសួរញឹកញាប់",
      "contact.faq.subtitle": "ចម្លើយរហ័សចំពោះសំណួរដែលយើងទទួលបានច្រើនបំផុត។",
      "contact.faq.q1": "ការដឹកជញ្ជូនយកពេលប៉ុន្មាន?",
      "contact.faq.a1": "ការដឹកជញ្ជូនធម្មតាយកពេល 2–4 ថ្ងៃធ្វើការ។ ការដឹកជញ្ជូនប្រញាប់យកពេល 1–2 ថ្ងៃ និងឥតគិតថ្លៃលើសពី $75។",
      "contact.faq.q2": "គោលការណ៍ប្តូរវិញរបស់អ្នកជាអ្វី?",
      "contact.faq.a2": "អ្នកអាចប្តូរទំនិញដែលមិនបានពាក់ ក្នុងរយៈពេល 30 ថ្ងៃ ដើម្បីទទួលប្រាក់វិញពេញលេញ។ ការប្តូរវិញឥតគិតថ្លៃនៅក្នុងប្រទេសកម្ពុជា។",
      "contact.faq.q3": "តើខ្ញុំជ្រើសទំហំត្រូវដោយរបៀបណា?",
      "contact.faq.a3": "គ្រប់ទំព័រផលិតផលមានការណែនាំទំហំ ជាមួយរង្វាស់ទ្រូង ចង្កេះ និងប្រវែង។ សម្លៀកបំពាក់របស់យើងកាត់ទម្រង់ធូរស្រាល ដូច្នេះជ្រើសទំហំតូចជាងសម្រាប់ទម្រង់ជិតខ្លួន។",
      "contact.faq.q4": "តើអ្នកដឹកជញ្ជូនទៅក្រៅប្រទេសទេ?",
      "contact.faq.a4": "បាទ/ចាស។ យើងដឹកជញ្ជូនទៅប្រទេសភាគច្រើននៅអាស៊ី និងជុំវិញពិភពលោក។ តម្លៃដឹកជញ្ជូនគណនានៅពេលទូទាត់។",
      "contact.chat.title": "ត្រូវការចម្លើយរហ័ស?",
      "contact.chat.desc": "ផ្ញើសារមកយើងតាម Telegram ហើយយើងនឹងឆ្លើយតបក្នុងម៉ោងធ្វើការ។",
      "contact.chat.cta": "ជជែកតាម Telegram",

      "cart.title": "កាបូបរបស់អ្នក",
      "cart.empty": "កាបូបរបស់អ្នកទទេ",
      "cart.emptyDesc": "បន្ថែមទំនិញពីហាង ហើយវានឹងបង្ហាញនៅទីនេះ។",
      "cart.continue": "បន្តទិញទំនិញ",
      "cart.subtotal": "សរុបរង",
      "cart.checkout": "ទូទាត់",
      "cart.note": "ពន្ធ និងការដឹកជញ្ជូនគណនានៅពេលទូទាត់។",
      "cart.freeProgress": "អ្នកនៅខ្វះ {amount} ដើម្បីទទួលបានការដឹកជញ្ជូនឥតគិតថ្លៃ",
      "cart.freeDone": "អ្នកទទួលបានការដឹកជញ្ជូនឥតគិតថ្លៃហើយ",
      "cart.remove": "លុប",
      "cart.demo": "នេះជាហាងសាកល្បង។ គ្មានការកាត់ប្រាក់ទេ។",
      "cart.added": "បានដាក់ក្នុងកាបូប",
      "cart.removed": "បានលុបចេញពីកាបូប",
      "cart.itemCount": "{count} មុខ",

      "footer.about": "សម្លៀកបំពាក់សម័យទំនើប ធ្វើពីក្រណាត់ដែលបានជ្រើសរើស ដើម្បីពាក់រាល់ថ្ងៃ។",
      "footer.shop": "ហាង",
      "footer.help": "ជំនួយ",
      "footer.company": "ក្រុមហ៊ុន",
      "footer.newArrivals": "ទំនិញថ្មី",
      "footer.women": "ស្ត្រី",
      "footer.men": "បុរស",
      "footer.accessories": "គ្រឿងបន្ថែម",
      "footer.contactUs": "ទាក់ទងយើង",
      "footer.shipping": "ការដឹកជញ្ជូន និងការប្តូរវិញ",
      "footer.sizeGuide": "ការណែនាំទំហំ",
      "footer.track": "តាមដានការបញ្ជាទិញ",
      "footer.story": "រឿងរ៉ាវយើង",
      "footer.sustainability": "ចីរភាព",
      "footer.stores": "ហាង",
      "footer.careers": "ការងារ",
      "footer.follow": "តាមដានយើង",
      "footer.rights": "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
      "footer.payments": "ការទូទាត់មានសុវត្ថិភាព",

      "size.one": "ទំហំតែមួយ",

      "bullet.organic": "កប្បាសសរីរាង្គទន់ល្មើស",
      "bullet.relaxedFit": "ទម្រង់ធូរស្រាល ជាមួយស្មាទម្លាក់",
      "bullet.care": "បោកទឹកត្រជាក់ ហើយសម្ងួតតាមខ្យល់",
      "bullet.fleece": "ហ្វ្លីសខាងក្នុងទន់ រក្សាកំដៅ",
      "bullet.ribTrim": "ជាយប៉ាក់ និងដៃអាវរក្សាទម្រង់",
      "bullet.denim": "ហ្សីនកម្រាស់មធ្យម ទន់ល្មើស",
      "bullet.metalButtons": "ប៊ូតុងដែក និងហោប៉ៅទ្រូង",
      "bullet.linen": "ល្បាយឡាំង និងកប្បាស ខ្យល់ចេញចូលបាន",
      "bullet.campCollar": "កអាវបែបខ្ទម និងចំហៀងបើក",
      "bullet.knit": "ប៉ាក់ឆ្នូតក្រាស់ កាន់តែទន់ពេលពាក់",
      "bullet.stretch": "យឺតស្រួល រក្សាទម្រង់",
      "bullet.bias": "សាតាំងកាត់ទ្រេត ធ្លាក់ខ្លួនស្អាត",
      "bullet.lined": "មានស្រទាប់ពេញលេញ",
      "bullet.pique": "កប្បាសប៉ីកេខ្យល់ចេញចូលបាន",
      "bullet.collar": "កអាវរឹង រក្សាទម្រង់",
      "bullet.canvas": "ក្រណាត់កាណាសក្រាស់",
      "bullet.reinforced": "ខ្សែកាន់ដេរបន្ថែម និងហោប៉ៅខាងក្នុង",
      "bullet.cap": "ក្រណាត់កប្បាសប្រាំមួយផ្នែក និងដៃមួកកោង",
      "bullet.adjustable": "ខ្សែដែកកែទំហំបាន ទំហំតែមួយ",
      "bullet.twill": "ក្រណាត់កប្បាសបោករួច",
      "bullet.pockets": "ហោប៉ៅចំហៀង និងការបញ្ចប់ស្អាត",
      "bullet.unstructured": "ស្មាទន់គ្មានស្រទាប់រឹង មានស្រទាប់ពេញ",
      "bullet.ethically": "ផលិតដោយយុត្តិធម៌នៅរោងចក្រត្រួតពិនិត្យ"
    },

    zh: {
      "meta.home": "BlueThread — 恒久蓝色，日常基本款",
      "meta.products": "全部商品 — BlueThread",
      "meta.detail": "商品详情 — BlueThread",
      "meta.contact": "联系我们 — BlueThread",

      "nav.home": "首页",
      "nav.shop": "商城",
      "nav.contact": "联系我们",
      "nav.menu": "菜单",
      "nav.close": "关闭",
      "nav.search": "搜索",
      "nav.bag": "购物袋",
      "nav.language": "语言",

      "announce.text": "订单满 $75 免快递运费",
      "announce.link": "立即选购",

      "common.addToCart": "加入购物袋",
      "common.quickAdd": "快速加入",
      "common.viewAll": "查看全部",
      "common.shopNow": "立即选购",
      "common.new": "新品",
      "common.sale": "特价",
      "common.bestseller": "热卖",
      "common.reviews": "条评价",
      "common.styles": "款",
      "common.oneSize": "均码",
      "common.close": "关闭",
      "common.loading": "加载中",
      "common.required": "必填",
      "common.all": "全部",
      "detail.wishlistSaved": "已加入稍后购买",

      "badge.new": "新品",
      "badge.sale": "特价",
      "badge.best": "热卖",

      "hero.badge": "2026 新季系列",
      "hero.title1": "日常基本款",
      "hero.title2": "恒久的蓝色。",
      "hero.subtitle": "为工作、周末以及中间的每时每刻而设计。有机面料、诚实定价，以及你愿意反复穿上的版型。",
      "hero.cta1": "选购系列",
      "hero.cta2": "浏览新品",
      "hero.stat1": "120+",
      "hero.stat1label": "日常款式",
      "hero.stat2": "40k",
      "hero.stat2label": "满意顾客",
      "hero.stat3": "4.9/5",
      "hero.stat3label": "平均评分",
      "hero.shipTitle": "免运费",
      "hero.shipDesc": "订单满 $75",
      "hero.returnTitle": "30 天退换",
      "hero.returnDesc": "无需多问",

      "benefits.1.title": "免费快递",
      "benefits.1.desc": "2–4 个工作日送达。",
      "benefits.2.title": "30 天退换",
      "benefits.2.desc": "改变主意？轻松退换。",
      "benefits.3.title": "安全支付",
      "benefits.3.desc": "全程加密支付。",
      "benefits.4.title": "真人客服",
      "benefits.4.desc": "24 小时内回复。",

      "cat.eyebrow": "按类别选购",
      "cat.title": "找到你的日常版型",
      "cat.subtitle": "四个系列，一个衣橱。从你会反复穿着的单品开始。",
      "cat.women": "女装",
      "cat.men": "男装",
      "cat.outerwear": "外套",
      "cat.accessories": "配饰",

      "arrivals.eyebrow": "新品上市",
      "arrivals.title": "新品到货",
      "arrivals.subtitle": "全新剪裁与季节配色，为你的下一轮穿搭做好准备。",
      "best.eyebrow": "顾客最爱",
      "best.title": "本月热卖",
      "best.subtitle": "我们的顾客一次又一次回购的单品。",

      "banner.eyebrow": "胶囊系列",
      "banner.title": "打造更高效的衣橱",
      "banner.desc": "12 件核心单品，混搭叠穿出 40 多种造型。更少，但更好。",
      "banner.cta": "选购胶囊系列",
      "banner.note": "满 $75 免运费 · 30 天退换",

      "values.eyebrow": "为什么选择 BlueThread",
      "values.title": "简洁设计，讲究细节",
      "values.subtitle": "好衣服，应该在购买、穿着和保存时都让人安心。",
      "values.1.title": "负责任的面料",
      "values.1.desc": "有机棉、再生牛仔布和低影响染料。",
      "values.2.title": "公平生产",
      "values.2.desc": "在通过审核的工厂生产，支付公平工资。",
      "values.3.title": "经久耐用",
      "values.3.desc": "加固缝线与每件单品的质量检验。",

      "testi.eyebrow": "40,000+ 位顾客的选择",
      "testi.title": "顾客怎么说",
      "testi.subtitle": "来自真实购买并持续穿着的顾客评价。",
      "testi.1.text": "这件卫衣是我最柔软的衣服。洗了 20 次，看起来依然像新的。",
      "testi.1.name": "Sokha M.",
      "testi.1.role": "金边",
      "testi.2.text": "终于找到一个版型和尺码表一致的品牌。两天就送到了。",
      "testi.2.name": "Daniel R.",
      "testi.2.role": "新加坡",
      "testi.3.text": "牛仔夹克做工很漂亮。现在它是我每天都想穿的单品。",
      "testi.3.name": "Linh T.",
      "testi.3.role": "胡志明市",

      "news.title": "首单立减 10%",
      "news.desc": "加入 BlueThread 邮件列表，抢先了解新品、补货和会员专属优惠。",
      "news.placeholder": "你的电子邮箱",
      "news.cta": "订阅",
      "news.success": "订阅成功。请查收邮箱中的 10% 优惠码。",
      "news.error": "请输入有效的电子邮箱地址。",
      "news.privacy": "不发垃圾邮件，可随时退订。",

      "shop.eyebrow": "本季系列",
      "shop.title": "全部商品",
      "shop.subtitle": "12 件核心单品，无限组合。按类别、尺码和价格筛选。",
      "shop.search": "搜索商品",
      "shop.filters": "筛选",
      "shop.clear": "清除全部",
      "shop.category": "类别",
      "shop.size": "尺码",
      "shop.price": "价格",
      "shop.maxPrice": "最高价格",
      "shop.sort": "排序方式",
      "shop.sort.featured": "推荐",
      "shop.sort.priceAsc": "价格：从低到高",
      "shop.sort.priceDesc": "价格：从高到低",
      "shop.sort.newest": "最新上架",
      "shop.sort.rating": "评分最高",
      "shop.showing": "显示 {shown} / {total} 件商品",
      "shop.noResults": "未找到商品",
      "shop.noResultsDesc": "试试移除筛选条件或搜索其他关键词。",
      "shop.reset": "重置筛选",
      "shop.loadMore": "显示更多",
      "shop.allShown": "已显示全部商品",
      "shop.apply": "显示 {count} 件商品",
      "shop.active": "{count} 个筛选",

      "detail.inStock": "有货",
      "detail.sku": "货号",
      "detail.color": "颜色",
      "detail.size": "尺码",
      "detail.sizeGuide": "尺码指南",
      "detail.quantity": "数量",
      "detail.addToCart": "加入购物袋",
      "detail.wishlist": "稍后购买",
      "detail.bulletsTitle": "产品亮点",
      "detail.tabDesc": "商品描述",
      "detail.tabDetails": "材质与护理",
      "detail.tabShipping": "配送与退换",
      "detail.care": "与相近颜色冷水机洗。请勿漂白。低温烘干。如有需要可中温熨烫。",
      "detail.shipping": "订单满 $75 免快递运费。标准配送 2–4 个工作日，快递 1–2 个工作日。收货后 30 天内免费退换。",
      "detail.delivery1Title": "满 $75 免运费",
      "detail.delivery1Desc": "24 小时内发货。",
      "detail.delivery2Title": "30 天退换",
      "detail.delivery2Desc": "免费退货与换货。",
      "detail.delivery3Title": "安全支付",
      "detail.delivery3Desc": "支持所有主流银行卡。",
      "detail.relatedEyebrow": "搭配推荐",
      "detail.relatedTitle": "你可能也喜欢",
      "detail.relatedSubtitle": "与你的选择完美搭配。",
      "detail.reviews": "{count} 条评价",
      "detail.notFound": "未找到商品",
      "detail.notFoundDesc": "你查找的商品暂不可用。",
      "detail.backToShop": "返回商城",
      "detail.sizeGuideTitle": "尺码指南",
      "detail.sizeGuideNote": "单位为厘米。介于两个尺码之间？想要宽松效果请选大一码。",
      "detail.colSize": "尺码",
      "detail.colChest": "胸围",
      "detail.colWaist": "腰围",
      "detail.colLength": "衣长",
      "detail.close": "关闭",

      "contact.eyebrow": "联系我们",
      "contact.title": "聊聊吧",
      "contact.subtitle": "关于尺码、订单或退换有任何疑问？我们的团队每天为你服务。",
      "contact.address.title": "到访我们的工作室",
      "contact.address.value": "柬埔寨金边市 240 街 42 号，邮编 12207",
      "contact.phone.title": "电话联系",
      "contact.phone.value": "+855 23 456 789",
      "contact.email.title": "邮件联系",
      "contact.email.value": "hello@bluethread.com",
      "contact.hours.title": "营业时间",
      "contact.hours.value": "周一至周六 9:00 – 18:00",
      "contact.form.title": "给我们留言",
      "contact.form.subtitle": "填写表单，我们将在 24 小时内回复。",
      "contact.form.name": "姓名",
      "contact.form.email": "电子邮箱",
      "contact.form.subject": "主题",
      "contact.form.message": "留言内容",
      "contact.form.namePh": "你的姓名",
      "contact.form.emailPh": "you@example.com",
      "contact.form.subjectPh": "我们能帮你什么？",
      "contact.form.messagePh": "在此写下你的留言...",
      "contact.form.send": "发送留言",
      "contact.form.success": "感谢联系，我们将在 24 小时内回复。",
      "contact.form.errorRequired": "请填写所有字段。",
      "contact.form.errorEmail": "请输入有效的电子邮箱地址。",
      "contact.faq.title": "常见问题",
      "contact.faq.subtitle": "关于最常被问到的问题的快速解答。",
      "contact.faq.q1": "配送需要多久？",
      "contact.faq.a1": "标准配送 2–4 个工作日。快递 1–2 个工作日送达，满 $75 免运费。",
      "contact.faq.q2": "你们的退换政策是什么？",
      "contact.faq.a2": "收货后 30 天内可退换任何未穿着的商品并获得全额退款。柬埔寨境内退换免费。",
      "contact.faq.q3": "如何选择合适的尺码？",
      "contact.faq.a3": "每个商品页面都有包含胸围、腰围和衣长的尺码指南。我们的单品为宽松版型，想要更贴身可小一码。",
      "contact.faq.q4": "支持国际配送吗？",
      "contact.faq.a4": "支持。我们可配送到亚洲及全球多数国家，运费在结账时计算。",
      "contact.chat.title": "需要快速回复？",
      "contact.chat.desc": "通过 Telegram 给我们留言，我们将在营业时间内回复。",
      "contact.chat.cta": "Telegram 咨询",

      "cart.title": "购物袋",
      "cart.empty": "购物袋是空的",
      "cart.emptyDesc": "添加几件基本款，它们会显示在这里。",
      "cart.continue": "继续购物",
      "cart.subtotal": "小计",
      "cart.checkout": "结账",
      "cart.note": "税费与运费将在结账时计算。",
      "cart.freeProgress": "再购买 {amount} 即可免运费",
      "cart.freeDone": "你已获得免运费",
      "cart.remove": "移除",
      "cart.demo": "这是演示商店，不会产生实际付款。",
      "cart.added": "已加入购物袋",
      "cart.removed": "已从购物袋移除",
      "cart.itemCount": "{count} 件商品",

      "footer.about": "以讲究面料打造的现代基本款，值得每天穿着。",
      "footer.shop": "商城",
      "footer.help": "帮助",
      "footer.company": "关于",
      "footer.newArrivals": "新品",
      "footer.women": "女装",
      "footer.men": "男装",
      "footer.accessories": "配饰",
      "footer.contactUs": "联系我们",
      "footer.shipping": "配送与退换",
      "footer.sizeGuide": "尺码指南",
      "footer.track": "订单查询",
      "footer.story": "品牌故事",
      "footer.sustainability": "可持续发展",
      "footer.stores": "门店",
      "footer.careers": "加入我们",
      "footer.follow": "关注我们",
      "footer.rights": "保留所有权利。",
      "footer.payments": "安全支付",

      "size.one": "均码",

      "bullet.organic": "触感柔软的有机棉",
      "bullet.relaxedFit": "落肩宽松版型",
      "bullet.care": "冷水机洗，悬挂晾干",
      "bullet.fleece": "内里磨毛抓绒，保暖舒适",
      "bullet.ribTrim": "罗纹袖口与下摆保持版型",
      "bullet.denim": "中厚牛仔面料，手感柔软",
      "bullet.metalButtons": "金属工字扣与胸袋",
      "bullet.linen": "透气亚麻棉混纺",
      "bullet.campCollar": "经典古巴领与侧开衩",
      "bullet.knit": "厚实罗纹针织，越穿越柔软",
      "bullet.stretch": "舒适弹力，保持版型",
      "bullet.bias": "斜裁缎面，垂坠流畅",
      "bullet.lined": "上身与裙摆全内衬",
      "bullet.pique": "透气珠地棉",
      "bullet.collar": "罗纹领口不易变形",
      "bullet.canvas": "厚磅棉质帆布",
      "bullet.reinforced": "加固提手与内置口袋",
      "bullet.cap": "六片式棉斜纹，弯檐设计",
      "bullet.adjustable": "金属可调扣，均码",
      "bullet.twill": "成衣水洗棉斜纹",
      "bullet.pockets": "斜插口袋，收边干净",
      "bullet.unstructured": "无结构肩线，全内衬",
      "bullet.ethically": "在通过审核的工厂道德生产"
    }
  };

  var current = "en";

  function read(lang, key) {
    var pack = DICT[lang];
    if (pack && Object.prototype.hasOwnProperty.call(pack, key)) {
      return pack[key];
    }
    return null;
  }

  function t(key, vars) {
    var value = read(current, key);
    if (value === null) {
      value = read("en", key);
    }
    if (value === null) {
      value = key;
    }
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        value = value.replace(new RegExp("\\{" + name + "\\}", "g"), vars[name]);
      });
    }
    return value;
  }

  function localize(value) {
    if (!value) {
      return "";
    }
    if (typeof value === "string") {
      return value;
    }
    return value[current] || value.en || "";
  }

  function detect() {
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      saved = null;
    }
    if (saved && DICT[saved]) {
      return saved;
    }
    var nav = (navigator.language || "en").toLowerCase();
    if (nav.indexOf("km") === 0) {
      return "km";
    }
    if (nav.indexOf("zh") === 0) {
      return "zh";
    }
    return "en";
  }

  function syncSwitchers() {
    document.querySelectorAll("[data-lang-label]").forEach(function (el) {
      el.textContent = current.toUpperCase();
    });
    document.querySelectorAll("[data-lang-option]").forEach(function (el) {
      var isActive = el.getAttribute("data-lang-option") === current;
      el.classList.toggle("is-active", isActive);
      el.setAttribute("aria-selected", isActive ? "true" : "false");
    });
  }

  function apply(root) {
    var scope = root || document;

    scope.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key) {
        el.textContent = t(key);
      }
    });

    scope.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    scope.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    var titleEl = document.querySelector("title[data-i18n]");
    if (titleEl) {
      document.title = t(titleEl.getAttribute("data-i18n"));
    }

    document.documentElement.lang = current;
    syncSwitchers();
  }

  function setLang(code) {
    if (!DICT[code] || code === current) {
      return;
    }
    current = code;
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch (error) {
      /* storage may be unavailable */
    }
    apply(document);
    document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: code } }));
  }

  function init() {
    current = detect();
    apply(document);
  }

  App.I18n = {
    languages: LANGS,
    t: t,
    localize: localize,
    apply: apply,
    setLang: setLang,
    init: init,
    lang: function () {
      return current;
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
