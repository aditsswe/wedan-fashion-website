/* ==========================================================================
   WÉDAN PRODUCT CATALOG DATABASE & HELPER FUNCTIONS
   ========================================================================== */

const WEDAN_PRODUCTS = [
    {
        id: "wdn-w-001",
        name: "Sage Linen Relaxed Shirt",
        gender: "women",
        category: "Tops",
        subcategory: "Shirts",
        price: 489000,
        discountPrice: 389000,
        rating: 4.9,
        reviewsCount: 142,
        isNewArrival: true,
        isBestSeller: true,
        stock: 28,
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: [
            { name: "Sage Green", hex: "#6B9071" },
            { name: "Ivory White", hex: "#F7F6F0" },
            { name: "Sand Beige", hex: "#D6CBB8" }
        ],
        material: "100% European Organic Flax Linen (165 GSM)",
        details: [
            "Potongan relaxed fit yang jatuh dengan anggun",
            "Kancing kerang alami dengan jahitan tersembunyi",
            "Sirkulasi udara maksimal untuk iklim tropis",
            "Pra-cuci (pre-washed) untuk kelembutan ekstra"
        ],
        description: "Kemeja linen esensial dari WÉDAN yang dirancang untuk transisi mulus dari suasana kerja kasual hingga akhir pekan santai. Serat linen organiknya memberikan tekstur mewah dan rasa sejuk sepanjang hari.",
        images: [
            "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: [
            { user: "Clarissa T.", rating: 5, date: "12 Nov 2026", comment: "Bahannya adem banget dan warnanya persis seperti di foto. Jahitan super rapi!" },
            { user: "Nadia P.", rating: 5, date: "03 Nov 2026", comment: "Cutting-nya bikin terlihat jenjang dan effortless." }
        ]
    },
    {
        id: "wdn-w-002",
        name: "Botanical Pleated Midi Dress",
        gender: "women",
        category: "Dresses",
        subcategory: "Dresses",
        price: 749000,
        discountPrice: 599000,
        rating: 4.8,
        reviewsCount: 98,
        isNewArrival: true,
        isBestSeller: false,
        stock: 15,
        sizes: ["XS", "S", "M", "L"],
        colors: [
            { name: "Moss Green", hex: "#547258" },
            { name: "Cream", hex: "#EFECE6" }
        ],
        material: "70% Tencel™ Lyocell, 30% Organic Cotton",
        details: [
            "Detail lipit halus pada bagian pinggang",
            "Resleting samping tersembunyi",
            "Dilengkapi saku samping fungsional",
            "Panjang midi jatuh di bawah lutut"
        ],
        description: "Gaun midi siluet A-line dengan material Tencel™ yang lembut mengalir. Memberikan kesan feminin modern tanpa usaha berlebih.",
        images: [
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: [
            { user: "Alya R.", rating: 5, date: "20 Nov 2026", comment: "Dipakai ke acara semi-formal elegan sekali." }
        ]
    },
    {
        id: "wdn-w-003",
        name: "Structured Tailored Wide Trousers",
        gender: "women",
        category: "Trousers",
        subcategory: "Trousers",
        price: 589000,
        discountPrice: null,
        rating: 4.9,
        reviewsCount: 215,
        isNewArrival: false,
        isBestSeller: true,
        stock: 34,
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        colors: [
            { name: "Olive Stone", hex: "#768273" },
            { name: "Charcoal", hex: "#2D302E" },
            { name: "Oatmeal", hex: "#DFD9CE" }
        ],
        material: "65% Viscose, 30% Recycled Polyester, 5% Elastane",
        details: [
            "Potongan high-waist dengan lipatan depan",
            "Kain anti-kusut dan jatuh sempurna",
            "Pengait pinggang tersembunyi yang kokoh"
        ],
        description: "Celana panjang potongan lebar (wide-leg) yang dirancang untuk memberikan siluet kaki lebih panjang dan kenyamanan gerak seharian.",
        images: [
            "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: [
            { user: "Siska M.", rating: 5, date: "15 Okt 2026", comment: "Celana favorit untuk ngantor! Sudah punya 2 warna." }
        ]
    },
    {
        id: "wdn-w-004",
        name: "Merino Blend Soft Knit Cardigan",
        gender: "women",
        category: "Outerwear",
        subcategory: "Cardigans",
        price: 629000,
        discountPrice: 499000,
        rating: 4.7,
        reviewsCount: 76,
        isNewArrival: true,
        isBestSeller: false,
        stock: 19,
        sizes: ["S", "M", "L", "XL"],
        colors: [
            { name: "Soft Sage", hex: "#8FAF91" },
            { name: "Warm Taupe", hex: "#B5A898" }
        ],
        material: "55% Extra-Fine Merino Wool, 45% Organic Cotton",
        details: [
            "Rajutan halus yang tidak gatal di kulit",
            "Manset rib elastis pada pergelangan tangan",
            "Cocok sebagai outer maupun atasan kancing penuh"
        ],
        description: "Kardigan rajut ringan dengan perpaduan katun organik dan wol merino halus, ideal untuk ruangan ber-AC maupun cuaca sejuk.",
        images: [
            "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: [
            { user: "Dina K.", rating: 5, date: "28 Nov 2026", comment: "Lembut sekali teksturnya, tidak berat saat dipakai." }
        ]
    },
    {
        id: "wdn-w-005",
        name: "Essential Supima Cotton Tee",
        gender: "women",
        category: "Tops",
        subcategory: "T-Shirts",
        price: 249000,
        discountPrice: null,
        rating: 4.8,
        reviewsCount: 310,
        isNewArrival: false,
        isBestSeller: true,
        stock: 50,
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        colors: [
            { name: "Pure White", hex: "#FFFFFF" },
            { name: "Sage Green", hex: "#6B9071" },
            { name: "Deep Forest", hex: "#2C3E2E" }
        ],
        material: "100% Supima® Cotton (210 GSM)",
        details: [
            "Kerah crew-neck rib padat yang tidak mudah melar",
            "Serat kapas ekstra panjang untuk daya tahan tinggi",
            "Potongan reguler modern"
        ],
        description: "Kaos dasar premium yang tidak menerawang dengan kilau alami kapas Supima berkualitas tinggi.",
        images: [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: [
            { user: "Vina L.", rating: 5, date: "02 Nov 2026", comment: "Kaos putih terbaik yang pernah saya beli, tebal tapi tetap adem." }
        ]
    },
    {
        id: "wdn-w-006",
        name: "Satin Drape Wrap Blouse",
        gender: "women",
        category: "Tops",
        subcategory: "Blouses",
        price: 459000,
        discountPrice: 369000,
        rating: 4.7,
        reviewsCount: 64,
        isNewArrival: true,
        isBestSeller: false,
        stock: 14,
        sizes: ["XS", "S", "M", "L"],
        colors: [
            { name: "Eucalyptus", hex: "#7F9B84" },
            { name: "Champagne", hex: "#EAE0D0" }
        ],
        material: "100% Recycled Naia™ Acetate Satin",
        details: [
            "Kilau matte elegan (tidak mencolok)",
            "Tali pinggang yang dapat disesuaikan",
            "Ramah lingkungan dengan jejak karbon rendah"
        ],
        description: "Blus model wrap dengan kilau lembut yang memberikan kesan anggun seketika untuk makan malam maupun pertemuan penting.",
        images: [
            "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: []
    },
    {
        id: "wdn-w-007",
        name: "High-Rise Straight Selvedge Jeans",
        gender: "women",
        category: "Trousers",
        subcategory: "Jeans",
        price: 679000,
        discountPrice: 549000,
        rating: 4.9,
        reviewsCount: 129,
        isNewArrival: false,
        isBestSeller: true,
        stock: 22,
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: [
            { name: "Vintage Indigo", hex: "#3D5269" },
            { name: "Washed Ecru", hex: "#ECE8DF" }
        ],
        material: "99% Organic Cotton Denim, 1% Elastane (12.5 oz)",
        details: [
            "Proses pencucian hemat air (Eco-Wash)",
            "Potongan lurus klasik yang membentuk pinggang",
            "Perangkat keras logam bebas nikel"
        ],
        description: "Denim potongan lurus dengan struktur kokoh namun tetap nyaman untuk aktivitas harian.",
        images: [
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: []
    },
    {
        id: "wdn-w-008",
        name: "A-Line Linen Blend Midi Skirt",
        gender: "women",
        category: "Dresses",
        subcategory: "Skirts",
        price: 449000,
        discountPrice: null,
        rating: 4.6,
        reviewsCount: 53,
        isNewArrival: true,
        isBestSeller: false,
        stock: 18,
        sizes: ["XS", "S", "M", "L"],
        colors: [
            { name: "Sage Leaf", hex: "#76947A" },
            { name: "Natural Linen", hex: "#D5CCB9" }
        ],
        material: "55% Linen, 45% Viscose",
        details: [
            "Pinggang belakang elastis tersembunyi",
            "Dilengkapi lapisan furing katun ringan",
            "Siluet A-line modern"
        ],
        description: "Rok midi berbahan campuran linen dan viskosa yang ringan dan mudah dipadukan dengan kaos maupun kemeja.",
        images: [
            "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: []
    },
    {
        id: "wdn-m-001",
        name: "Architectural Oversized Oxford Shirt",
        gender: "men",
        category: "Shirts",
        subcategory: "Oversized Shirts",
        price: 519000,
        discountPrice: 419000,
        rating: 4.9,
        reviewsCount: 184,
        isNewArrival: true,
        isBestSeller: true,
        stock: 30,
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: [
            { name: "Sage Mist", hex: "#6B9071" },
            { name: "Crisp White", hex: "#FFFFFF" },
            { name: "Slate Grey", hex: "#5A6260" }
        ],
        material: "100% Organic Heavy Oxford Cotton (220 GSM)",
        details: [
            "Potongan boxy oversized modern dengan bahu turun",
            "Saku dada tunggal minimalis",
            "Kerah button-down rapi yang tetap santai"
        ],
        description: "Kemeja Oxford berstruktur tegas dengan siluet oversized kontemporer. Dapat dikenakan sebagai kemeja utama maupun luaran ringan.",
        images: [
            "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: [
            { user: "Raka D.", rating: 5, date: "19 Nov 2026", comment: "Cutting oversized-nya pas banget di bahu, bahannya tebal premium." }
        ]
    },
    {
        id: "wdn-m-002",
        name: "Heavyweight Boxy Studio Tee",
        gender: "men",
        category: "T-Shirts",
        subcategory: "T-Shirts",
        price: 279000,
        discountPrice: 229000,
        rating: 4.9,
        reviewsCount: 412,
        isNewArrival: false,
        isBestSeller: true,
        stock: 60,
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        colors: [
            { name: "Forest Sage", hex: "#557159" },
            { name: "Off White", hex: "#F4F3EE" },
            { name: "Obsidian Black", hex: "#1E201E" }
        ],
        material: "100% Combed Organic Cotton (260 GSM)",
        details: [
            "Kerah rib tinggi 2.8 cm yang kokoh",
            "Kain heavyweight 260 GSM yang tidak mudah kusut",
            "Jahitan rantai ganda pada bahu"
        ],
        description: "Kaos andalan pria WÉDAN dengan ketebalan 260 GSM yang memberikan struktur rapi pada tubuh tanpa terasa panas.",
        images: [
            "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: [
            { user: "Dimas A.", rating: 5, date: "25 Nov 2026", comment: "Kerahnya kokoh banget, dicuci berkali-kali tetap seperti baru." }
        ]
    },
    {
        id: "wdn-m-003",
        name: "Minimalist Utility Overshirt Jacket",
        gender: "men",
        category: "Outerwear",
        subcategory: "Jackets",
        price: 789000,
        discountPrice: 649000,
        rating: 4.8,
        reviewsCount: 95,
        isNewArrival: true,
        isBestSeller: false,
        stock: 16,
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: [
            { name: "Pine Green", hex: "#3D5541" },
            { name: "Stone Khaki", hex: "#B8B09E" }
        ],
        material: "100% Cotton Twill Water-Repellent Finish",
        details: [
            "Lapisan luar tahan percikan air ringan",
            "Dua saku utilitas tersembunyi di dada dan samping",
            "Ritsleting logam YKK dua arah"
        ],
        description: "Jaket overshirt bergaya arsitektural yang memadukan fungsi pakaian luar dengan estetika bersih khas WÉDAN.",
        images: [
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: []
    },
    {
        id: "wdn-m-004",
        name: "Relaxed Tapered Chino Trousers",
        gender: "men",
        category: "Trousers",
        subcategory: "Trousers",
        price: 569000,
        discountPrice: null,
        rating: 4.8,
        reviewsCount: 167,
        isNewArrival: false,
        isBestSeller: true,
        stock: 25,
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: [
            { name: "Olive Moss", hex: "#637361" },
            { name: "Sand", hex: "#D2C7B4" },
            { name: "Charcoal", hex: "#2E322E" }
        ],
        material: "97% Organic Cotton Gabardine, 3% Elastane",
        details: [
            "Potongan rileks di paha dan meruncing rapi ke pergelangan",
            "Kain stretch lembut untuk mobilitas maksimal",
            "Detail pinggang bersih tanpa kerutan"
        ],
        description: "Celana chino modern dengan potongan tapered yang rapi untuk gaya smart-casual sepanjang minggu.",
        images: [
            "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: []
    },
    {
        id: "wdn-m-005",
        name: "French Terry Loopback Hoodie",
        gender: "men",
        category: "Outerwear",
        subcategory: "Hoodies",
        price: 689000,
        discountPrice: 549000,
        rating: 4.9,
        reviewsCount: 140,
        isNewArrival: true,
        isBestSeller: true,
        stock: 21,
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: [
            { name: "Sage Clay", hex: "#769079" },
            { name: "Heather Ash", hex: "#C8CCC7" }
        ],
        material: "100% Organic French Terry Cotton (420 GSM)",
        details: [
            "Tanpa tali serut untuk tampilan minimalis bersih",
            "Hoodie berlapis ganda yang kokoh berdiri",
            "Saku kanguru tersembunyi di jahitan samping"
        ],
        description: "Hoodie premium berbahan French Terry 420 GSM dengan siluet bersih tanpa detail berlebihan.",
        images: [
            "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: []
    },
    {
        id: "wdn-m-006",
        name: "Tailored Linen Drawstring Shorts",
        gender: "men",
        category: "Trousers",
        subcategory: "Shorts",
        price: 399000,
        discountPrice: 319000,
        rating: 4.7,
        reviewsCount: 82,
        isNewArrival: true,
        isBestSeller: false,
        stock: 29,
        sizes: ["S", "M", "L", "XL"],
        colors: [
            { name: "Sage Green", hex: "#6B9071" },
            { name: "Oatmeal", hex: "#E2DDD2" }
        ],
        material: "55% European Linen, 45% Organic Cotton",
        details: [
            "Tali pinggang tersembunyi di bagian dalam",
            "Panjang ideal di atas lutut (inseam 7 inci)",
            "Saku belakang dengan kancing tersembunyi"
        ],
        description: "Celana pendek linen berpotongan rapi yang memadukan kenyamanan santai dengan tampilan yang tetap terstruktur.",
        images: [
            "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: []
    },
    {
        id: "wdn-m-007",
        name: "Selvedge Straight Fit Denim Jeans",
        gender: "men",
        category: "Trousers",
        subcategory: "Jeans",
        price: 729000,
        discountPrice: null,
        rating: 4.8,
        reviewsCount: 110,
        isNewArrival: false,
        isBestSeller: false,
        stock: 19,
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: [
            { name: "Raw Indigo", hex: "#26364A" },
            { name: "Washed Charcoal", hex: "#3A3D3B" }
        ],
        material: "100% Japanese Kaihara Cotton Denim (13.5 oz)",
        details: [
            "Jahitan tepi selvedge klasik",
            "Kancing logam kustom WÉDAN",
            "Daya tahan tinggi dan semakin nyaman seiring pemakaian"
        ],
        description: "Celana jeans potongan lurus klasik menggunakan denim 13.5 oz yang tangguh dan berkarakter.",
        images: [
            "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: []
    },
    {
        id: "wdn-m-008",
        name: "Fine Gauge Crewneck Knit Sweater",
        gender: "men",
        category: "Outerwear",
        subcategory: "Sweaters",
        price: 619000,
        discountPrice: 489000,
        rating: 4.8,
        reviewsCount: 74,
        isNewArrival: false,
        isBestSeller: false,
        stock: 17,
        sizes: ["S", "M", "L", "XL"],
        colors: [
            { name: "Deep Sage", hex: "#4D6A52" },
            { name: "Espresso", hex: "#443A34" }
        ],
        material: "80% Organic Combed Cotton, 20% Silk",
        details: [
            "Rajutan halus (fine gauge) dengan sentuhan sutra",
            "Kerah bulat rib rapi yang cocok dilapisi kemeja",
            "Ringan dan bernapas"
        ],
        description: "Sweater rajut mewah yang memadukan kelembutan katun organik dan kilau halus sutra.",
        images: [
            "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80"
        ],
        reviews: []
    }
];

/* Helper Format Mata Uang Rupiah */
function formatIDR(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

/* Helper Hitung Persentase Diskon */
function getDiscountPercentage(price, discountPrice) {
    if (!discountPrice || discountPrice >= price) return 0;
    return Math.round(((price - discountPrice) / price) * 100);
}

/* Helper Ambil Produk Berdasarkan ID */
function getProductById(id) {
    return WEDAN_PRODUCTS.find(product => product.id === id) || WEDAN_PRODUCTS[0];
}