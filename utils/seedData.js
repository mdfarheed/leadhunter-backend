// Default business categories and professional WhatsApp templates (short, natural Hinglish) for outreach to businesses in BIG cities.
//
// Rules every template follows (enforced by tests/templates.test.js):
//   - exactly FIVE starter templates for each of the 14 message categories
//   - greeting is always "Namaste {{businessName}}," - no "Sir / Madam / Principal / Manager / Owner / Ji"
//   - short and direct: "Hum website aur mobile app banate hain" (we build websites and apps; no catalogue-design wording)
//   - no sender city ("Main ... se hoon"): the leads are in big cities, the sender's own town is not mentioned
//   - every message carries the sender's portfolio link ({{portfolioLink}}, set in Settings -> Profile), then the YES / STOP line and the signature
//   - no guaranteed-results, income or "get more customers" promises; medical categories avoid testimonials / results claims
//
// The admin CHOOSES a template (and can edit it) before opening WhatsApp. Nothing here sends a message.

const CATEGORIES = [
  ['Hospitals', 'hospitals', ['hospital'], 'Hospital'],
  ['Clinics', 'clinics', ['doctor'], 'Clinic'],
  ['Dental Clinics', 'dental clinics', ['dentist'], 'Dental Clinic'],
  ['Schools', 'schools', ['school'], 'School'],
  ['Colleges', 'colleges', ['university'], 'College'],
  ['Coaching Institutes', 'coaching institutes', [], 'School'],
  ['Beauty Parlours', 'beauty parlours', ['beauty_salon'], 'Beauty Parlour'],
  ['Salons', 'salons', ['hair_salon'], 'Salon'],
  ['Restaurants', 'restaurants', ['restaurant'], 'Restaurant'],
  ['Cafes', 'cafes', ['cafe'], 'Restaurant'],
  ['Hotels', 'hotels', ['lodging'], 'Hotel'],
  ['Marriage Gardens', 'marriage gardens', [], 'Hotel'],
  ['Real Estate Dealers', 'real estate dealers', ['real_estate_agency'], 'Real Estate'],
  ['Jewellery Shops', 'jewellery shops', ['jewelry_store'], 'E-commerce'],
  ['Furniture Shops', 'furniture shops', ['furniture_store'], 'E-commerce'],
  ['Gyms', 'gyms', ['gym'], 'General Business'],
  ['Automobile Dealers', 'automobile dealers', ['car_dealer'], 'General Business'],
  ['Medical Stores', 'medical stores', ['pharmacy'], 'Clinic'],
  ['Travel Agencies', 'travel agencies', ['travel_agency'], 'General Business'],
  ['Interior Designers', 'interior designers', [], 'General Business'],
  ['Architects', 'architects', [], 'General Business'],
  ['Photographers', 'photographers', [], 'General Business'],
  ['Event Planners', 'event planners', [], 'General Business'],
].map(([name, searchTerm, googleTypes, templateCategory]) => ({
  name,
  searchTerm,
  googleTypes,
  templateCategory,
}));

// Every message: short pitch -> portfolio link (from the sender's Settings -> Profile) -> YES / STOP line -> signature.
const PORTFOLIO = `Hamare kaam ke examples: {{portfolioLink}}`;
const CLOSING = `Interested hain to "YES" reply karein. Is tarah ke messages nahi chahiye to "STOP" likh dein.`;

const SIGNATURE = `

Regards,
{{developerName}}
Website & App Development`;

const slug = (c) => c.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const counters = {};
// T(category, name, body): seedKey is stable ("school-3") so re-running the seed never duplicates and customisations are never overwritten.
const T = (category, name, body) => {
  counters[category] = (counters[category] || 0) + 1;
  return {
    seedKey: `${slug(category)}-${counters[category]}`,
    name,
    category,
    body: `${body.trim()}\n\n${PORTFOLIO}\n\n${CLOSING}${SIGNATURE}`,
    isActive: true,
    isDefault: counters[category] === 1, // template #1 of each category is its default; the admin can change this in the UI
  };
};

const TEMPLATES = [

  // ---------- GENERAL BUSINESS ----------
  T('General Business', 'Website Introduction',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke liye ek clean, mobile-friendly website ban sakti hai jahan services, contact details aur location ek hi jagah mil jaye.`),
  T('General Business', 'WhatsApp Enquiry Button',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\nHum aisi website banate hain jahan visitor ek click mein aapko WhatsApp par enquiry bhej sake. {{businessName}} ke liye bhi yeh set up ho sakta hai.`),
  T('General Business', 'Services & Contact Page',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\nEk website par {{businessName}} ki services, timings aur contact details clearly dikh sakti hain, taaki log aapko online aasani se dhundh paayein.`),
  T('General Business', 'Portfolio & Photo Showcase',
    `Namaste {{businessName}},\n\nHum website banate hain jahan aapke kaam ki photos aur projects organised tareeke se dikhte hain.\n\n{{businessName}} ke liye ek sample layout share kar sakte hain.`),
  T('General Business', 'Requirement Discussion',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ko online kis cheez ki zarurat hai: website, app ya enquiry form? Aap requirement batayein, hum usi ke hisaab se suggestion denge.`),

  // ---------- SCHOOL ----------
  T('School', 'Website & Admission Enquiry',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke liye ek website ban sakti hai jisme admission enquiry form, courses aur school ki details parents ko ek jagah mil jayein.`),
  T('School', 'Parents Information Hub',
    `Namaste {{businessName}},\n\nHum school websites aur apps banate hain jahan notices, events, calendar aur contact details parents ko ek jagah dikhte hain.\n\n{{businessName}} ke liye bhi aisa system ban sakta hai.`),
  T('School', 'Gallery, Events & Achievements',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ki website par school ki photos, events aur achievements ek gallery mein dikhaye ja sakte hain.`),
  T('School', 'Mobile-Friendly School Website',
    `Namaste {{businessName}},\n\nAaj zyada tar parents school ki details mobile par dekhte hain.\n\nHum {{businessName}} ke liye fast aur mobile-friendly website bana sakte hain.`),
  T('School', 'Short Demo Request',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\nKya hum {{businessName}} ke liye ek chhota sample design share kar sakte hain?`),

  // ---------- COLLEGE ----------
  T('College', 'Courses & Admission Website',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke liye ek website ban sakti hai jisme courses, fees, eligibility aur admission ki jaankari students ko ek jagah mile.`),
  T('College', 'Student Enquiry & Counselling Form',
    `Namaste {{businessName}},\n\nHum aisi websites banate hain jisme students online enquiry ya counselling request bhej sakte hain.\n\n{{businessName}} ke liye bhi yeh form add ho sakta hai.`),
  T('College', 'Campus, Events & Notices',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ki website par campus photos, events aur notices ek organised tareeke se dikhaye ja sakte hain.`),
  T('College', 'Department & Faculty Pages',
    `Namaste {{businessName}},\n\nHum college websites mein department-wise pages aur faculty profiles banate hain.\n\n{{businessName}} ke liye bhi aisa structure ban sakta hai.`),
  T('College', 'Short Demo Request',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\nKya hum {{businessName}} ke liye ek chhota sample design share kar sakte hain?`),

  // ---------- HOSPITAL ----------
  T('Hospital', 'Patient Information Website',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke liye ek website ban sakti hai jisme departments, timings aur contact details patients ko ek jagah mil jayein.`),
  T('Hospital', 'Doctors & Departments Pages',
    `Namaste {{businessName}},\n\nHum hospital websites mein doctors aur departments ke alag pages banate hain.\n\n{{businessName}} ke liye bhi aisi website ban sakti hai.`),
  T('Hospital', 'Appointment Request Form',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ki website par online appointment request form add ho sakta hai, jo seedha aapke paas aaye.`),
  T('Hospital', 'Emergency Contact & Location',
    `Namaste {{businessName}},\n\nHum aisi website banate hain jahan emergency number, location aur directions turant dikhte hain.\n\n{{businessName}} ke liye bhi yeh ban sakta hai.`),
  T('Hospital', 'Health Awareness & Notices',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ki website par health awareness posts aur notices ke liye ek alag section ban sakta hai.`),

  // ---------- CLINIC ----------
  T('Clinic', 'Clinic Website with Timings',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke liye ek simple website ban sakti hai jisme timings, services aur contact details clearly dikhein.`),
  T('Clinic', 'Appointment Request Form',
    `Namaste {{businessName}},\n\nHum clinic websites par online appointment request form lagate hain.\n\n{{businessName}} ke liye bhi yeh set up ho sakta hai.`),
  T('Clinic', 'Doctor Profile & Services',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ki website par doctor ka profile, qualifications aur services ek professional tareeke se dikhaye ja sakte hain.`),
  T('Clinic', 'Location, Directions & Contact',
    `Namaste {{businessName}},\n\nHum aisi website banate hain jisme map, directions aur call button ek click par milte hain.\n\n{{businessName}} ke liye bhi yeh ban sakta hai.`),
  T('Clinic', 'Short Demo Request',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\nKya hum {{businessName}} ke liye ek chhota sample design share kar sakte hain?`),

  // ---------- DENTAL CLINIC ----------
  T('Dental Clinic', 'Treatments Information Website',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke liye ek website ban sakti hai jisme treatments ki jaankari aur contact details ek jagah mil jayein.`),
  T('Dental Clinic', 'Appointment Enquiry Form',
    `Namaste {{businessName}},\n\nHum dental clinic websites par appointment enquiry form lagate hain.\n\n{{businessName}} ke liye bhi yeh set up ho sakta hai.`),
  T('Dental Clinic', 'Clinic Gallery & Facilities',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ki website par clinic ki photos aur facilities ek gallery mein dikhaye ja sakte hain.`),
  T('Dental Clinic', 'Dental Care Tips Section',
    `Namaste {{businessName}},\n\nHum websites mein dental care tips ka ek section bhi banate hain, jo patients ko useful jaankari deta hai.\n\n{{businessName}} ke liye bhi yeh add ho sakta hai.`),
  T('Dental Clinic', 'Short Demo Request',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\nKya hum {{businessName}} ke liye ek chhota sample design share kar sakte hain?`),

  // ---------- SALON ----------
  T('Salon', 'Services & Price List Website',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke liye ek website ban sakti hai jisme services aur price list saaf tareeke se dikhein.`),
  T('Salon', 'Booking Enquiry via WhatsApp',
    `Namaste {{businessName}},\n\nHum salon websites par WhatsApp booking button lagate hain, jisse customer ek click mein appointment maang sake.\n\n{{businessName}} ke liye bhi yeh ban sakta hai.`),
  T('Salon', 'Photo Gallery & Styles',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ki website par aapke work aur styles ki photos ek gallery mein dikhayi ja sakti hain.`),
  T('Salon', 'Packages & Membership Page',
    `Namaste {{businessName}},\n\nHum salon websites mein packages aur membership ka alag page banate hain.\n\n{{businessName}} ke liye bhi aisa page ban sakta hai.`),
  T('Salon', 'Short Demo Request',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\nKya hum {{businessName}} ke liye ek chhota sample design share kar sakte hain?`),

  // ---------- BEAUTY PARLOUR ----------
  T('Beauty Parlour', 'Packages & Services Website',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke liye ek website ban sakti hai jisme packages aur services clearly dikhein.`),
  T('Beauty Parlour', 'Bridal Packages Showcase',
    `Namaste {{businessName}},\n\nHum parlour websites mein bridal packages ka alag showcase page banate hain.\n\n{{businessName}} ke liye bhi yeh ban sakta hai.`),
  T('Beauty Parlour', 'Appointment Enquiry on WhatsApp',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ki website par WhatsApp appointment button lag sakta hai, jisse customer seedha aapko message kar sake.`),
  T('Beauty Parlour', 'Gallery & Work Showcase',
    `Namaste {{businessName}},\n\nHum aisi website banate hain jisme aapke kaam ki photos ek sundar gallery mein dikhti hain.\n\n{{businessName}} ke liye bhi yeh ban sakta hai.`),
  T('Beauty Parlour', 'Short Demo Request',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\nKya hum {{businessName}} ke liye ek chhota sample design share kar sakte hain?`),

  // ---------- RESTAURANT ----------
  T('Restaurant', 'Digital Menu Website',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke liye ek website ban sakti hai jisme digital menu, photos aur contact details ek jagah milein.`),
  T('Restaurant', 'Table Booking Enquiry',
    `Namaste {{businessName}},\n\nHum restaurant websites par table booking enquiry form lagate hain.\n\n{{businessName}} ke liye bhi yeh set up ho sakta hai.`),
  T('Restaurant', 'WhatsApp Order Enquiry',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ki website par WhatsApp order button lag sakta hai, jisse customer seedha aapko message kar sake.`),
  T('Restaurant', 'Food Photos & Location',
    `Namaste {{businessName}},\n\nHum aisi website banate hain jisme khane ki photos, location aur timings clearly dikhte hain.\n\n{{businessName}} ke liye bhi yeh ban sakta hai.`),
  T('Restaurant', 'Events & Party Bookings',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ki website par party aur event bookings ke liye alag enquiry page ban sakta hai.`),

  // ---------- HOTEL ----------
  T('Hotel', 'Rooms & Facilities Website',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke liye ek website ban sakti hai jisme rooms, facilities aur rates ki jaankari ek jagah mile.`),
  T('Hotel', 'Booking Enquiry Form',
    `Namaste {{businessName}},\n\nHum hotel websites par booking enquiry form lagate hain.\n\n{{businessName}} ke liye bhi yeh set up ho sakta hai.`),
  T('Hotel', 'Photo Gallery & Nearby Places',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ki website par hotel ki photos aur nearby places ka section ban sakta hai.`),
  T('Hotel', 'Banquet & Event Enquiries',
    `Namaste {{businessName}},\n\nHum aisi website banate hain jisme banquet aur event ki enquiry alag se li ja sakti hai.\n\n{{businessName}} ke liye bhi yeh ban sakta hai.`),
  T('Hotel', 'Short Demo Request',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\nKya hum {{businessName}} ke liye ek chhota sample design share kar sakte hain?`),

  // ---------- REAL ESTATE ----------
  T('Real Estate', 'Property Listing Website',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke liye ek website ban sakti hai jisme properties photos aur details ke saath listed hon.`),
  T('Real Estate', 'Buyer Enquiry Form',
    `Namaste {{businessName}},\n\nHum real estate websites par buyer enquiry form lagate hain, jo seedha aapke paas aata hai.\n\n{{businessName}} ke liye bhi yeh set up ho sakta hai.`),
  T('Real Estate', 'Project & Brochure Pages',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke projects ke liye alag pages aur downloadable brochure ban sakta hai.`),
  T('Real Estate', 'Location Map & Photo Gallery',
    `Namaste {{businessName}},\n\nHum property pages par location map aur photo gallery add karte hain.\n\n{{businessName}} ke liye bhi yeh ban sakta hai.`),
  T('Real Estate', 'Short Demo Request',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\nKya hum {{businessName}} ke liye ek chhota sample design share kar sakte hain?`),

  // ---------- E-COMMERCE ----------
  T('E-commerce', 'Online Product Catalogue',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke products ke liye ek online catalogue website ban sakti hai, jahan customer photos aur details dekh sake.`),
  T('E-commerce', 'Online Store with Orders',
    `Namaste {{businessName}},\n\nHum online store websites banate hain jahan customer seedha order kar sakta hai.\n\n{{businessName}} ke liye bhi yeh ban sakta hai.`),
  T('E-commerce', 'WhatsApp Catalogue & Order Button',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ki website par WhatsApp order button lag sakta hai, jisse customer product dekhkar seedha message kar sake.`),
  T('E-commerce', 'Product Categories & Search',
    `Namaste {{businessName}},\n\nHum stores mein product categories aur search option banate hain, jisse customer ko product jaldi mile.\n\n{{businessName}} ke liye bhi yeh ban sakta hai.`),
  T('E-commerce', 'Short Demo Request',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\nKya hum {{businessName}} ke liye ek chhota sample design share kar sakte hain?`),

  // ---------- FOLLOW-UP ----------
  T('Follow-up', 'Gentle Check-in',
    `Namaste {{businessName}},\n\nPichle message ke baare mein ek chhota follow-up. Hum website aur mobile app banate hain.\n\nAgar {{businessName}} ke liye online side par kuch chahiye, to hum madad kar sakte hain.`),
  T('Follow-up', 'Sample Design Offer',
    `Namaste {{businessName}},\n\nPehle humne {{businessName}} ko message kiya tha. Hum chahein to ek free sample design share kar sakte hain, bina kisi commitment ke.`),
  T('Follow-up', 'Requirement Question',
    `Namaste {{businessName}},\n\nHum website aur app development karte hain.\n\n{{businessName}} ke liye abhi kis cheez ki zarurat hai: website, app ya booking system?`),
  T('Follow-up', 'Convenient Time to Talk',
    `Namaste {{businessName}},\n\nHum {{businessName}} ke liye website ya app ke baare mein 5 minute baat karna chahte hain.\n\nAapko kaunsa time convenient rahega?`),
  T('Follow-up', 'Final Polite Follow-up',
    `Namaste {{businessName}},\n\nYeh hamara aakhri follow-up hai. Hum website aur mobile app banate hain; agar {{businessName}} ko future mein zarurat ho, to bina jhijhak message kar dijiye.`),

  // ---------- CUSTOM ----------
  T('Custom', 'Custom Website Proposal',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke kaam ke hisaab se ek custom website design kar sakte hain, jo aapki zarurat ke mutabik ho.`),
  T('Custom', 'Booking or Enquiry System',
    `Namaste {{businessName}},\n\nHum aise systems banate hain jahan customer online booking ya enquiry kar sake.\n\n{{businessName}} ke liye bhi yeh ban sakta hai.`),
  T('Custom', 'Business Dashboard & Records',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ke liye ek simple dashboard bhi ban sakta hai, jisme customers aur orders ka record ek jagah rahe.`),
  T('Custom', 'Website Redesign',
    `Namaste {{businessName}},\n\nHum purani websites ko naye, fast aur mobile-friendly design mein badalte hain.\n\nAgar {{businessName}} ki website hai, to hum usse refresh kar sakte hain.`),
  T('Custom', 'Requirement Discussion',
    `Namaste {{businessName}},\n\nHum businesses ke liye website aur mobile app banate hain.\n\n{{businessName}} ko kis tarah ki website ya app chahiye? Aap requirement batayein, hum uske hisaab se suggestion denge.`),

];

module.exports = { CATEGORIES, TEMPLATES, CLOSING, SIGNATURE };
