// NS HOME 계절 상품 데이터베이스 (총 6개 라인업)
const PRODUCTS = [
  {
    id: "ns-knee-blanket-gray",
    name: "NS 코지 극세사 무릎담요 (코지 그레이)",
    subtitle: "모던하고 차분한 북유럽 무드 • 100x150cm 감성 포근 무릎담요",
    season: "winter",
    isBest: true,
    isNew: true,
    price: 26000,
    rating: 4.98,
    reviewCount: 426,
    images: [
      "images/cozy-knee-gray.jpg"
    ],
    detailImages: [
      "images/detail/cozy-20261226/01.png",
      "images/detail/cozy-20261226/blanket-loop.mp4",
      "images/detail/cozy-20261226/02.png",
      "images/detail/cozy-20261226/03.png",
      "images/detail/cozy-20261226/knee-ad-loop.mp4",
      "images/detail/cozy-20261226/04.png",
      "images/detail/cozy-20261226/05.png",
      "images/detail/cozy-20261226/06.png",
      "images/detail/cozy-20261226/07.png",
      "images/detail/cozy-20261226/08.png?v=updated12"
    ],
    badge: "베스트 1위",
    tags: ["무릎담요", "극세사섬유", "코지그레이", "차량/캠핑용", "사무실/소파용"],
    description: "어떤 인테리어에도 세련되게 어울리는 코지 그레이 컬러입니다. 털 빠짐 없이 부드럽고 가벼우며, 랩탑 작업이나 독서, 차박 및 캠핑 시 간편하게 둘러주기 가장 알맞은 볼륨감으로 제작되었습니다.",
    colors: [
      { name: "코지 그레이", hex: "#C7C9CC", extraPrice: 0 },
      { name: "코지 베이지", hex: "#EAE0D0", extraPrice: 0 },
      { name: "코지 블루", hex: "#8DA4C4", extraPrice: 0 }
    ],
    sizes: [
      { name: "무릎담요 (100 x 150cm)", extraPrice: 0 }
    ],
    details: [
      { label: "상품명", value: "NS 코지 극세사 무릎담요" },
      { label: "규격/사이즈", value: "무릎담요 (100 x 150cm)" },
      { label: "소재", value: "폴리에스터 100%" },
      { label: "마감", value: "헤링본 엣지 파이핑 세련된 밴딩 마감" },
      { label: "제조자", value: "NS HOME OEM 제품" },
      { label: "수입자", value: "NS HOME" },
      { label: "제조국", value: "중국" },
      { label: "품질보증기준", value: "초기 제품 하자 시 100% 교환. 관계 법령에 따른 청약철회·환불 권리는 별도로 보장됩니다." },
      { label: "A/S 책임자 및 전화번호", value: "NS HOME 고객센터 070-4517-3352" },
      { label: "세탁방법", value: "세탁망 사용 울코스 찬물 세탁, 자연 건조 권장" }
    ]
  },
  {
    id: "ns-knee-blanket-beige",
    name: "NS 코지 극세사 무릎담요 (코지 베이지)",
    subtitle: "닿는 순간 차오르는 따스함 • 100x150cm 감성 포근 무릎담요",
    season: "winter",
    isBest: true,
    isNew: true,
    price: 26000,
    rating: 4.95,
    reviewCount: 382,
    images: [
      "images/cozy-knee-beige.jpg"
    ],
    detailImages: [
      "images/detail/cozy-20261226/01.png",
      "images/detail/cozy-20261226/blanket-loop.mp4",
      "images/detail/cozy-20261226/02.png",
      "images/detail/cozy-20261226/03.png",
      "images/detail/cozy-20261226/knee-ad-loop.mp4",
      "images/detail/cozy-20261226/04.png",
      "images/detail/cozy-20261226/05.png",
      "images/detail/cozy-20261226/06.png",
      "images/detail/cozy-20261226/07.png",
      "images/detail/cozy-20261226/08.png?v=updated12"
    ],
    badge: "인기 추천",
    tags: ["무릎담요", "극세사섬유", "코지베이지", "기계세탁", "사무실/소파용"],
    description: "NS HOME 3 COLORS LAP BLANKET 컬렉션의 대표 컬러 코지 베이지입니다. 촘촘하고 부드러운 극세사 섬유 사이에 미세한 공기층이 형성되어 몸 주변의 온기를 붙잡아 따뜻하게 감싸줍니다. 거실 소파, 사무실, 학교 등 머무는 곳 어디서나 가볍고 포근하게 체온을 지켜줍니다.",
    colors: [
      { name: "코지 베이지", hex: "#EAE0D0", extraPrice: 0 },
      { name: "코지 그레이", hex: "#C7C9CC", extraPrice: 0 },
      { name: "코지 블루", hex: "#8DA4C4", extraPrice: 0 }
    ],
    sizes: [
      { name: "무릎담요 (100 x 150cm)", extraPrice: 0 }
    ],
    details: [
      { label: "상품명", value: "NS 코지 극세사 무릎담요" },
      { label: "규격/사이즈", value: "무릎담요 (100 x 150cm)" },
      { label: "소재", value: "폴리에스터 100%" },
      { label: "마감", value: "헤링본 엣지 파이핑 세련된 밴딩 마감" },
      { label: "제조자", value: "NS HOME OEM 제품" },
      { label: "수입자", value: "NS HOME" },
      { label: "제조국", value: "중국" },
      { label: "품질보증기준", value: "초기 제품 하자 시 100% 교환. 관계 법령에 따른 청약철회·환불 권리는 별도로 보장됩니다." },
      { label: "A/S 책임자 및 전화번호", value: "NS HOME 고객센터 070-4517-3352" },
      { label: "세탁방법", value: "세탁망 사용 울코스 찬물 세탁, 자연 건조 권장" }
    ]
  },
  {
    id: "ns-knee-blanket-blue",
    name: "NS 코지 극세사 무릎담요 (코지 블루)",
    subtitle: "화사하고 포근한 파스텔 톤 • 100x150cm 감성 포근 무릎담요",
    season: "winter",
    isBest: false,
    isNew: true,
    price: 26000,
    rating: 4.9,
    reviewCount: 185,
    images: [
      "images/cozy-knee-blue.jpg"
    ],
    detailImages: [
      "images/detail/cozy-20261226/01.png",
      "images/detail/cozy-20261226/blanket-loop.mp4",
      "images/detail/cozy-20261226/02.png",
      "images/detail/cozy-20261226/03.png",
      "images/detail/cozy-20261226/knee-ad-loop.mp4",
      "images/detail/cozy-20261226/04.png",
      "images/detail/cozy-20261226/05.png",
      "images/detail/cozy-20261226/06.png",
      "images/detail/cozy-20261226/07.png",
      "images/detail/cozy-20261226/08.png?v=updated12"
    ],
    badge: "시즌 신상",
    tags: ["무릎담요", "극세사섬유", "코지블루", "감성홈카페", "학생/사무실"],
    description: "은은하고 고급스러운 톤다운 파스텔 블루 컬러로 공간에 화사한 생기를 불어넣어 줍니다. 도톰한 볼륨감과 가벼운 무게감으로 오랜 시간 무릎 위에 얹어두어도 편안합니다.",
    colors: [
      { name: "코지 블루", hex: "#8DA4C4", extraPrice: 0 },
      { name: "코지 베이지", hex: "#EAE0D0", extraPrice: 0 },
      { name: "코지 그레이", hex: "#C7C9CC", extraPrice: 0 }
    ],
    sizes: [
      { name: "무릎담요 (100 x 150cm)", extraPrice: 0 }
    ],
    details: [
      { label: "상품명", value: "NS 코지 극세사 무릎담요" },
      { label: "규격/사이즈", value: "무릎담요 (100 x 150cm)" },
      { label: "소재", value: "폴리에스터 100%" },
      { label: "마감", value: "헤링본 엣지 파이핑 세련된 밴딩 마감" },
      { label: "제조자", value: "NS HOME OEM 제품" },
      { label: "수입자", value: "NS HOME" },
      { label: "제조국", value: "중국" },
      { label: "품질보증기준", value: "초기 제품 하자 시 100% 교환. 관계 법령에 따른 청약철회·환불 권리는 별도로 보장됩니다." },
      { label: "A/S 책임자 및 전화번호", value: "NS HOME 고객센터 070-4517-3352" },
      { label: "세탁방법", value: "세탁망 사용 울코스 찬물 세탁, 자연 건조 권장" }
    ]
  },
  {
    id: "ns-sofa-bed-cream",
    name: "NS 코지 소파 & 침구용 담요 (크림베이지)",
    subtitle: "포근하고 아늑한 대형 극세사 담요 • 소파 & 침구용",
    season: "winter",
    isBest: true,
    isNew: true,
    price: 42000,
    rating: 4.97,
    reviewCount: 312,
    images: [
      "images/sofa_bed_cream_beige.jpg"
    ],
    detailImages: [
      "images/detail/knee_detail_07.png",
      "images/detail/bedding-neck-down-loop.mp4",
      "images/detail/knee_detail_08.png",
      "images/detail/knee_detail_09.png",
      "images/detail/knee_detail_10.png",
      "images/detail/knee_detail_11.png",
      "images/detail/knee_detail_12.png",
      "images/detail/knee_detail_13.png",
      "images/detail/knee_detail_14.png",
      "images/detail/knee_detail_15.png"
    ],
    badge: "소파&침구 베스트",
    tags: ["소파침구용", "극세사담요", "크림베이지", "침대이불", "대형블랭킷"],
    description: "편안한 휴식을 위해 섬유의 밀도와 촉감까지 세심하게 제작된 NS HOME 소파 & 침구용 프리미엄 극세사 담요입니다. 넉넉한 싱글/더블 사이즈로 소파 위 휴식부터 침실 베딩, 캠핑까지 사계절 내내 풍성한 온기를 전합니다.",
    colors: [
      { name: "크림베이지", hex: "#F3ECE2", extraPrice: 0 },
      { name: "모던 그레이", hex: "#8A8D91", extraPrice: 0 },
      { name: "포레스트 그린", hex: "#4B6B61", extraPrice: 0 }
    ],
    sizes: [
      { name: "싱글 (150 x 200cm)", extraPrice: 0 },
      { name: "더블 (180 x 200cm)", extraPrice: 7000 }
    ],
    details: [
      { label: "상품명", value: "NS 코지 소파 & 침구용 극세사 담요" },
      { label: "규격/사이즈", value: "싱글 150x200cm (42,000원) / 더블 180x200cm (49,000원)" },
      { label: "소재", value: "폴리에스터 100%" },
      { label: "마감", value: "헤링본 엣지 파이핑 세련된 밴딩 마감" },
      { label: "제조자", value: "NS HOME OEM 제품" },
      { label: "수입자", value: "NS HOME" },
      { label: "제조국", value: "중국" },
      { label: "품질보증기준", value: "초기 제품 하자 시 100% 교환. 관계 법령에 따른 청약철회·환불 권리는 별도로 보장됩니다." },
      { label: "A/S 책임자 및 전화번호", value: "NS HOME 고객센터 070-4517-3352" },
      { label: "세탁방법", value: "세탁망 사용 울코스 찬물 세탁, 자연 건조 권장" }
    ]
  },
  {
    id: "ns-sofa-bed-gray",
    name: "NS 코지 소파 & 침구용 담요 (모던 그레이)",
    subtitle: "모던하고 차분한 북유럽 감성 • 소파 & 침구용 대형 극세사 담요",
    season: "winter",
    isBest: true,
    isNew: true,
    price: 42000,
    rating: 4.95,
    reviewCount: 268,
    images: [
      "images/sofa_bed_modern_gray.jpg"
    ],
    detailImages: [
      "images/detail/knee_detail_07.png",
      "images/detail/bedding-neck-down-loop.mp4",
      "images/detail/knee_detail_08.png",
      "images/detail/knee_detail_09.png",
      "images/detail/knee_detail_10.png",
      "images/detail/knee_detail_11.png",
      "images/detail/knee_detail_12.png",
      "images/detail/knee_detail_13.png",
      "images/detail/knee_detail_14.png",
      "images/detail/knee_detail_15.png"
    ],
    badge: "인기 컬러",
    tags: ["소파침구용", "극세사담요", "모던그레이", "차박캠핑", "거실인테리어"],
    description: "모던하고 정제된 그레이 컬러로 거실 소파나 침실 어느 공간에나 세련되게 어우러집니다. 고밀도 섬유가 공기를 머금어 덮었을 때 체온을 오래도록 따뜻하게 유지시켜 줍니다.",
    colors: [
      { name: "모던 그레이", hex: "#8A8D91", extraPrice: 0 },
      { name: "크림베이지", hex: "#F3ECE2", extraPrice: 0 },
      { name: "포레스트 그린", hex: "#4B6B61", extraPrice: 0 }
    ],
    sizes: [
      { name: "싱글 (150 x 200cm)", extraPrice: 0 },
      { name: "더블 (180 x 200cm)", extraPrice: 7000 }
    ],
    details: [
      { label: "상품명", value: "NS 코지 소파 & 침구용 극세사 담요" },
      { label: "규격/사이즈", value: "싱글 150x200cm (42,000원) / 더블 180x200cm (49,000원)" },
      { label: "소재", value: "폴리에스터 100%" },
      { label: "마감", value: "헤링본 엣지 파이핑 세련된 밴딩 마감" },
      { label: "제조자", value: "NS HOME OEM 제품" },
      { label: "수입자", value: "NS HOME" },
      { label: "제조국", value: "중국" },
      { label: "품질보증기준", value: "초기 제품 하자 시 100% 교환. 관계 법령에 따른 청약철회·환불 권리는 별도로 보장됩니다." },
      { label: "A/S 책임자 및 전화번호", value: "NS HOME 고객센터 070-4517-3352" },
      { label: "세탁방법", value: "세탁망 사용 울코스 찬물 세탁, 자연 건조 권장" }
    ]
  },
  {
    id: "ns-sofa-bed-green",
    name: "NS 코지 소파 & 침구용 담요 (포레스트 그린)",
    subtitle: "싱그러운 숲속의 휴식을 담은 • 소파 & 침구용 대형 극세사 담요",
    season: "winter",
    isBest: false,
    isNew: true,
    price: 42000,
    rating: 4.93,
    reviewCount: 194,
    images: [
      "images/sofa_bed_forest_green.jpg"
    ],
    detailImages: [
      "images/detail/knee_detail_07.png",
      "images/detail/bedding-neck-down-loop.mp4",
      "images/detail/knee_detail_08.png",
      "images/detail/knee_detail_09.png",
      "images/detail/knee_detail_10.png",
      "images/detail/knee_detail_11.png",
      "images/detail/knee_detail_12.png",
      "images/detail/knee_detail_13.png",
      "images/detail/knee_detail_14.png",
      "images/detail/knee_detail_15.png"
    ],
    badge: "신규 컬러",
    tags: ["소파침구용", "극세사담요", "포레스트그린", "감성침실", "사계절담요"],
    description: "깊고 안정감 있는 포레스트 그린 컬러로 공간에 자연의 편안함을 선사합니다. 부드러운 극세사 촉감과 탄탄한 복원력으로 세탁 후에도 처음 상태 그대로 부드러움을 유지합니다.",
    colors: [
      { name: "포레스트 그린", hex: "#4B6B61", extraPrice: 0 },
      { name: "크림베이지", hex: "#F3ECE2", extraPrice: 0 },
      { name: "모던 그레이", hex: "#8A8D91", extraPrice: 0 }
    ],
    sizes: [
      { name: "싱글 (150 x 200cm)", extraPrice: 0 },
      { name: "더블 (180 x 200cm)", extraPrice: 7000 }
    ],
    details: [
      { label: "상품명", value: "NS 코지 소파 & 침구용 극세사 담요" },
      { label: "규격/사이즈", value: "싱글 150x200cm (42,000원) / 더블 180x200cm (49,000원)" },
      { label: "소재", value: "폴리에스터 100%" },
      { label: "마감", value: "헤링본 엣지 파이핑 세련된 밴딩 마감" },
      { label: "제조자", value: "NS HOME OEM 제품" },
      { label: "수입자", value: "NS HOME" },
      { label: "제조국", value: "중국" },
      { label: "품질보증기준", value: "초기 제품 하자 시 100% 교환. 관계 법령에 따른 청약철회·환불 권리는 별도로 보장됩니다." },
      { label: "A/S 책임자 및 전화번호", value: "NS HOME 고객센터 070-4517-3352" },
      { label: "세탁방법", value: "세탁망 사용 울코스 찬물 세탁, 자연 건조 권장" }
    ]
  }
];

// 고객 실제 리뷰 데이터
const REVIEWS = [
  {
    author: "김*진 님 (공식몰 실구매자)",
    product: "NS 코지 극세사 무릎담요 (코지 베이지)",
    rating: 5,
    date: "2024.11.02",
    title: "보들보들함이 차원이 달라요! 털 빠짐 전혀 없음",
    content: "사무실에서 쓰려고 코지 베이지 샀는데 살결 닿는 순간 온기가 확 올라와요. 세탁기 울코스로 돌려도 털 뭉침이나 빠짐 1도 없고 테두리 파이핑 마감도 너무 깔끔합니다. 소파용으로 그레이도 하나 더 주문했어요!",
    verified: true
  },
  {
    author: "정*희 님 (공식몰 구매자)",
    product: "NS 코지 극세사 무릎담요 (코지 그레이)",
    rating: 5,
    date: "2024.11.10",
    title: "강아지가 이 담요만 보면 올라와서 자요 ㅎㅎ",
    content: "너무 두껍지 않고 딱 가볍게 포근해서 컴퓨터 할 때 무릎에 덮기 딱 좋아요. 색상도 튀지 않고 모던해서 거실 인테리어 해치지 않아서 대만족입니다.",
    verified: true
  }
];

const retiredProductIds = new Set(['ns-blanket-cashmere', 'ns-summer-parasol', 'ns-summer-neck-cooler']);
