const path = require('path');
const mongoose = require('./node_modules/mongoose');
const dotenv = require('./node_modules/dotenv');
const Product = require('./models/Product');

dotenv.config({ path: path.resolve(__dirname, '.env') });

const url = (filename) => `/products/${filename}`;

const garmentLocalImages = {
  // === JEANS & PANTS ===
  'Wide-Leg Utility Jeans': url('wide_leg_utility_jeans.svg'),
  'Washed Wide-Leg Baggy Jeans': url('washed_wide_leg_jeans.svg'),
  'Relaxed Skater Baggy Jeans': url('relaxed_skater_jeans.svg'),
  'Baggy Blue Denim': url('baggy_blue_denim.svg'),
  'Streetwear Cargo Pants': url('streetwear_cargo_pants.svg'),

  // === SHALWAR KAMEEZ ===
  'Charcoal Shalwar Kameez': url('charcoal_shalwar_kameez.svg'),
  'Classic White Shalwar Kameez': url('classic_white_shalwar_kameez.svg'),
  'Pure Cotton White Kameez Set': url('pure_cotton_white_kameez.svg'),
  'Everyday White Suit': url('everyday_white_suit.svg'),
  'Black Shalwar Kameez': url('black_shalwar_kameez.svg'),
  'Festive White Kameez': url('festive_white_kameez.svg'),

  // === KURTAS ===
  'Mint Green Cotton Kurta': url('mint_green_kurta.svg'),
  'Pastel Yellow Kurta': url('pastel_yellow_kurta.svg'),
  'Maroon Straight Kurta': url('maroon_straight_kurta.svg'),
  'Pink Chikankari Kurta': url('pink_chikankari_kurta.svg'),
  'Navy Embroidered Collar Kurta': url('navy_embroidered_kurta.svg'),
  'Royal Blue Kurta Shalwar': url('royal_blue_kurta.svg'),
  'Grey Short-Sleeve Kurta': url('grey_short_sleeve_kurta.svg'),
  'Black Cotton Kurta': url('black_cotton_kurta.svg'),

  // === HOODIES ===
  'Taupe Oversized Hoodie': url('taupe_oversized_hoodie.svg'),
  'Brown Pullover Hoodie': url('brown_pullover_hoodie.svg'),
  'Cloud White Hoodie': url('cloud_white_hoodie.svg'),
  'Midnight Black Hoodie': url('midnight_black_hoodie.svg'),
  'Slogan Back-Print Hoodie': url('slogan_back_print_hoodie.svg'),
  'Charcoal Zero-Fuss Hoodie': url('charcoal_zero_fuss_hoodie.svg'),
  'Maroon Embroidered Hoodie': url('maroon_embroidered_hoodie.svg'),
  'Lavender Cloud Hoodie': url('lavender_cloud_hoodie.svg'),
  'Neon Graphic Sweatshirt': url('neon_graphic_sweatshirt.svg'),
  'Cyberpunk Oversized Hoodie': url('cyberpunk_oversized_hoodie.svg'),
  'Vibrant Tie-Dye Hoodie': url('vibrant_tie_dye_hoodie.svg'),
  'Blush Pink Hoodie': url('blush_pink_hoodie.svg'),

  // === T-SHIRTS ===
  'Boxy White Graphic Tee': url('boxy_white_tee.svg'),
  'Back-Print Oversized Tee': url('back_print_oversized_tee.svg'),
  'Retro Badge White Tee': url('retro_badge_white_tee.svg'),
  'Black Drop-Shoulder Tee': url('black_drop_shoulder_tee.svg'),
  'Blush Pink Slogan Tee': url('blush_pink_slogan_tee.svg'),
  'Pink Oversized Statement Tee': url('pink_oversized_tee.svg'),
  'Vintage Acid Wash Tee': url('vintage_acid_wash_tee.svg'),
  'T-Shirt 123': url('tshirt_123.svg'),

  // === WOMEN ===
  'Emerald Printed Kameez Set': url('emerald_printed_kameez_set.svg'),
  'White Cotton Kurti': url('white_cotton_kurti.svg'),

  // === OUTERWEAR ===
  'Distressed Denim Jacket': url('distressed_denim_jacket.svg'),
  'Techwear Windbreaker': url('techwear_windbreaker.svg'),
  'Y2K Metallic Puffer Jacket': url('y2k_metallic_puffer_jacket.svg')
};

async function updateDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB.');

    let modified = 0;
    for (const [name, imageUrl] of Object.entries(garmentLocalImages)) {
      const res = await Product.updateMany({ name }, { $set: { image_url: imageUrl } });
      if (res.modifiedCount > 0) {
        console.log(`Updated ${name} -> ${imageUrl}`);
        modified += res.modifiedCount;
      }
    }

    console.log(`Done! ${modified} products updated to guaranteed local SVG garment illustrations.`);
    process.exit(0);
  } catch (err) {
    console.error('Error updating DB:', err);
    process.exit(1);
  }
}

updateDB();

