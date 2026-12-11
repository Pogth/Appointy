import { readFile } from 'fs/promises';
import bcrypt from 'bcrypt';
import doctorModel from '../models/doctorModel.js';
import userModel from '../models/userModel.js';

// Fills an empty database with the sample doctors and a demo patient, so a fresh deployment is usable.
// Runs only when SEED_DEMO_DATA=true and there are no doctors yet.
const seedDemoData = async () => {
    if (process.env.SEED_DEMO_DATA !== 'true') return;
    if (await doctorModel.estimatedDocumentCount() > 0) return;

    const password = process.env.DEMO_PASSWORD;
    if (!password || password.length < 8) {
        console.log('Seed skipped: set DEMO_PASSWORD (8+ characters)');
        return;
    }
    // Doctor photos are served by this backend; Render sets RENDER_EXTERNAL_URL automatically.
    const imageBase = (process.env.PUBLIC_URL || process.env.RENDER_EXTERNAL_URL || `http://localhost:${process.env.PORT || 4000}`).replace(/\/$/, '');
    const hashed = await bcrypt.hash(password, 10);
    const doctors = JSON.parse(await readFile(new URL('./doctors.json', import.meta.url), 'utf8'));

    await doctorModel.insertMany(doctors.map(d => ({
        ...d,
        image: imageBase + d.image,
        password: hashed,
        date: Date.now(),
    })));
    await userModel.updateOne(
        { email: 'patient@appointy.demo' },
        { $setOnInsert: { name: 'Demo Patient', email: 'patient@appointy.demo', password: hashed } },
        { upsert: true }
    );
    console.log(`Seeded ${doctors.length} demo doctors and a demo patient`);
};

export default seedDemoData;
