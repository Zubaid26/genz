// Refreshes the catalogue with modest, clothing-only Gen-Z / Pakistani-style products
// (shalwar kameez, kurtas, hoodies, tees, baggy jeans, women's wear).
//   1. removes the earlier demo products that were added by the previous version of this script
//      (bold dresses, shoes and accessories);
//   2. inserts the new products if they are not already present (matched by name).
// Original products created by seedProducts.js are never touched.
//   Usage: node addProducts.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const OVERLAY = 'https://cdn-icons-png.flaticon.com/512/3531/3531744.png';
const img = (id) => `https://images.unsplash.com/photo-${id}?q=80&w=800`;

const REMOVE = [
  'Denim Dot Button-Up', 'Essential Oxford Shirt', 'Minimal Black Crest Tee', 'Typography Black Tee',
  'Sky Blue Office Shirt', 'Grunge Plaid Flannel', 'Everyday White Tee', 'Slim Khaki Chinos',
  'Classic Black Straight Jeans', 'Dark Indigo Wide Jeans', 'Light Wash Skinny Jeans', 'Stonewash Relaxed Jeans',
  'Blush Satin Jogger Pants', 'Crimson Flow Maxi Dress', 'Retro Red Belted Dress', 'Floral Beach Wrap Dress',
  'White Off-Shoulder Mini', 'Sky Blue Slit Wrap Dress', 'Plum Off-Shoulder Gown', 'Burgundy Button Midi Dress',
  'Scarlet Long-Sleeve Evening Dress', 'Monochrome Leather Biker Jacket', 'Olive Utility Field Jacket',
  'Black Rider Leather Jacket', 'Camel Wool Overcoat', 'Midnight Bomber Jacket', 'Washed Denim Trucker Jacket',
  'Crimson Flyknit Runners', 'Urban Grey Trainers', 'Tan Leather Low Sneakers', 'Black Performance Trainers',
  'Pastel Court Sneakers', 'Sunset Orange Runners', 'Classic White Court Sneakers', 'Maroon Skate Shoes',
  'Black Wayfarer Sunglasses', 'Gold-Frame Round Shades', 'Navy Daily Backpack', 'Minimal White Smartwatch',
  'Knit Beanie Pack', 'Orange Wicker Handbag', 'Floral Print Handbag', 'Scarlet Top-Handle Bag'
];

// [name, category, price, stock, unsplash photo id, description]
const rows = [
  // ---- Shalwar Kameez ----
  ['Charcoal Shalwar Kameez', 'Shalwar Kameez', 5590, 40, '1710624125523-3420db282dfe', 'Soft charcoal kameez with matching shalwar. Clean, simple and comfortable for everyday wear.'],
  ['Classic White Shalwar Kameez', 'Shalwar Kameez', 4190, 60, '1734418040900-e964f84e8abb', 'The all-time classic in crisp white cotton. Perfect for Fridays, Eid and family functions.'],
  ['Pure Cotton White Kameez Set', 'Shalwar Kameez', 4890, 35, '1734418038940-2e5ee6a1b478', 'Breathable cotton kameez set with a relaxed fit. Stays cool in summer.'],
  ['Everyday White Suit', 'Shalwar Kameez', 3490, 50, '1734418038517-ffc3a6a6751f', 'Easy white shalwar kameez for college, work and prayers. Simple and neat.'],
  ['Black Shalwar Kameez', 'Shalwar Kameez', 6290, 28, '1710868941935-4ecf76ce8a6d', 'Deep black shalwar kameez with a sharp collar band. Looks smart on any occasion.'],
  ['Festive White Kameez', 'Shalwar Kameez', 6990, 8, '1734418053756-aad1c16d3558', 'Slightly fitted white kameez for Eid and weddings, pairs well with a waistcoat.'],
  // ---- Kurtas ----
  ['Mint Green Cotton Kurta', 'Kurtas', 2990, 45, '1727835523545-70ee992b5763', 'Light mint kurta in soft cotton. Wear it with white pajama or jeans.'],
  ['Pastel Yellow Kurta', 'Kurtas', 2590, 38, '1701365676249-9d7ab5022dec', 'Fresh pastel yellow kurta with a mandarin collar. Great for summer days.'],
  ['Maroon Straight Kurta', 'Kurtas', 3390, 30, '1628250521470-28c1fc54616c', 'Rich maroon kurta that goes with white shalwar or denim.'],
  ['Pink Chikankari Kurta', 'Kurtas', 4190, 22, '1667665970121-c3504c519cda', 'Soft pink kurta with a fine self-textured pattern. Light and easy to style.'],
  ['Navy Embroidered Collar Kurta', 'Kurtas', 4590, 26, '1624970415682-3f99fae61a94', 'Navy kurta with delicate embroidery on the collar.'],
  ['Royal Blue Kurta Shalwar', 'Kurtas', 4990, 18, '1770359993283-a2c2f386584e', 'Royal blue kurta with matching shalwar, ideal for events and festivals.'],
  ['Grey Short-Sleeve Kurta', 'Kurtas', 2190, 0, '1785613590746-f57d638c7d38', 'Relaxed grey short-sleeve kurta, an easy everyday piece.'],
  ['Black Cotton Kurta', 'Kurtas', 3790, 33, '1744551358303-46edae8b374b', 'Plain black kurta with a modern cut. Dress it up or down.'],
  // ---- Hoodies ----
  ['Taupe Oversized Hoodie', 'Hoodies', 2990, 60, '1564557287817-3785e38ec1f5', 'Heavy fleece hoodie in taupe with a relaxed oversized fit.'],
  ['Brown Pullover Hoodie', 'Hoodies', 3690, 44, '1611817757591-c3f345024273', 'Cozy brown pullover with a kangaroo pocket. Your go-to for cold evenings.'],
  ['Cloud White Hoodie', 'Hoodies', 4390, 36, '1688111421205-a0a85415b224', 'Plain white hoodie, soft inside, roomy fit. Goes with everything.'],
  ['Midnight Black Hoodie', 'Hoodies', 4690, 52, '1633292750937-120a94f5c2bb', 'Black oversized hoodie with a small chest logo.'],
  ['Slogan Back-Print Hoodie', 'Hoodies', 5090, 7, '1698684420707-33f4433f8bd8', 'Oversized black hoodie with a positive slogan printed on the back.'],
  ['Charcoal Zero-Fuss Hoodie', 'Hoodies', 3290, 48, '1677538537484-324385aff147', 'Dark charcoal hoodie that is simple and comfortable for campus days.'],
  ['Maroon Embroidered Hoodie', 'Hoodies', 5390, 20, '1721111259873-5a13f7fcd67b', 'Deep red hoodie with a small embroidered back design.'],
  ['Lavender Cloud Hoodie', 'Hoodies', 3990, 25, '1601396344868-31e008cd6e7c', 'Light lavender hoodie, super soft with a slightly oversized fit.'],
  ['Neon Graphic Sweatshirt', 'Hoodies', 5790, 45, '1571821324176-52ff15e96348', 'Soft fleece sweatshirt featuring a bold graphic print. A standout piece for any casual outfit.'],
  ['Cyberpunk Oversized Hoodie', 'Hoodies', 6490, 50, '1614214191247-5b2d3a734f1b', 'Premium oversized black hoodie with an edgy graphic sleeve print.'],
  ['Vibrant Tie-Dye Hoodie', 'Hoodies', 6090, 60, '1788383720348-609b7258df94', 'Unique patterned hoodie with a bold graphic print. Every piece stands out.'],
  // ---- T-Shirts ----
  ['Boxy White Graphic Tee', 'T-Shirts', 1290, 90, '1627225924765-552d49cf47ad', 'Boxy white tee with a small centre print. Easy everyday basic.'],
  ['Back-Print Oversized Tee', 'T-Shirts', 2290, 70, '1627225793904-a2f900a6e4cf', 'Oversized white tee with a minimal typography print on the back.'],
  ['Retro Badge White Tee', 'T-Shirts', 2090, 65, '1616006897093-5e4635c0de35', 'Relaxed white tee with a vintage chest badge.'],
  ['Black Drop-Shoulder Tee', 'T-Shirts', 2490, 80, '1661110546797-d86cc72a2765', 'Black drop-shoulder tee in heavy cotton with a loose, baggy fit.'],
  ['Blush Pink Slogan Tee', 'T-Shirts', 1690, 55, '1775234576197-b916f4115679', 'Soft pink oversized tee with a slogan print.'],
  ['Pink Oversized Statement Tee', 'T-Shirts', 1890, 6, '1775234576241-54cbf57ffd74', 'Oversized pink tee that looks great with baggy jeans.'],
  ['Vintage Acid Wash Tee', 'T-Shirts', 2690, 50, '1589903016472-3ed3a675b2bd', 'Retro-inspired graphic t-shirt with a relaxed crew-neck fit.'],
  ['T-Shirt 123', 'T-Shirts', 1490, 50, '1716951884284-4d138f2c42b2', 'Everyday cotton tee, clean and simple, folded in a fresh colour pick.'],
  // ---- Jeans ----
  ['Washed Wide-Leg Baggy Jeans', 'Jeans', 3490, 34, '1674075872359-a174bc7ed420', 'Light-wash baggy jeans with a loose wide leg. Pure Gen-Z comfort.'],
  ['Relaxed Skater Baggy Jeans', 'Jeans', 4490, 28, '1767899390509-892ad3978dfa', 'Extra baggy skater fit in classic blue denim.'],
  ['Baggy Blue Denim', 'Jeans', 5490, 24, '1728782741559-a7e8d68b6a84', 'Wide-leg blue denim, easy to style with an oversized hoodie.'],
  ['Streetwear Cargo Pants', 'Jeans', 7490, 30, '1511794322962-129ddbd0af38', 'Functional cargo pants with a multi-pocket design. Perfect for urban exploration.'],
  ['Wide-Leg Utility Jeans', 'Jeans', 6490, 40, '1774413511100-54f34b2912e5', 'High-waisted utility jeans with a wide-leg cut. Comfort with a rugged aesthetic.'],
  // ---- Women ----
  ['Emerald Printed Kameez Set', 'Women', 6490, 16, '1597983073540-684a10b15ab1', 'Emerald green kameez with colourful embroidery and a flowing shalwar. Made for festive days.'],
  ['White Cotton Kurti', 'Women', 2490, 40, '1655288828238-21d86ec971c3', 'Simple white cotton kurti with three-quarter sleeves. Light, elegant and easy to wear.'],
  ['Blush Pink Hoodie', 'Women', 4490, 18, '1516195851888-6f1a981a862e', 'Soft pink hoodie cut for a relaxed, comfortable fit.'],
  // ---- Outerwear ----
  ['Distressed Denim Jacket', 'Outerwear', 7990, 25, '1634133118584-a735ed0946a4', 'Classic denim jacket with a worn-in finish. A versatile layer for all seasons.'],
  ['Techwear Windbreaker', 'Outerwear', 10990, 35, '1773293470322-91290aef42a9', 'Water-resistant windbreaker with technical detailing. Built for style and performance.'],
  ['Y2K Metallic Puffer Jacket', 'Outerwear', 13990, 15, '1769689387719-f11faac08cbe', 'Shiny statement puffer jacket. Stay warm while looking futuristic.']
];

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected.');

    const removed = await Product.deleteMany({ name: { $in: REMOVE } });
    console.log(`Removed ${removed.deletedCount} earlier demo product(s).`);

    let added = 0;
    for (const [name, category, price, stock, photo, description] of rows) {
      if (await Product.exists({ name })) continue;
      await Product.create({ name, category, price, stock, description, image_url: img(photo), overlay_image_url: OVERLAY });
      added++;
    }
    console.log(`Added ${added} new product(s), skipped ${rows.length - added} already present.`);

    const counts = await Product.aggregate([{ $group: { _id: '$category', n: { $sum: 1 } } }, { $sort: { _id: 1 } }]);
    counts.forEach((c) => console.log(`  ${c._id}: ${c.n}`));
    process.exit(0);
  } catch (error) {
    console.error('Error updating products:', error.message);
    process.exit(1);
  }
};

run();
