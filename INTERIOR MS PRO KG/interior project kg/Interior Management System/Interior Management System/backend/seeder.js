const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        await User.deleteMany();
        await Product.deleteMany();

        const adminUser = new User({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'admin',
            role: 'admin'
        });
        await adminUser.save();

        const normalUser = new User({
            name: 'John Doe',
            email: 'user@example.com',
            password: 'user123',
            role: 'user'
        });
        await normalUser.save();

        const products = [
            // Living Room
            { name: 'Modern Minimalist Sofa', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80', description: 'A sleek, comfortable sofa perfect for modern living rooms. Features premium fabric and durable wooden legs.', category: 'Living', price: 1299, specs: { Dimensions: '200cm x 90cm x 85cm', Material: 'Linen Blend', Color: 'Charcoal Grey' }, user: adminUser._id, featured: true },
            { name: 'Marble Coffee Table', image: 'https://images.unsplash.com/photo-1533090161767-123748246473?auto=format&fit=crop&w=800&q=80', description: 'Elegant round coffee table with a genuine marble top and gold-finished metal legs.', category: 'Living', price: 599, specs: { Dimensions: '80cm Diameter x 45cm Height', Material: 'Marble & Steel', Color: 'White & Gold' }, user: adminUser._id },
            { name: 'Arched Floor Lamp', image: 'https://images.unsplash.com/photo-1507473885765-e6ed657f9971?auto=format&fit=crop&w=800&q=80', description: 'Modern arched lamp with a brass finish.', category: 'Living', price: 180, specs: { Dimensions: '200cm Height', Material: 'Brass', Color: 'Gold' }, user: adminUser._id },
            { name: 'Wool Area Rug', image: 'https://images.unsplash.com/photo-1534889156217-d343d149c33e?auto=format&fit=crop&w=800&q=80', description: 'Hand-woven neutral wool rug for ultimate comfort.', category: 'Living', price: 350, specs: { Dimensions: '250x350cm', Material: 'Wool', Color: 'Beige' }, user: adminUser._id },
            { name: 'Abstract Wall Art', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80', description: 'Minimalist abstract canvas painting.', category: 'Living', price: 220, specs: { Dimensions: '120x150cm', Material: 'Canvas', Color: 'Multi' }, user: adminUser._id },

            // Kitchen & Dining
            { name: 'Oak Wood Dining Table', image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80', description: 'Solid oak dining table that seats six. Handcrafted finish with a natural wood grain look.', category: 'Kitchen', price: 899, specs: { Dimensions: '180cm x 90cm x 75cm', Material: 'Solid Oak', Color: 'Natural Wood' }, user: adminUser._id, featured: true },
            { name: 'Matte Bar Stools', image: 'https://images.unsplash.com/photo-1503602642458-2321159b48f8?auto=format&fit=crop&w=800&q=80', description: 'Sleek matte black industry-style bar stools.', category: 'Kitchen', price: 120, specs: { Dimensions: '75cm Height', Material: 'Metal', Color: 'Black' }, user: adminUser._id },
            { name: 'Chef Cabinet Pro', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80', description: 'Complete modular kitchen unit with ample storage and soft-close drawers.', category: 'Kitchen', price: 2499, specs: { Dimensions: 'Customizable', Material: 'HDF & Laminate', Color: 'Matte White' }, user: adminUser._id },
            { name: 'Pendant Island Light', image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=800&q=80', description: 'Designer pendant light for kitchen islands.', category: 'Kitchen', price: 150, specs: { Dimensions: '30cm Dia', Material: 'Glass', Color: 'Smoked' }, user: adminUser._id },
            { name: 'Marble Rolling Island', image: 'https://images.unsplash.com/photo-1505373633513-9426f8319f71?auto=format&fit=crop&w=800&q=80', description: 'Portable island with a marble workstation.', category: 'Kitchen', price: 550, specs: { Dimensions: '80x60cm', Material: 'Marble', Color: 'White' }, user: adminUser._id },

            // Bedroom
            { name: 'Luxury King Bed Frame', image: 'https://images.unsplash.com/photo-1505691722207-bc142f81934e?auto=format&fit=crop&w=800&q=80', description: 'Upholstered king-size bed frame with a tufted headboard for a touch of elegance.', category: 'Bedroom', price: 1599, specs: { Dimensions: '210cm x 190cm x 120cm', Material: 'Velvet', Color: 'Navy Blue' }, user: adminUser._id, featured: true },
            { name: 'Floating Nightstand', image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80', description: 'Minimalist floating walnut nightstand.', category: 'Bedroom', price: 180, specs: { Dimensions: '40x30cm', Material: 'Walnut', Color: 'Dark Brown' }, user: adminUser._id },
            { name: 'Weighted Linen Duvet', image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80', description: 'Premium linen bedding set for better sleep.', category: 'Bedroom', price: 250, specs: { Dimensions: 'King', Material: 'Linen', Color: 'White' }, user: adminUser._id },
            { name: 'Arched Vanity Mirror', image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=800&q=80', description: 'Over-sized gold framed floor mirror.', category: 'Bedroom', price: 320, specs: { Dimensions: '80x180cm', Material: 'Glass/Metal', Color: 'Gold' }, user: adminUser._id },
            { name: 'Bedside Lamp', image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80', description: 'Modern bedside lamp with warm ambient lighting and touch control.', category: 'Bedroom', price: 120, specs: { Dimensions: '30cm Height', Material: 'Ceramic & Fabric', Color: 'Beige' }, user: adminUser._id },

            // Home Office
            { name: 'Standing Desk', image: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=800&q=80', description: 'Electric height-adjustable standing desk with memory presets.', category: 'Office', price: 750, specs: { Dimensions: '140cm x 70cm', Material: 'Steel/Oak', Color: 'White' }, user: adminUser._id, featured: true },
            { name: 'Ergonomic Office Chair', image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80', description: 'High-performance office chair with lumbar support and adjustable height.', category: 'Office', price: 450, specs: { Dimensions: '65cm x 65cm x 110cm', Material: 'Mesh & Plastic', Color: 'Black' }, user: adminUser._id },
            { name: 'Modular Bookshelf', image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=800&q=80', description: 'Customizable shelving unit for large collections.', category: 'Office', price: 380, specs: { Dimensions: 'Bookcase', Material: 'MDF', Color: 'Natural' }, user: adminUser._id },
            { name: 'Smart LED Desk Lamp', image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80', description: 'App-controlled flicker-free LED lamp.', category: 'Office', price: 90, specs: { Dimensions: 'Desktop', Material: 'Alloy', Color: 'Silver' }, user: adminUser._id },
            { name: 'Felt Desk Mat', image: 'https://images.unsplash.com/photo-1544652478-6653df7df7ae?auto=format&fit=crop&w=800&q=80', description: 'Large felt mat for keyboard and mouse.', category: 'Office', price: 45, specs: { Dimensions: '90x40cm', Material: 'Felt', Color: 'Dark Grey' }, user: adminUser._id },

            // Outdoor Patio
            { name: 'Rattan Lounge Set', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80', description: 'Weatherproof rattan chairs with plush cushions.', category: 'Outdoor', price: 1100, specs: { Dimensions: '4-Piece', Material: 'Rattan', Color: 'Grey' }, user: adminUser._id, featured: true },
            { name: 'Sphere Fire Pit', image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&w=800&q=80', description: 'Compact steel fire pit for cozy evenings.', category: 'Outdoor', price: 250, specs: { Dimensions: '60cm Dia', Material: 'Steel', Color: 'Rust' }, user: adminUser._id },
            { name: 'Teak Dining Set', image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80', description: 'Sustainable teak wood dining table and chairs.', category: 'Outdoor', price: 1800, specs: { Dimensions: '6-Seater', Material: 'Teak', Color: 'Golden' }, user: adminUser._id },
            { name: 'Cantilever Umbrella', image: 'https://images.unsplash.com/photo-1520699049698-acd2fccb8cc8?auto=format&fit=crop&w=800&q=80', description: 'Large UV-resistant garden umbrella.', category: 'Outdoor', price: 180, specs: { Dimensions: '3m Span', Material: 'Fabric/Alu', Color: 'Cream' }, user: adminUser._id },
            { name: 'Solar Path Lights', image: 'https://images.unsplash.com/photo-1510074377623-8cf13fb86c08?auto=format&fit=crop&w=800&q=80', description: 'Pack of 10 waterproof solar-powered garden lights.', category: 'Outdoor', price: 65, specs: { Dimensions: 'Small', Material: 'Plastic', Color: 'Black' }, user: adminUser._id },

            // Bathroom
            { name: 'Stone Vanity Basin', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80', description: 'Hand-carved natural stone sink.', category: 'Bathroom', price: 420, specs: { Dimensions: '50x40cm', Material: 'Stone', Color: 'Beige' }, user: adminUser._id, featured: true },
            { name: 'Rainfall Shower Head', image: 'https://images.unsplash.com/photo-1559839734-d0202996e2d6?auto=format&fit=crop&w=800&q=80', description: 'Large ceiling-mounted rain effect shower.', category: 'Bathroom', price: 150, specs: { Dimensions: '30cm', Material: 'Steel', Color: 'Chrome' }, user: adminUser._id },
            { name: 'Heated Towel Rail', image: 'https://images.unsplash.com/photo-1584622781564-1d9876a13300?auto=format&fit=crop&w=800&q=80', description: 'Wall-mounted carbon fiber towel warmer.', category: 'Bathroom', price: 210, specs: { Dimensions: '60x100cm', Material: 'Alu', Color: 'Matte Black' }, user: adminUser._id },
            { name: 'Teak Shower Bench', image: 'https://images.unsplash.com/photo-1620626011761-9963d7521476?auto=format&fit=crop&w=800&q=80', description: 'Water-resistant teak wood bench.', category: 'Bathroom', price: 180, specs: { Dimensions: '50x30cm', Material: 'Teak', Color: 'Brown' }, user: adminUser._id },
            { name: 'Bamboo Accessory Set', image: 'https://images.unsplash.com/photo-1620625515032-65f0dd5c4d07?auto=format&fit=crop&w=800&q=80', description: '4-piece bamboo bathroom organizer set.', category: 'Bathroom', price: 45, specs: { Dimensions: 'Mixed', Material: 'Bamboo', Color: 'Natural' }, user: adminUser._id },
        ];

        await Product.insertMany(products);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
