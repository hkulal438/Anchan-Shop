// =========================================================
// STORES THAT STOCK ANCHAN PRODUCTS
// From Anchan Ayurvedic Industries' official stockist list
// (public/stockist-list.pdf). Edit here to add or change a store.
// =========================================================

export const STORE_LIST_PDF = "/stockist-list.pdf";

export const storeCities = [
  {
    city: "Mangalore",
    stores: [
      { name: "M/s Shah & Co", address: "Hampankatta, Mangalore", phones: ["9980909084"] },
      { name: "M/s Vivek Traders", address: "Dhanvanthari Sadan, Dhanvanthari Nagar, Near Vitoba Temple, Mangalore", phones: ["9880073178"] },
      { name: "Avigna Agencies", address: "Kankanadi, Mangalore – 575002", phones: ["8867412925"] },
      { name: "Pragathi Enterprises", address: "'Sri Devikripa' Bunts Hostel, Mangalore", phones: ["9844800326"] },
      { name: "Dr. Ganesh Bhat – Yoga Therapy Centre", address: "City Point Building, Room No. 301, Navabharath Circle, Kodialbail, Mangalore – 3", phones: [] },
      { name: "Nadkas Ayurveda Pharmacy", address: "17-8-506/2, Marciella Castle, Valencia, Mangalore – 575002", phones: ["8147042666"] },
      { name: "M/s Amritha Aushadalaya", address: "Ganesh Mahal Building, K. S. Rao Road, Under Unity Medical, Mangalore", phones: ["9590514999"] },
    ],
  },
  {
    city: "Surathkal",
    stores: [
      { name: "M/s Vishwas Ayurvedic Medical", address: "Main Road, Surathkal", phones: ["7899494315"] },
      { name: "Deendayal Ayu. Medicals", address: "Opp. Karnataka Bank, Near Post, Main Road, Surathkal", phones: ["9845377792"] },
    ],
  },
  {
    city: "Udupi",
    stores: [
      { name: "Geetha Agencies", address: "P.O. Hangarkatte, Udupi Tq – 576218", phones: ["9945184261"] },
      { name: "Deepa Agencies", address: "Krishna Kripa Complex, Near Bus Stand, Udupi – 576101", phones: ["8105815440"] },
      { name: "M/s S.P. Distributors", address: "Opposite Fire Station, Udupi – 576103", phones: ["9880143804"] },
      { name: "M/s Srinidhi Enterprises", address: "Vijayathara Complex, Gondibail, Udupi – 2", phones: ["9449920235"] },
      { name: "Shrinidhi Medicals", address: "Maruthi Veethika, Udupi – 576101", phones: [] },
      { name: "M/s Sri Durga Distributors", address: "Sri Ram Arcade Building, Ground Floor, Opp. Head Post Office, Udupi", phones: ["9845321626"] },
    ],
  },
  {
    city: "Padubidri",
    stores: [
      { name: "Pt. Thoma Poojary & Sons", address: "General Merchant, Padubidri, Udupi Dist – 574111", phones: ["9980019381"] },
      { name: "Dr. N. T. Anchan – Anchan Clinic", address: "Main Road, Padubidri – 574111", phones: ["9448445440"] },
      { name: "Deekshitha Traders", address: "Padubidri – 574111", phones: ["9980144021"] },
    ],
  },
  {
    city: "Kinnigoli",
    stores: [
      { name: "M/s Laxmi Ganesh Enterprises", address: "Kathyayini Building, 1st Floor, Moorukaveri, Kinnigoli", phones: ["9972738551"] },
      { name: "M/s Namana Ayurvedic", address: "Kinnigoli", phones: ["9108846554"] },
    ],
  },
  {
    city: "Karkala",
    stores: [
      { name: "Yekkara Life Sciences Pvt Ltd", address: "1/80 Vanashri, Renjala, Karkala – 574114", phones: ["9448608426"] },
      { name: "M/s Hitha Ayur. Medicals", address: "Market Road, Karkala", phones: ["9880100101"] },
    ],
  },
  {
    city: "Mysore",
    stores: [
      { name: "M/s Sri Datta Ayurvedalaya", address: "No. 1224, Irwin Road, Mysore – 570001", phones: ["9448838287"] },
      { name: "M/s Ashwini Ayurveda Marketing", address: "17th 3rd Cross, Shankarmat Road, Fort Mohalla Agrahara, Mysore – 570004", phones: ["7052897235"] },
      { name: "Sri Dhanvanthari Ayur. Centre", address: "No. 1458/1, Kabeer Road, Mandi Mohalla, Mysore", phones: ["7829173031"] },
    ],
  },
  {
    city: "Mumbai",
    stores: [
      { name: "Dr. Ranjan Shenava", address: "S.G. Bharve, Opp. Bldg No. 151, Behind Hotel Sheethal, Kurla East, Mumbai – 24", phones: ["09892697787"] },
    ],
  },
  {
    city: "Bangalore",
    stores: [
      { name: "M/s Prashanthi Ayurvedic Centre", address: "No. 31, Chord Road, 2nd Block, Rajajinagar, Bangalore", phones: ["9900041105", "9945577193"] },
      { name: "M/s Sarvahitha Ayurveda Pvt Ltd", address: "Plot No. 93/23, Industrial Suburb, Behind Karnataka Soaps & Detergents Ltd, Yeshwanthpura, Bangalore", phones: ["7204848493", "9731447788"] },
      { name: "M/s Swarna Ayurvedic", address: "#161/2, 3rd Main Road, Chamarajpete, Bangalore – 560018", phones: ["9916164941"] },
      { name: "Dr. K. Krishnamurthi – Chaya Clinic", address: "Jnana Bharathi Road, 1st Cross, Priyadarshini Layout, Moodalapalya, Bangalore – 560010", phones: ["9886368840"] },
      { name: "M/s Bangalore Ayurvedic Centre", address: "No. 20, Vishwanath Hegde, Dhanvanthari Road, Majestic, Bangalore – 09", phones: ["9845587171"] },
      { name: "M/s Guru Ayurvedic Agencies", address: "No. 740, 59th Cross, 5th Block, Bhashyam Circle, Rajajinagar, Bangalore", phones: ["9611467341"] },
    ],
  },
  {
    city: "Shimoga",
    stores: [
      { name: "M/s Dhanvanthari Enterprises", address: "Meghana Hospital Road, Near Ganapathi Temple, Shimoga – 577201", phones: ["9480279814"] },
      { name: "Dr. Ambarish – Dhanvantari Sanjeevini Aushadhalaya", address: "Sri Matada Raste, Bandigudi, Hariharapura – 577120", phones: ["9606165598"] },
      { name: "Sri Tulasi Ayurvedalaya", address: "Behind Shani Mahatma Temple, No. 337, 3rd Cross, Park Extension, Durgigudi, Shimoga – 577201", phones: ["9740038673"] },
    ],
  },
  {
    city: "Koppa",
    stores: [
      { name: "M/s Subba Rao Medicals", address: "Chemists & Druggists, Main Road, P.O. Koppa – 577126", phones: ["9448759267"] },
      { name: "M/s Adithi Sri Sharadamba Ayurveda Infertility Clinic", address: "Mahalaxmi Complex, Opp. Karnataka Bank, Main Road, Koppa – 577126", phones: ["9880676738"] },
    ],
  },
  {
    city: "Sringeri",
    stores: [
      { name: "Adithi Sri Sharadamba Ayurveda Ashrama", address: "Harihara Street, Sringeri – 577139", phones: ["9880676738"] },
      { name: "M/s Srikanth Medicals", address: "Chemists & Druggists, P.O. Sringeri – 577139", phones: ["9482561181"] },
      { name: "M/s Keshava Medicals", address: "P.O. Sringeri, Chikmagalore Dist – 577139", phones: ["9481353107"] },
    ],
  },
  {
    city: "Honnavara",
    stores: [
      { name: "Kalyanpura Brothers", address: "Chemists & Druggists, Honnavara", phones: ["9481222476"] },
      { name: "Laxmi Ayur Medicals (Kamath Pharma)", address: "Bazar Road, P.O. Honnavara", phones: ["9449787263"] },
      { name: "Annapoorna Medical & General Stores", address: "Near Maruti Temple and Synd Bank, N.H. 17, Haldipura, Honnavara – 581327", phones: ["9448607877"] },
    ],
  },
  {
    city: "Kundapura",
    stores: [
      { name: "M/s Spoorthi General Agencies", address: "No. 200/2, East Block, Kharvikeri Road, Kundapura – 576201", phones: ["9448984035"] },
      { name: "Chandana Agencies", address: "State Building, Main Road, Opp. Hotel Diplomat, Kundapura – 576002", phones: ["9986514730"] },
    ],
  },
  {
    city: "Sirsi",
    stores: [
      { name: "M/s Dhanya Pharma", address: "Godavemane Building, Ground Floor, AYUSH Bldg, Chowkimutt, Sirsi – 581402", phones: ["9242114981", "8073163276"] },
    ],
  },
  {
    city: "Kasaragod",
    stores: [
      { name: "Joshi Ayurvedic", address: "Main Road, P.O. Kumble, Kasaragod", phones: ["8590288684"] },
      { name: "M/s Vishwa Pharma", address: "Nooji Complex, Upper Bazar, Badiadka, Post Perdala – 671551, Kasaragod Dist", phones: ["09495654041"] },
    ],
  },
  {
    city: "Chikkamagaluru",
    stores: [
      { name: "N S Enterprises", address: "Ground Floor, Opposite Ranganatha Swamy Temple, Ward No. 28, Chikkamagaluru, Karnataka – 577101", phones: ["8660596036"] },
    ],
  },
  {
    city: "Puttur",
    stores: [
      { name: "M/s Akshaya Distributors", address: "1-V-17-1-4-44/A-0-1, Pangalai Road, Kallare, Puttur D.K. – 574202", phones: ["9741699332"] },
      { name: "Sri Datta Ayu. Medicals", address: "Opp. Sridhar Bhat Bros., Puttur – 574201", phones: [] },
      { name: "M/s A. Dayananda Pai", address: "Court Road, Puttur", phones: ["9741316345"] },
    ],
  },
  {
    city: "Hassan",
    stores: [
      { name: "S S Enterprises", address: "Vijayanagar 2nd Stage, Belur Road, Hassan – 573201", phones: ["9844485014"] },
      { name: "M/s Sri Krishna Stores", address: "Ayurveda Medicine Merchant, Municipal Office Road, Hassan – 573201", phones: ["7022807527", "7483142894"] },
      { name: "M/s Girish Agencies", address: "1st Floor, Sri Krishna Bldg, Subhash Square, Hassan – 573201", phones: ["9342509270"] },
      { name: "M/s S.D.M. Ayurvedic Hospital Pharmacy", address: "P.B. No. 164, B.M. Road, Thanneruhalla, Hassan – 573201", phones: ["8310276412"] },
      { name: "Dr. Narayan Prakash – Hitha Ayurveda", address: "Sampige Road, K.R. Puram, Hassan – 573201", phones: ["9902614737"] },
      { name: "Dr. Nayan Kumar – Vatsa Ayurvedic Clinic", address: "Near Janatha Bazar, SJP Road, K.R. Puram, Hassan – 573201", phones: ["8197589426"] },
    ],
  },
  {
    city: "Tumkur",
    stores: [
      { name: "Achala Ayurveda", address: "Adiga Building, 1 'B' Link Road, Maruthinagar, Opp. PNT Quarters, Shettihalli Main Road – 572102", phones: ["9986653899"] },
      { name: "Sri Sathyanarayanayya K V – Saptagiri Granthige Angadi", address: "Madhugiri, Tumkur Dist – 572132", phones: ["9341108805", "9353476200"] },
    ],
  },
  {
    city: "Moodabidri",
    stores: [
      { name: "M/s Medical Centre", address: "Main Road, Moodabidri", phones: ["9113660244"] },
      { name: "M/s Sheetal Pharma", address: "Door No. 1-122/5, 1st Floor, Veerenya Building, Narampady, Moodabidri – 574227", phones: ["9164470410", "8762125363"] },
      { name: "M/s Koggan Mallya Pooja Stores", address: "Moodabidri", phones: ["9845140542"] },
    ],
  },
  {
    city: "Horanadu",
    stores: [
      { name: "Sri D.S. Rajendra Prasad Hegde", address: "Malenada Siri Annapurna Complex, Temple Back, Horanadu, Chikmagalore Dist – 577181", phones: ["9449158233"] },
    ],
  },
  {
    city: "Belthangadi",
    stores: [
      { name: "Sri K.V. Shenoy", address: "Near Bus Stand, Belthangadi", phones: ["9448300864"] },
    ],
  },
];

export const storeCount = storeCities.reduce((n, c) => n + c.stores.length, 0);

// Google Maps search for a store (no key needed)
export const mapsLink = (store, city) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${store.name}, ${store.address}, ${city}`)}`;

export const mapsEmbed = (query) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=13&output=embed`;
