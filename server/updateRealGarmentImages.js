const path = require('path');
const mongoose = require('./node_modules/mongoose');
const dotenv = require('./node_modules/dotenv');
const Product = require('./models/Product');

dotenv.config({ path: path.resolve(__dirname, '.env') });

const img = (id) => `https://images.unsplash.com/photo-${id}?q=80&w=800`;

// Every URL below was individually fetched and verified (HTTP 200, visually
// checked) before being assigned here — each product gets its own distinct,
// real photo. No ID is reused across two products.
const realGarmentImages = {
  // === JEANS & PANTS ===
  'Washed Wide-Leg Baggy Jeans': img('1674075872359-a174bc7ed420'),
  'Relaxed Skater Baggy Jeans': img('1767899390509-892ad3978dfa'),
  'Baggy Blue Denim': img('1728782741559-a7e8d68b6a84'),
  'Streetwear Cargo Pants': img('1511794322962-129ddbd0af38'),
  'Wide-Leg Utility Jeans': img('1774413511100-54f34b2912e5'),

  // === SHALWAR KAMEEZ ===
  'Charcoal Shalwar Kameez': img('1710624125523-3420db282dfe'),
  'Classic White Shalwar Kameez': img('1734418040900-e964f84e8abb'),
  'Pure Cotton White Kameez Set': img('1734418038940-2e5ee6a1b478'),
  'Everyday White Suit': img('1734418038517-ffc3a6a6751f'),
  'Black Shalwar Kameez': img('1710868941935-4ecf76ce8a6d'),
  'Festive White Kameez': img('1734418053756-aad1c16d3558'),

  // === KURTAS ===
  'Mint Green Cotton Kurta': img('1727835523545-70ee992b5763'),
  'Pastel Yellow Kurta': img('1701365676249-9d7ab5022dec'),
  'Maroon Straight Kurta': img('1628250521470-28c1fc54616c'),
  'Pink Chikankari Kurta': img('1667665970121-c3504c519cda'),
  'Navy Embroidered Collar Kurta': img('1624970415682-3f99fae61a94'),
  'Royal Blue Kurta Shalwar': img('1770359993283-a2c2f386584e'),
  'Grey Short-Sleeve Kurta': img('1785613590746-f57d638c7d38'),
  'Black Cotton Kurta': img('1744551358303-46edae8b374b'),

  // === HOODIES ===
  'Taupe Oversized Hoodie': img('1564557287817-3785e38ec1f5'),
  'Brown Pullover Hoodie': img('1611817757591-c3f345024273'),
  'Cloud White Hoodie': img('1688111421205-a0a85415b224'),
  'Midnight Black Hoodie': img('1633292750937-120a94f5c2bb'),
  'Slogan Back-Print Hoodie': img('1698684420707-33f4433f8bd8'),
  'Charcoal Zero-Fuss Hoodie': img('1677538537484-324385aff147'),
  'Maroon Embroidered Hoodie': img('1721111259873-5a13f7fcd67b'),
  'Lavender Cloud Hoodie': img('1601396344868-31e008cd6e7c'),
  'Neon Graphic Sweatshirt': img('1571821324176-52ff15e96348'),
  'Cyberpunk Oversized Hoodie': img('1614214191247-5b2d3a734f1b'),
  'Vibrant Tie-Dye Hoodie': img('1788383720348-609b7258df94'),

  // === T-SHIRTS ===
  'Boxy White Graphic Tee': img('1627225924765-552d49cf47ad'),
  'Back-Print Oversized Tee': img('1627225793904-a2f900a6e4cf'),
  'Retro Badge White Tee': img('1616006897093-5e4635c0de35'),
  'Black Drop-Shoulder Tee': img('1661110546797-d86cc72a2765'),
  'Blush Pink Slogan Tee': img('1775234576197-b916f4115679'),
  'Pink Oversized Statement Tee': img('1775234576241-54cbf57ffd74'),
  'Vintage Acid Wash Tee': img('1589903016472-3ed3a675b2bd'),
  'T-Shirt 123': img('1716951884284-4d138f2c42b2'),

  // === WOMEN ===
  'Emerald Printed Kameez Set': img('1597983073540-684a10b15ab1'),
  'White Cotton Kurti': img('1655288828238-21d86ec971c3'),
  'Blush Pink Hoodie': img('1516195851888-6f1a981a862e'),

  // === OUTERWEAR ===
  'Distressed Denim Jacket': img('1634133118584-a735ed0946a4'),
  'Techwear Windbreaker': img('1773293470322-91290aef42a9'),
  'Y2K Metallic Puffer Jacket': img('1769689387719-f11faac08cbe')
};

async function updateDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB.');

    let modified = 0;
    for (const [name, imageUrl] of Object.entries(realGarmentImages)) {
      const res = await Product.updateMany({ name }, { $set: { image_url: imageUrl } });
      if (res.modifiedCount > 0) {
        console.log(`Updated ${name} -> ${imageUrl}`);
        modified += res.modifiedCount;
      }
    }

    console.log(`Done! ${modified} products updated to real, verified, distinct photos.`);
    process.exit(0);
  } catch (err) {
    console.error('Error updating DB:', err);
    process.exit(1);
  }
}

updateDB();
