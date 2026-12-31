// All text and contact details of the site live here.
export const contact = { phone: "+880 1767-820520", tel: "+8801767820520", whatsapp: "8801767820520", email: "mostafizur129055@gmail.com" };

/** Shown in "Designed and developed by" and the footer. Same facts as the portfolio. */
export const developer = {
  name: "Mostafizur Rahman",
  title: "Software Engineer and Full-Stack Developer",
  location: "Dhaka, Bangladesh",
  photo: "/developer.png",
  about: "Designed and built Commerce Desk BD from the front end to the back end and deployment. When you call or write, you reach the person who wrote the system.",
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "Django", "REST API", "MySQL", "AWS S3"],
  portfolio: "https://mostafizur-rahman-naeem.vercel.app/",
  linkedin: "https://www.linkedin.com/in/mostafizur-rahman-206ba722b/",
  github: "https://github.com/Mostafizur979",
};

/** `tour` is the group on /tour that shows more of the same. */
export type Item = { id: string; title: string; text: string; img: string; alt: string; tour?: string; icon?: string };

export const orderSteps: Item[] = [
  { id: "order", title: "The customer orders", text: "They check out on your store with a phone number and address. Inside and outside Dhaka can have different shipping charges.", img: "/tour/grocery-store/08.webp", alt: "Store checkout with address, order summary and cash on delivery" },
  { id: "receive", title: "It lands on your desk", text: "The order appears in the admin panel with its items, amount and status. Nobody types it in again.", img: "/tour/sales/05.webp", alt: "List of online orders in the admin panel" },
  { id: "courier", title: "A courier takes it", text: "Pick the provider and save the consignment ID, delivery type and COD charge with the order.", img: "/tour/sales/07.webp", alt: "Order list with courier, shipping charge and status" },
  { id: "close", title: "You close the invoice", text: "Enter what was delivered and what came back. The total, discount and shipping settle themselves.", img: "/tour/sales/06.webp", alt: "Invoice closing screen with delivered and returned quantities" },
  { id: "collect", title: "The courier pays you", text: "See what each provider still owes after shipping and COD charges, and record the cash when it arrives.", img: "/tour/business/09.webp", alt: "Provider collection screen showing the amount to collect" },
  { id: "book", title: "The books are done", text: "Each payment is written to the journal with its debit and credit, under the account you chose.", img: "/tour/business/07.webp", alt: "Journal vouchers with debit and credit lines" },
];

export const templates: Item[] = [
  { id: "gadgets", title: "Gadgets", text: "Big banner, product rows and price filters for phones, laptops and accessories.", img: "/tour/gadget-store/01.webp", alt: "Gadget store home page", tour: "gadget-store", icon: "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM11 18h2" },
  { id: "grocery", title: "Grocery", text: "Weights as options, top sellers up front, and a call or WhatsApp button on every product.", img: "/tour/grocery-store/01.webp", alt: "Grocery store home page", tour: "grocery-store", icon: "M4 9h16l-2 11H6L4 9ZM8 9l3-6M16 9l-3-6M10 13v3M14 13v3" },
  { id: "marketplace", title: "Marketplace", text: "Dense rows for a wide catalogue, with on-sale, best-selling and new products side by side.", img: "/tour/marketplace/01.webp", alt: "Marketplace home page", tour: "marketplace", icon: "M4 10v10h16V10M3 10l2-6h14l2 6H3ZM10 20v-6h4v6" },
  { id: "clothing", title: "Clothing", text: "Tall photos, shopping by category, and sizes chosen on the product page.", img: "/tour/clothing-store/01.webp", alt: "Clothing store home page", tour: "clothing-store", icon: "M9 3 3 6l2 5 2-1v11h10V10l2 1 2-5-6-3a3 3 0 0 1-6 0Z" },
  { id: "nursery", title: "Plant nursery", text: "Plant names in Bangla and English, care notes, and a shelf for each category.", img: "/tour/plant-nursery/01.webp", alt: "Plant nursery home page", tour: "plant-nursery", icon: "M12 21v-9M12 12C12 7 9 5 4 5c0 5 3 7 8 7ZM12 15c0-4 3-6 8-6 0 4-3 6-8 6Z" },
];

export const themes = [
  { id: "pink", title: "Pink", color: "#db2777", img: "/screens/theme-pink.webp" },
  { id: "violet", title: "Violet", color: "#7c3aed", img: "/tour/themes/05.webp" },
  { id: "teal", title: "Teal", color: "#0d9488", img: "/screens/theme-teal.webp" },
  { id: "dark", title: "Dark", color: "#17191e", img: "/tour/themes/06.webp" },
];

export const modules: Item[] = [
  { id: "pos", title: "Sales and POS", text: "Counter billing by category, variations, discounts, invoices, and PDF or Excel export.", img: "/tour/sales/02.webp", alt: "Invoice list", tour: "sales" },
  { id: "stock", title: "Products and stock", text: "Categories, sizes and colors, low-stock limits, and a report of stock in, out and in hand.", img: "/tour/products/01.webp", alt: "Product list", tour: "products" },
  { id: "purchase", title: "Purchases", text: "Supplier invoices with paid and due amounts, notes and attached documents.", img: "/tour/products/10.webp", alt: "Purchase invoices", tour: "products" },
  { id: "courier", title: "Courier and delivery", text: "Providers, consignment IDs, COD charges, returns and the money still to collect.", img: "/tour/business/10.webp", alt: "Amount each courier owes", tour: "business" },
  { id: "accounts", title: "Accounts", text: "Cash, bank and mobile accounts, journal vouchers, and payments received from customers.", img: "/tour/business/06.webp", alt: "Cash, bank and mobile accounts", tour: "business" },
  { id: "customers", title: "Customers", text: "Contact details, addresses and unpaid invoices for everyone who buys from you.", img: "/tour/business/01.webp", alt: "Customer list", tour: "business" },
  { id: "staff", title: "Staff and access", text: "Employees, departments and designations, with access only to the screens you assign.", img: "/tour/business/13.webp", alt: "Choosing screens for one user", tour: "business" },
  { id: "website", title: "Website settings", text: "Banners, policy pages, home page products, shipping charges, and visits by page and device.", img: "/tour/settings/08.webp", alt: "Banner settings", tour: "settings" },
];

/** Numbered pins on the POS screenshot; x and y are percentages of the image. */
export const posNotes = [
  { x: 8.6, y: 30, title: "Categories", text: "One tap narrows the grid, so nobody has to type." },
  { x: 43, y: 38, title: "Product grid", text: "Photos, prices and discounts, with a tick on what is in the cart." },
  { x: 75.7, y: 19, title: "Customer", text: "Pick a saved customer or add one without leaving the sale." },
  { x: 75.7, y: 40, title: "Order lines", text: "Change quantities or remove an item in place." },
  { x: 75.7, y: 94.7, title: "Place order", text: "The total already has the discount taken off." },
];

export const reports = [
  { title: "Stock report", text: "Stock in, out and in hand for each product and variation", href: "/tour#products" },
  { title: "Courier dues", text: "What each provider collected, charged and still owes", href: "/tour#business" },
  { title: "Visitor report", text: "Which pages people open, and on what device", href: "/tour#business" },
  { title: "Journal vouchers", text: "Every payment with its debit and credit", href: "/tour#business" },
];

export const faqs = [
  ["Do I need to buy a website separately?", "No. The online store is part of the system. Products, prices, banners and orders all come from the same admin panel."],
  ["Can I change how my store looks later?", "Yes. Switch between the five templates, change every color, and replace banners from settings. Nobody has to rebuild the site."],
  ["Does it work with cash on delivery?", "It is made for it. The store takes COD orders, and the admin panel follows the courier charge, returned items and the cash each provider owes you."],
  ["Can I sell at a counter as well?", "Yes. The POS screen uses the same products and customers as the online store."],
  ["Can I limit what my staff see?", "Yes. You choose the screens for each user, such as POS for the cashier and accounts for the accountant."],
  ["Which languages does it support?", "The admin panel is in English, Bangla, Hindi and Arabic. The store is in English and Bangla, and customers can switch."],
  ["How much does it cost?", "It depends on what you sell and which parts you need. Send us a message with those two things and we will reply with a price."],
];

export const clients = [
  { name: "Greentech Agro Nursery", logo: "/clients/greentech.png", w: 304, h: 62 },
  { name: "Premium Foods", logo: "/clients/premium-foods.png", w: 447, h: 447 },
  { name: "Krishibaz", logo: "/clients/krishibaz.png", w: 602, h: 291 },
];
