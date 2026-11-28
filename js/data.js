/* ==========================================================================
   BlueThread — catalogue data
   All copy is stored per language so the whole store can switch language.
   ========================================================================== */
window.App = window.App || {};

(function () {
  "use strict";

  var COLORS = {
    white: { hex: "#F4F7FC", name: { en: "Cloud White", km: "សស្អាត", zh: "云白" } },
    cream: { hex: "#EFE4D3", name: { en: "Cream", km: "ក្រែម", zh: "奶油色" } },
    sky: { hex: "#9CC5F7", name: { en: "Sky Blue", km: "ខៀវមេឃ", zh: "天空蓝" } },
    royal: { hex: "#2563EB", name: { en: "Royal Blue", km: "ខៀវរាជ", zh: "宝蓝" } },
    navy: { hex: "#1E3A8A", name: { en: "Midnight Navy", km: "ខៀវយប់", zh: "午夜蓝" } },
    black: { hex: "#232B36", name: { en: "Onyx Black", km: "ខ្មៅ", zh: "曜石黑" } },
    sand: { hex: "#D8C6A8", name: { en: "Sand Beige", km: "បេជខ្សាច់", zh: "沙米色" } },
    sage: { hex: "#AFC3B0", name: { en: "Sage Green", km: "បៃតងស្លឹក", zh: "鼠尾草绿" } },
    denim: { hex: "#4A6EA9", name: { en: "Denim Blue", km: "ខៀវហ្សីន", zh: "牛仔蓝" } },
    grey: { hex: "#9AA5B5", name: { en: "Warm Grey", km: "ប្រផេះ", zh: "暖灰" } },
    rust: { hex: "#B96A4B", name: { en: "Terracotta", km: "ក្រហមដី", zh: "陶土色" } }
  };

  var CATEGORIES = [
    { id: "women", art: "dress", bg: "#EDF2FC", color: "#1E3A8A" },
    { id: "men", art: "shirt", bg: "#EEF4EC", color: "#4A6EA9" },
    { id: "outerwear", art: "jacket", bg: "#F3EFE7", color: "#3F5A9B" },
    { id: "accessories", art: "tote", bg: "#F1EDE6", color: "#B99A6B" }
  ];

  var PRODUCTS = [
    {
      id: "p1",
      image: "./assets/image/p2.jpg",
      art: "tee",
      category: "women",
      badge: "new",
      price: 29,
      compareAt: 39,
      rating: 4.8,
      reviews: 124,
      added: 12,
      bg: "#EAF1FB",
      colors: ["white", "sky", "navy"],
      sizes: ["XS", "S", "M", "L", "XL"],
      bullets: ["bullet.organic", "bullet.relaxedFit", "bullet.care"],
      name: { en: "Oversized Cotton Tee", km: "អាវយឺតកប្បាសទម្រង់ធំ", zh: "宽松纯棉T恤" },
      summary: {
        en: "Heavyweight organic cotton with a relaxed, dropped-shoulder cut.",
        km: "កប្បាសសរីរាង្គក្រាស់ ជាមួយទម្រង់ធូរស្រាល និងស្មាទម្លាក់។",
        zh: "重磅有机棉，宽松落肩剪裁。"
      },
      description: {
        en: "Our signature everyday tee is cut from 220 gsm organic cotton with a soft hand feel and a structured drape. Dropped shoulders and a boxy body make it easy to layer or wear on its own.",
        km: "អាវយឺតប្រចាំថ្ងៃដ៏ពិសេសរបស់យើង កាត់ចេញពីកប្បាសសរីរាង្គ 220 gsm ដែលមានអារម្មណ៍ទន់ និងធ្លាក់ខ្លួនស្អាត។ ស្មាទម្លាក់ និងខ្លួនធំបន្តិច ធ្វើឱ្យងាយស្រួលស្លៀកជាមួយអាវផ្សេង ឬស្លៀកតែម្នាក់ឯង។",
        zh: "我们的经典日常T恤采用 220 克有机棉，手感柔软、垂坠有型。落肩设计搭配宽松衣身，既可单穿也方便叠搭。"
      }
    },
    {
      id: "p2",
      image: "./assets/image/p1.jpg",
      art: "hoodie",
      category: "men",
      badge: "best",
      price: 59,
      compareAt: null,
      rating: 4.9,
      reviews: 208,
      added: 9,
      bg: "#E9EFF9",
      colors: ["royal", "black", "grey"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      bullets: ["bullet.fleece", "bullet.ribTrim", "bullet.care"],
      name: { en: "Everyday Hoodie", km: "អាវដៃវែងប្រចាំថ្ងៃ", zh: "日常连帽卫衣" },
      summary: {
        en: "Brushed fleece hoodie with a cosy double-layer hood.",
        km: "អាវដៃវែងក្រណាត់ហ្វ្លីសទន់ ជាមួយក្រណាត់ក្បាលពីរជាន់។",
        zh: "磨毛抓绒连帽卫衣，双层帽兜保暖舒适。"
      },
      description: {
        en: "Built for slow mornings and long weekends. The brushed inner fleece traps warmth without weight, while the double-layer hood and ribbed trims keep their shape wash after wash.",
        km: "សម្រាប់ព្រឹកយឺតៗ និងចុងសប្តាហ៍វែង។ ហ្វ្លីសខាងក្នុងទន់រក្សាកំដៅដោយមិនធ្ងន់ ហើយក្រណាត់ក្បាលពីរជាន់ និងជាយប៉ាក់រក្សាទម្រង់ដដែល ទោះបោកច្រើនដង។",
        zh: "为悠闲的清晨与漫长周末而生。内里磨毛抓绒保暖而不厚重，双层帽兜与罗纹收口经多次洗涤依然保持版型。"
      }
    },
    {
      id: "p3",
      image: "./assets/image/p3.jpg",
      art: "jacket",
      category: "outerwear",
      badge: "sale",
      price: 89,
      compareAt: 110,
      rating: 4.7,
      reviews: 96,
      added: 7,
      bg: "#ECEFEA",
      colors: ["denim", "black", "sand"],
      sizes: ["S", "M", "L", "XL"],
      bullets: ["bullet.denim", "bullet.metalButtons", "bullet.care"],
      name: { en: "Denim Trucker Jacket", km: "អាវក្រៅហ្សីន", zh: "牛仔工装夹克" },
      summary: {
        en: "Mid-weight denim with a classic trucker silhouette.",
        km: "ហ្សីនកម្រាស់មធ្យម ជាមួយទម្រង់អាវក្រៅបុរាណ។",
        zh: "中厚牛仔面料，经典工装廓形。"
      },
      description: {
        en: "A wardrobe anchor in 12 oz denim with a soft hand feel. Metal shank buttons, double chest pockets and a slightly boxy cut make it the layer you reach for all year.",
        km: "គ្រឿងសំខាន់ក្នុងតុដេក ធ្វើពីហ្សីន 12 oz ដែលមានអារម្មណ៍ទន់។ ប៊ូតុងដែក ហោប៉ៅពីរនៅទ្រូង និងការកាត់ធំបន្តិច ធ្វើឱ្យវាជាអាវដែលអ្នកស្លៀកបានពេញមួយឆ្នាំ។",
        zh: "衣橱必备的 12 盎司牛仔夹克，手感柔软。金属工字扣、双胸袋与微宽版型，是一年四季都能穿的外套。"
      }
    },
    {
      id: "p4",
      image: "./assets/image/p4.jpg",
      art: "shirt",
      category: "men",
      badge: null,
      price: 49,
      compareAt: null,
      rating: 4.6,
      reviews: 72,
      added: 6,
      bg: "#F4F1EA",
      colors: ["sand", "white", "sage"],
      sizes: ["S", "M", "L", "XL"],
      bullets: ["bullet.linen", "bullet.campCollar", "bullet.care"],
      name: { en: "Linen Camp Shirt", km: "អាវកអាវក្រណាត់ឡាំង", zh: "亚麻露营衬衫" },
      summary: {
        en: "Airy linen-cotton blend with a relaxed camp collar.",
        km: "ល្បាយឡាំង និងកប្បាសស្រាល ជាមួយកអាវទម្រង់ធូរស្រាល។",
        zh: "透气亚麻棉混纺，休闲古巴领设计。"
      },
      description: {
        en: "Cut from a breathable linen-cotton blend, this camp-collar shirt keeps you cool in the city or by the coast. Wear it open over a tee or buttoned with tailored trousers.",
        km: "កាត់ចេញពីល្បាយឡាំង និងកប្បាសដែលខ្យល់ចេញចូលបានល្អ អាវកអាវនេះធ្វើឱ្យអ្នកត្រជាក់ទាំងក្នុងក្រុង និងនៅមាត់សមុទ្រ។ ស្លៀកបើកជាមួយអាវយឺត ឬញាប់ប៊ូតុងជាមួយខោស្លៀកធ្វើការ។",
        zh: "采用透气亚麻棉混纺面料，无论城市或海边都能保持清爽。可敞开内搭T恤，也可扣起搭配西装裤。"
      }
    },
    {
      id: "p5",
      image: "./assets/image/p5.jpg",
      art: "sweater",
      category: "women",
      badge: "new",
      price: 65,
      compareAt: null,
      rating: 4.8,
      reviews: 88,
      added: 11,
      bg: "#F5F1E8",
      colors: ["cream", "sand", "navy"],
      sizes: ["XS", "S", "M", "L", "XL"],
      bullets: ["bullet.knit", "bullet.relaxedFit", "bullet.care"],
      name: { en: "Ribbed Knit Sweater", km: "អាវរងាប៉ាក់ឆ្នូត", zh: "罗纹针织毛衣" },
      summary: {
        en: "Chunky rib knit in a soft, cosy blend.",
        km: "ក្រណាត់ប៉ាក់ឆ្នូតក្រាស់ ទន់ និងកក់ក្តៅ។",
        zh: "厚实罗纹针织，柔软温暖。"
      },
      description: {
        en: "A textural layer with dropped shoulders and a generous body. The chunky rib knit holds its structure and softens with every wear.",
        km: "ស្រទាប់ក្រណាត់ដែលមានវាយនភាព ជាមួយស្មាទម្លាក់ និងខ្លួនធំ។ ក្រណាត់ប៉ាក់ឆ្នូតក្រាស់រក្សាទម្រង់ ហើយកាន់តែទន់ឡើងរាល់ពេលស្លៀក។",
        zh: "质感丰富的层搭单品，落肩设计配宽松衣身。厚实罗纹针织保持挺括，穿着越久越柔软。"
      }
    },
    {
      id: "p6",
      image: "./assets/image/p6.jpg",
      art: "dress",
      category: "women",
      badge: "best",
      price: 79,
      compareAt: null,
      rating: 4.9,
      reviews: 156,
      added: 8,
      bg: "#E8EDF7",
      colors: ["navy", "black", "rust"],
      sizes: ["XS", "S", "M", "L"],
      bullets: ["bullet.bias", "bullet.lined", "bullet.care"],
      name: { en: "Satin Midi Dress", km: "រ៉ូបសាតាំងវែងកណ្តាល", zh: "缎面中长连衣裙" },
      summary: {
        en: "Fluid satin midi with a bias-cut silhouette.",
        km: "សាតាំងទន់រអិល ជាមួយការកាត់ទម្រង់បែបទ្រេត។",
        zh: "流畅缎面中长裙，斜裁廓形。"
      },
      description: {
        en: "A quietly elegant midi cut on the bias so it moves with you. Adjustable straps and a lined bodice keep it comfortable from desk to dinner.",
        km: "រ៉ូបវែងកណ្តាលដ៏ស្រស់ស្អាត កាត់បែបទ្រេតដើម្បីឱ្យវាធ្វើចលនាតាមខ្លួនអ្នក។ ខ្សែស្មាអាចកែបាន និងខ្លួនអាវមានស្រទាប់ ធ្វើឱ្យស្រួលពាក់ពីការិយាល័យដល់ការជប់លៀង។",
        zh: "低调优雅的中长裙采用斜裁工艺，随身形自然流动。可调节肩带与内衬上身，从办公到晚餐都舒适得体。"
      }
    },
    {
      id: "p7",
      image: "./assets/image/p7.jpg",
      art: "jeans",
      category: "men",
      badge: null,
      price: 69,
      compareAt: 85,
      rating: 4.7,
      reviews: 183,
      added: 5,
      bg: "#E8EDF6",
      colors: ["denim", "black", "grey"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      bullets: ["bullet.stretch", "bullet.denim", "bullet.care"],
      name: { en: "Slim Straight Jeans", km: "ខោហ្សីនត្រង់ស្តើង", zh: "修身直筒牛仔裤" },
      summary: {
        en: "Comfort-stretch denim in a clean slim straight fit.",
        km: "ហ្សីនយឺតស្រួល ជាមួយទម្រង់ស្តើងត្រង់ស្អាត។",
        zh: "舒适弹力牛仔，修身直筒版型。"
      },
      description: {
        en: "Our most-loved jeans pair a slim thigh with a straight leg and just enough stretch to move with you. Finished with tonal stitching and a mid-rise waist.",
        km: "ខោហ្សីនដែលអតិថិជនស្រលាញ់បំផុត ផ្គូផ្គងភ្លៅស្តើង ជាមួយជើងត្រង់ និងយឺតបន្តិច ដើម្បីងាយធ្វើចលនា។ បញ្ចប់ដោយដេរពណ៌ស្រដៀង និងចង្កេះកម្ពស់មធ្យម។",
        zh: "最受欢迎的牛仔裤：大腿修身、裤腿直筒，并带恰到好处的弹力。同色车线与中腰设计，干净利落。"
      }
    },
    {
      id: "p8",
      image: "./assets/image/p8.jpg",
      art: "polo",
      category: "men",
      badge: null,
      price: 39,
      compareAt: null,
      rating: 4.5,
      reviews: 64,
      added: 4,
      bg: "#E9F1F0",
      colors: ["royal", "white", "sage"],
      sizes: ["S", "M", "L", "XL"],
      bullets: ["bullet.pique", "bullet.collar", "bullet.care"],
      name: { en: "Pique Polo Shirt", km: "អាវប៉ូឡូក្រណាត់ប៉ីកេ", zh: "珠地Polo衫" },
      summary: {
        en: "Breathable cotton pique with a neat ribbed collar.",
        km: "កប្បាសប៉ីកេខ្យល់ចេញចូលបាន ជាមួយកអាវរឹងស្អាត។",
        zh: "透气珠地棉，罗纹领口挺括有型。"
      },
      description: {
        en: "A refined take on the classic polo. Breathable pique cotton, a ribbed collar that stays flat and a two-button placket for an easy, put-together look.",
        km: "ការបកស្រាយថ្មីលើអាវប៉ូឡូបុរាណ។ កប្បាសប៉ីកេខ្យល់ចេញចូលបាន កអាវរឹងមិនរួញ និងប៊ូតុងពីរ សម្រាប់រូបរាងសាមញ្ញ តែស្អាត។",
        zh: "经典Polo的精致演绎。透气珠地棉、不易变形的罗纹领，配双扣门襟，轻松穿出利落感。"
      }
    },
    {
      id: "p9",
      image: "./assets/image/p9.jpg",
      art: "tote",
      category: "accessories",
      badge: "new",
      price: 35,
      compareAt: null,
      rating: 4.8,
      reviews: 41,
      added: 10,
      bg: "#F2EEE5",
      colors: ["sand", "black", "royal"],
      sizes: ["One Size"],
      bullets: ["bullet.canvas", "bullet.reinforced", "bullet.care"],
      name: { en: "Canvas Tote Bag", km: "កាបូបក្រណាត់កាណាស", zh: "帆布托特包" },
      summary: {
        en: "Sturdy cotton canvas tote with an internal pocket.",
        km: "កាបូបក្រណាត់កាណាសរឹងមាំ ជាមួយហោប៉ៅខាងក្នុង។",
        zh: "厚实棉质帆布托特包，内置口袋。"
      },
      description: {
        en: "An everyday carry-all in heavyweight cotton canvas with reinforced handles and a zip pocket inside. Fits a 14-inch laptop, a water bottle and the rest.",
        km: "កាបូបសម្រាប់ប្រើប្រចាំថ្ងៃ ធ្វើពីក្រណាត់កាណាសក្រាស់ ជាមួយខ្សែកាន់ដេរបន្ថែម និងហោប៉ៅខាងក្នុងមានហ្ស៊ីប។ ដាក់កុំព្យូទ័រ 14 អ៊ីញ ដបទឹក និងរបស់ផ្សេងទៀតបាន។",
        zh: "日常通勤好搭档：厚磅棉质帆布、加固提手，内置拉链口袋。可轻松放入 14 英寸笔记本电脑和水瓶。"
      }
    },
    {
      id: "p10",
      image: "./assets/image/p10.jpg",
      art: "cap",
      category: "accessories",
      badge: null,
      price: 25,
      compareAt: null,
      rating: 4.6,
      reviews: 57,
      added: 3,
      bg: "#EDEFF3",
      colors: ["black", "sand", "royal"],
      sizes: ["One Size"],
      bullets: ["bullet.cap", "bullet.adjustable", "bullet.care"],
      name: { en: "Classic Baseball Cap", km: "មួកបេសបលបុរាណ", zh: "经典棒球帽" },
      summary: {
        en: "Six-panel cotton cap with an adjustable strap.",
        km: "មួកកប្បាសប្រាំមួយផ្នែក ជាមួយខ្សែកែទំហំបាន។",
        zh: "六片式棉质棒球帽，配可调节后扣。"
      },
      description: {
        en: "A clean six-panel cap in brushed cotton twill with a curved brim and an adjustable metal strap. One size fits most.",
        km: "មួកប្រាំមួយផ្នែកស្អាត ធ្វើពីក្រណាត់កប្បាសបែបស្បៃ ជាមួយដៃមួកកោង និងខ្សែដែកកែទំហំបាន។ ទំហំតែមួយសម្រាប់មនុស្សភាគច្រើន។",
        zh: "简洁六片式棒球帽，磨毛棉斜纹面料，弯檐设计配金属可调扣，均码适合多数人。"
      }
    },
    {
      id: "p11",
      image: "./assets/image/p11.jpg",
      art: "shorts",
      category: "men",
      badge: null,
      price: 45,
      compareAt: 55,
      rating: 4.4,
      reviews: 38,
      added: 2,
      bg: "#F3F0E8",
      colors: ["sand", "sage", "navy"],
      sizes: ["S", "M", "L", "XL"],
      bullets: ["bullet.twill", "bullet.pockets", "bullet.care"],
      name: { en: "Chino Shorts", km: "ខោខ្លីឈីណូ", zh: "休闲奇诺短裤" },
      summary: {
        en: "Cotton twill shorts with a 7-inch inseam.",
        km: "ខោខ្លីក្រណាត់កប្បាស ជាមួយប្រវែង 7 អ៊ីញ។",
        zh: "棉质斜纹短裤，7 英寸内缝长度。"
      },
      description: {
        en: "Cut from garment-washed cotton twill, these shorts sit comfortably at the waist with a 7-inch inseam and slant pockets. A warm-weather staple.",
        km: "កាត់ចេញពីក្រណាត់កប្បាសដែលបោករួច ខោនេះអង្គុយស្រួលនៅចង្កេះ ជាមួយប្រវែង 7 អ៊ីញ និងហោប៉ៅចំហៀង។ គ្រឿងសំខាន់សម្រាប់រដូវក្តៅ។",
        zh: "成衣水洗棉斜纹面料，腰身舒适，7 英寸内缝配斜插口袋，是炎热天气的必备单品。"
      }
    },
    {
      id: "p12",
      image: "./assets/image/p12.jpg",
      art: "blazer",
      category: "outerwear",
      badge: "best",
      price: 119,
      compareAt: null,
      rating: 4.9,
      reviews: 71,
      added: 1,
      bg: "#EDEFF2",
      colors: ["navy", "black", "grey"],
      sizes: ["S", "M", "L", "XL"],
      bullets: ["bullet.unstructured", "bullet.lined", "bullet.care"],
      name: { en: "Relaxed Blazer", km: "អាវក្រៅទម្រង់ធូរ", zh: "宽松西装外套" },
      summary: {
        en: "Unstructured blazer with a soft, relaxed shoulder.",
        km: "អាវក្រៅគ្មានស្រទាប់រឹង ជាមួយស្មាទន់ និងធូរស្រាល។",
        zh: "无结构西装外套，柔软落肩设计。"
      },
      description: {
        en: "An unstructured blazer with a soft shoulder and a longline body. Fully lined for comfort and finished with patch pockets, it works over a tee or a shirt.",
        km: "អាវក្រៅគ្មានស្រទាប់រឹង ស្មាទន់ និងខ្លួនវែង។ មានស្រទាប់ពេញលេញដើម្បីស្រួល និងហោប៉ៅស្អាត ស្លៀកបានលើអាវយឺត ឬអាវកអាវ។",
        zh: "无结构西装外套，柔软肩线配长身版型。全内衬舒适贴合，贴袋细节，内搭T恤或衬衫皆宜。"
      }
    }
  ];

  function get(id) {
    for (var i = 0; i < PRODUCTS.length; i += 1) {
      if (PRODUCTS[i].id === id) {
        return PRODUCTS[i];
      }
    }
    return null;
  }

  var IMAGE_DIR = "./assets/image/";

  /**
   * Product photo path.
   * Files dropped into assets/image are picked up automatically by product id
   * (p1.jpg … p12.jpg). Set an explicit `image` field on a product to override.
   */
  function image(product) {
    if (!product) {
      return "";
    }
    if (product.image) {
      return product.image;
    }
    return IMAGE_DIR + product.id + ".jpg";
  }

  function color(key) {
    return COLORS[key] || COLORS.royal;
  }

  function formatPrice(value) {
    return "$" + Number(value).toFixed(2);
  }

  function byCategory(categoryId) {
    if (!categoryId || categoryId === "all") {
      return PRODUCTS.slice();
    }
    return PRODUCTS.filter(function (product) {
      return product.category === categoryId;
    });
  }

  App.Data = {
    COLORS: COLORS,
    CATEGORIES: CATEGORIES,
    PRODUCTS: PRODUCTS,
    get: get,
    color: color,
    image: image,
    formatPrice: formatPrice,
    byCategory: byCategory
  };
})();
