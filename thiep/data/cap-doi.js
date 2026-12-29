/* All the wording that changes from one wedding to the next lives here.
   Every text exists in vi, fr and en. "date: null" shows "to be confirmed" everywhere. */
window.COUPLES = {

  /* ---------- Chez nous demo: an invented couple and venue ---------- */
  "demo": {
    demo: true,
    a: "Hoài An", b: "Gia Khánh",
    date: "2027-12-18T15:30:00+07:00", end: "2027-12-18T22:00:00+07:00",
    lunar: { vi: "Ngày 21 tháng 11 năm Đinh Mùi", fr: "21e jour du 11e mois lunaire, année Đinh Mùi", en: "21st day of the 11th lunar month, year of Đinh Mùi" },
    rsvpBy: "2027-11-20T12:00:00+07:00",
    rsvpEndpoint: "",
    parents: [
      { side: { vi: "Nhà gái", fr: "Famille de la mariée", en: "Bride’s family" }, n: ["Trần Quốc Bảo", "Lê Thu Hà"] },
      { side: { vi: "Nhà trai", fr: "Famille du marié", en: "Groom’s family" }, n: ["Phạm Đức Long", "Vũ Mai Lan"] }
    ],
    place: {
      name: { vi: "Nhà vườn Hiên Nắng", fr: "Maison-jardin Hiên Nắng", en: "Hiên Nắng garden house" },
      address: { vi: "Phường Tây Hồ, Hà Nội (địa điểm minh hoạ)", fr: "Tây Hồ, Hanoï (lieu fictif)", en: "Tây Hồ, Hanoi (sample venue)" },
      map: "Tây Hồ, Hà Nội"
    },
    story: [
      { t: { vi: "Mùa thu 2021", fr: "Automne 2021", en: "Autumn 2021" },
        p: { vi: "Hai đứa cùng trú mưa dưới một mái hiên phố Phan Đình Phùng. Mưa tạnh, chẳng ai chịu về trước.", fr: "Une averse, le même auvent rue Phan Đình Phùng. La pluie s’est arrêtée, aucun de nous n’est parti.", en: "A downpour, and the same awning on Phan Đình Phùng street. The rain stopped. Neither of us left." } },
      { t: { vi: "Tết 2024", fr: "Têt 2024", en: "Tết 2024" },
        p: { vi: "Khánh về nhà An gói bánh chưng lần đầu. Bánh méo, nhưng bà ngoại khen khéo.", fr: "Khánh prépare son premier bánh chưng chez An. Il est tout de travers, et grand-mère le trouve parfait.", en: "Khánh wrapped his first bánh chưng with An’s family. It came out crooked. Grandma called it perfect." } },
      { t: { vi: "Mùa hè 2026", fr: "Été 2026", en: "Summer 2026" },
        p: { vi: "Một câu hỏi ngắn trên ban công, và một chữ “ừ” còn ngắn hơn.", fr: "Une petite question sur le balcon, et un « oui » plus court encore.", en: "A short question on the balcony, and an even shorter yes." } }
    ],
    programme: [
      { h: "15:30", t: { vi: "Đón khách", fr: "Accueil", en: "Welcome" }, p: { vi: "Trà sen và mứt gừng ngoài vườn", fr: "Thé au lotus et gingembre confit au jardin", en: "Lotus tea and candied ginger in the garden" } },
      { h: "16:30", t: { vi: "Lễ thành hôn", fr: "Cérémonie", en: "Ceremony" }, p: { vi: "Hai gia đình cùng thắp đèn", fr: "Les deux familles allument les bougies", en: "Both families light the candles" } },
      { h: "18:00", t: { vi: "Tiệc tối", fr: "Dîner", en: "Dinner" }, p: { vi: "Mâm cỗ Hà Nội, tám người một bàn", fr: "Un repas de fête hanoïen, par tables de huit", en: "A Hanoi feast, eight to a table" } },
      { h: "20:30", t: { vi: "Âm nhạc", fr: "Musique", en: "Music" }, p: { vi: "Mời cả cô chú cùng nhảy", fr: "Tout le monde danse, oncles et tantes compris", en: "Everyone dances, aunties and uncles included" } }
    ],
    dress: { vi: "Áo dài hoặc lễ phục, theo bảng màu dưới đây. Tháng 12 Hà Nội lạnh, nhớ mang áo khoác.", fr: "Áo dài ou tenue de cérémonie, dans ces couleurs. Il fait frais à Hanoï en décembre, prévoyez un manteau.", en: "Áo dài or formal wear, in these colours. Hanoi is cool in December, so bring a coat." },
    travel: [
      { t: { vi: "Từ sân bay Nội Bài", fr: "Depuis l’aéroport de Nội Bài", en: "From Nội Bài airport" }, p: { vi: "Khoảng 40 phút đi xe. Hai gia đình có xe đón lúc 14:00.", fr: "Environ 40 minutes en voiture. Une navette part à 14 h.", en: "About 40 minutes by car. A shuttle leaves at 2 pm." } },
      { t: { vi: "Chỗ nghỉ", fr: "Où dormir", en: "Where to stay" }, p: { vi: "Có phòng giữ sẵn gần Hồ Tây. Hãy ghi trong lời nhắn nếu bạn cần.", fr: "Des chambres sont réservées près du lac de l’Ouest. Dites-le-nous dans votre message.", en: "Rooms are held near West Lake. Mention it in your message if you need one." } }
    ]
  }
};
