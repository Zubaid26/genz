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

// [name, category, price, stock, image_url, description]
const rows = [
  // ---- Shalwar Kameez ----
  ['Charcoal Shalwar Kameez', 'Shalwar Kameez', 5590, 40, '/products/charcoal_shalwar_kameez.svg', 'Soft charcoal kameez with matching shalwar. Clean, simple and comfortable for everyday wear.'],
  ['Classic White Shalwar Kameez', 'Shalwar Kameez', 4190, 60, '/products/classic_white_shalwar_kameez.svg', 'The all-time classic in crisp white cotton. Perfect for Fridays, Eid and family functions.'],
  ['Pure Cotton White Kameez Set', 'Shalwar Kameez', 4890, 35, '/products/pure_cotton_white_kameez.svg', 'Breathable cotton kameez set with a relaxed fit. Stays cool in summer.'],
  ['Everyday White Suit', 'Shalwar Kameez', 3490, 50, '/products/everyday_white_suit.svg', 'Easy white shalwar kameez for college, work and prayers. Simple and neat.'],
  ['Black Shalwar Kameez', 'Shalwar Kameez', 6290, 28, '/products/black_shalwar_kameez.svg', 'Deep black shalwar kameez with a sharp collar band. Looks smart on any occasion.'],
  ['Festive White Kameez', 'Shalwar Kameez', 6990, 8, '/products/festive_white_kameez.svg', 'Slightly fitted white kameez for Eid and weddings, pairs well with a waistcoat.'],
  // ---- Kurtas ----
  ['Mint Green Cotton Kurta', 'Kurtas', 2990, 45, '/products/mint_green_kurta.svg', 'Light mint kurta in soft cotton. Wear it with white pajama or jeans.'],
  ['Pastel Yellow Kurta', 'Kurtas', 2590, 38, '/products/pastel_yellow_kurta.svg', 'Fresh pastel yellow kurta with a mandarin collar. Great for summer days.'],
  ['Maroon Straight Kurta', 'Kurtas', 3390, 30, '/products/maroon_straight_kurta.svg', 'Rich maroon kurta that goes with white shalwar or denim.'],
  ['Pink Chikankari Kurta', 'Kurtas', 4190, 22, '/products/pink_chikankari_kurta.svg', 'Soft pink kurta with a fine self-textured pattern. Light and easy to style.'],
  ['Navy Embroidered Collar Kurta', 'Kurtas', 4590, 26, '/products/navy_embroidered_kurta.svg', 'Navy kurta with delicate embroidery on the collar.'],
  ['Royal Blue Kurta Shalwar', 'Kurtas', 4990, 18, '/products/royal_blue_kurta.svg', 'Royal blue kurta with matching shalwar, ideal for events and festivals.'],
  ['Grey Short-Sleeve Kurta', 'Kurtas', 2190, 0, '/products/grey_short_sleeve_kurta.svg', 'Relaxed grey short-sleeve kurta, an easy everyday piece.'],
  ['Black Cotton Kurta', 'Kurtas', 3790, 33, '/products/black_cotton_kurta.svg', 'Plain black kurta with a modern cut. Dress it up or down.'],
  // ---- Hoodies ----
  ['Taupe Oversized Hoodie', 'Hoodies', 2990, 60, '/products/taupe_oversized_hoodie.svg', 'Heavy fleece hoodie in taupe with a relaxed oversized fit.'],
  ['Brown Pullover Hoodie', 'Hoodies', 3690, 44, '/products/brown_pullover_hoodie.svg', 'Cozy brown pullover with a kangaroo pocket. Your go-to for cold evenings.'],
  ['Cloud White Hoodie', 'Hoodies', 4390, 36, '/products/cloud_white_hoodie.svg', 'Plain white hoodie, soft inside, roomy fit. Goes with everything.'],
  ['Midnight Black Hoodie', 'Hoodies', 4690, 52, '/products/midnight_black_hoodie.svg', 'Black oversized hoodie with a small chest logo.'],
  ['Slogan Back-Print Hoodie', 'Hoodies', 5090, 7, '/products/slogan_back_print_hoodie.svg', 'Oversized black hoodie with a positive slogan printed on the back.'],
  ['Charcoal Zero-Fuss Hoodie', 'Hoodies', 3290, 48, '/products/charcoal_zero_fuss_hoodie.svg', 'Dark charcoal hoodie that is simple and comfortable for campus days.'],
  ['Maroon Embroidered Hoodie', 'Hoodies', 5390, 20, '/products/maroon_embroidered_hoodie.svg', 'Deep red hoodie with a small embroidered back design.'],
  ['Lavender Cloud Hoodie', 'Hoodies', 3990, 25, '/products/lavender_cloud_hoodie.svg', 'Light lavender hoodie, super soft with a slightly oversized fit.'],
  // ---- T-Shirts ----
  ['Boxy White Graphic Tee', 'T-Shirts', 1290, 90, '/products/boxy_white_tee.svg', 'Boxy white tee with a small centre print. Easy everyday basic.'],
  ['Back-Print Oversized Tee', 'T-Shirts', 2290, 70, '/products/back_print_oversized_tee.svg', 'Oversized white tee with a minimal typography print on the back.'],
  ['Retro Badge White Tee', 'T-Shirts', 2090, 65, '/products/retro_badge_white_tee.svg', 'Relaxed white tee with a vintage chest badge.'],
  ['Black Drop-Shoulder Tee', 'T-Shirts', 2490, 80, '/products/black_drop_shoulder_tee.svg', 'Black drop-shoulder tee in heavy cotton with a loose, baggy fit.'],
  ['Blush Pink Slogan Tee', 'T-Shirts', 1690, 55, '/products/blush_pink_slogan_tee.svg', 'Soft pink oversized tee with a slogan print.'],
  ['Pink Oversized Statement Tee', 'T-Shirts', 1890, 6, '/products/pink_oversized_tee.svg', 'Oversized pink tee that looks great with baggy jeans.'],
  // ---- Jeans ----
  ['Washed Wide-Leg Baggy Jeans', 'Jeans', 3490, 34, '/products/washed_wide_leg_jeans.svg', 'Light-wash baggy jeans with a loose wide leg. Pure Gen-Z comfort.'],
  ['Relaxed Skater Baggy Jeans', 'Jeans', 4490, 28, '/products/relaxed_skater_jeans.svg', 'Extra baggy skater fit in classic blue denim.'],
  ['Baggy Blue Denim', 'Jeans', 5490, 24, '/products/baggy_blue_denim.svg', 'Wide-leg blue denim, easy to style with an oversized hoodie.'],
  // ---- Women ----
  ['Emerald Printed Kameez Set', 'Women', 6490, 16, '/products/emerald_printed_kameez_set.svg', 'Emerald green kameez with colourful embroidery and a flowing shalwar. Made for festive days.'],
  ['White Cotton Kurti', 'Women', 2490, 40, '/products/white_cotton_kurti.svg', 'Simple white cotton kurti with three-quarter sleeves. Light, elegant and easy to wear.'],
  ['Blush Pink Hoodie', 'Women', 4490, 18, '/products/blush_pink_hoodie.svg', 'Soft pink hoodie cut for a relaxed, comfortable fit.']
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
      const imageUrl = photo.startsWith('/') ? photo : img(photo);
      await Product.create({ name, category, price, stock, description, image_url: imageUrl, overlay_image_url: OVERLAY });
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
