import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config({ path: '.env.local' });

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const apiKey = process.env.VITE_ELEVENLABS_API_KEY;
const voiceId = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
const audioDir = path.join(__dirname, '../public/assets/audio');

if (!fs.existsSync(audioDir)) {
    fs.mkdirSync(audioDir, { recursive: true });
}

const getElevenLabsSettings = (style) => {
    switch (style) {
        case 'celebration': return { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true };
        case 'encouragement': return { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true };
        case 'question': return { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true };
        case 'emphasis': return { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true };
        case 'thinking': return { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true };
        default: return { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true };
    }
};

const phrases = [
    // Intro
    { text: "Welcome! Today, we are going to explore the exciting world of Division and Division with Remainder.", style: 'statement' },
    { text: "Let's join our mascot companion on a 5-phase journey of math discovery!", style: 'statement' },
    // Wonder
    { text: "Hmm... I wonder...", style: 'thinking' },
    { text: "Farah has 23 sweets and 4 friends. Can she share them so everyone gets exactly the same?", style: 'question' },
    { text: "What do we do with the sweets that are left over?", style: 'statement' },
    { text: "We have 17 cupcakes and 3 plates. What happens when we try to put the same number on every plate?", style: 'question' },
    { text: "Sometimes, things just don't split up perfectly!", style: 'statement' },
    { text: "Siti has 9 pencils. She wants to pack them into bags of 2. Can she pack all of them without leftovers?", style: 'question' },
    { text: "Let's find out if there's a leftover pencil!", style: 'statement' },
    { text: "If we put 14 balloons into 4 bunches of the same size, are there any balloons left over?", style: 'question' },
    { text: "Let's explore how many balloons will be left behind.", style: 'statement' },
    { text: "Can you share 11 toy cars equally among 3 children?", style: 'question' },
    { text: "Fair sharing means finding out the equal share and the leftovers!", style: 'statement' },
    { text: "Fantastic! Let's discover how sharing works when we have leftovers!", style: 'encouragement' },
    // Story
    { text: "Farah has a bag of twenty-three colorful sweets. She wants to share them equally with her four friends during recess. Can she share them so everyone gets exactly the same amount?", style: 'statement' },
    { text: "Can we share 23 sweets equally among 4 friends?", style: 'emphasis' },
    { text: "Sharing equally is the key to division! 🍬", style: 'statement' },
    { text: "Farah starts giving out sweets to her friends one by one. She deals a round, then another. Each of her four friends receives five sweets in total. That's a total of twenty sweets shared!", style: 'statement' },
    { text: "4 friends × 5 sweets each = 20 sweets shared", style: 'emphasis' },
    { text: "That's multiplication: 4 times 5 is 20! 🍽️", style: 'statement' },
    { text: "Farah looks in her bag. There are only three sweets left! But she has four friends. She cannot give one sweet to everyone because there are not enough. These three sweets are leftovers.", style: 'statement' },
    { text: "3 sweets left over, cannot make another equal round", style: 'emphasis' },
    { text: "We can't share these fairly without cutting them! 🔍", style: 'statement' },
    { text: "In mathematics, when we share items equally and have leftovers that cannot complete another round, we call them the remainder! Farah shared twenty-three sweets among four friends, giving each friend five sweets, with a remainder of three.", style: 'statement' },
    { text: "23 ÷ 4 = 5 remainder 3", style: 'emphasis' },
    { text: "The leftover is called the remainder! ➗", style: 'statement' },
    { text: "We can check our division using multiplication and addition! Four friends times five sweets each is twenty sweets. Add the three leftover sweets, and we get twenty-three! It matches perfectly!", style: 'statement' },
    { text: "(5 × 4) + 3 = 23", style: 'emphasis' },
    { text: "Checking our work makes us super mathematicians! 🚀", style: 'statement' },
    { text: "Now it's your turn to practice! We will explore sharing objects, building formal long division, and writing division sentences. Let's go practice in the sandbox!", style: 'statement' },
    { text: "Equal groups with remainders — let's simulate!", style: 'emphasis' },
    { text: "Ready when you are! Let's explore! ✨", style: 'statement' },
    // Simulate
    { text: "Welcome to the Equal Sharing Grid. Drag the sweets into the plates to share them equally. Or tap Deal One Round to see how they distribute! Look at what is left in the leftover tray.", style: 'statement' },
    { text: "Welcome to the Long Division Builder. Let's learn the formal steps! Place the quotient digits above the bar, multiply by the divisor, and subtract to find the remainder.", style: 'statement' },
    { text: "Welcome to the Sentence Check Station. Solve the division sentence and check if quotient times divisor plus remainder equals the dividend!", style: 'statement' },
    // Reflect
    { text: "In your own words, what does a remainder mean in division?", style: 'question' },
    { text: "How confident do you feel dividing numbers with remainders?", style: 'question' },
    { text: "Congratulations! You've earned your Certificate of Achievement! Tap Finish to save your progress.", style: 'question' },
    // Play general
    { text: "Which option is correct?", style: 'statement' }
];

async function generate() {
    if (!apiKey) {
        console.error("VITE_ELEVENLABS_API_KEY environment variable is not defined.");
        process.exit(1);
    }
    const mapData = {};

    for (let i = 0; i < phrases.length; i++) {
        const { text, style } = phrases[i];
        const safeName = text.toLowerCase().replace(/[^a-z0-9]/g, '_').substring(0, 50);
        const filename = `audio_${safeName}_${i}.mp3`;
        const filepath = path.join(audioDir, filename);

        mapData[text] = `/assets/audio/${filename}`;

        if (fs.existsSync(filepath)) {
            console.log(`Skipping (already exists): ${filename}`);
            continue;
        }

        console.log(`Generating: ${filename}`);

        const settings = getElevenLabsSettings(style);

        try {
            const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'xi-api-key': apiKey
                },
                body: JSON.stringify({
                    text,
                    model_id: 'eleven_multilingual_v2',
                    voice_settings: settings
                })
            });

            if (!res.ok) {
                console.error(`Failed to generate ${filename}: ${res.statusText}`);
                const textErr = await res.text();
                console.error(textErr);
                continue;
            }

            const buffer = await res.arrayBuffer();
            fs.writeFileSync(filepath, Buffer.from(buffer));
            console.log(`Saved: ${filename}`);
        } catch (err) {
            console.error(`Error with ${filename}:`, err.message);
        }

        await new Promise(r => setTimeout(r, 500));
    }

    const mapFile = path.join(__dirname, '../src/utils/audioMap.js');
    fs.writeFileSync(mapFile, `export const audioMap = ${JSON.stringify(mapData, null, 2)};\n`);
    console.log('Done generating! Map saved to src/utils/audioMap.js');
}

generate();
