/* script.js */
const questions = [
    { q: "When someone says 'Skibidi Toilet', your reaction is:", o: [{t:"I am Skibidi", a:10}, {t:"My entire feed is Skibidi", a:14}, {t:"I've seen it, it's weird", a:22}, {t:"What is that?", a:40}], c:"internet" },
    { q: "How do you usually text laugh?", o: [{t:"💀 or 😭", a:18}, {t:"LMAO / LOL", a:26}, {t:"😂 or 🤣", a:38}, {t:"Haha.", a:50}], c:"social" },
    { q: "Which of these devices did you use first?", o: [{t:"iPad", a:12}, {t:"Nintendo DS / Wii", a:22}, {t:"GameBoy Color / N64", a:32}, {t:"Atari / NES", a:48}], c:"gamer" },
    { q: "How often do you open TikTok?", o: [{t:"100+ times a day", a:16}, {t:"A few times daily", a:24}, {t:"Rarely, I use Reels/Shorts", a:32}, {t:"I don't have it installed", a:45}], c:"social" },
    { q: "What does 'POV' mean to you?", o: [{t:"A meme format", a:16}, {t:"Point of View", a:30}, {t:"A camera angle", a:45}, {t:"I have no idea", a:60}], c:"internet" },
    { q: "Your main method of communication is:", o: [{t:"Snapchat / Discord", a:16}, {t:"Instagram DMs", a:22}, {t:"iMessage / WhatsApp", a:32}, {t:"Phone Calls", a:55}], c:"social" },
    { q: "What's your relationship with floppy disks?", o: [{t:"The save icon?", a:15}, {t:"I saw one in a museum", a:20}, {t:"I played educational games on them", a:35}, {t:"I used them for real work", a:50}], c:"mental" },
    { q: "Choose a legendary internet era:", o: [{t:"TikTok Dances", a:14}, {t:"Vine & MLG", a:24}, {t:"Rage Comics & Nyan Cat", a:31}, {t:"Flash Animations & eBaum's World", a:42}], c:"internet" },
    { q: "How do you feel about your back right now?", o: [{t:"It's fine?", a:15}, {t:"A little sore sometimes", a:25}, {t:"I have to stretch daily", a:35}, {t:"Everything hurts", a:55}], c:"mental" },
    { q: "Your first social media profile was on:", o: [{t:"TikTok", a:14}, {t:"Instagram", a:22}, {t:"Facebook / MySpace", a:34}, {t:"AOL / Forums", a:48}], c:"social" },
    { q: "Which game brings the most nostalgia?", o: [{t:"Roblox / Fortnite", a:14}, {t:"Minecraft", a:22}, {t:"Club Penguin / RuneScape", a:30}, {t:"Pac-Man / Tetris", a:45}], c:"gamer" },
    { q: "What's a 'VHS'?", o: [{t:"A retro aesthetic", a:16}, {t:"A tape I watched Disney movies on", a:28}, {t:"I used to record TV shows on it", a:42}, {t:"Be Kind, Rewind", a:50}], c:"mental" },
    { q: "Pick a slang word you've used recently:", o: [{t:"Rizz / Gyatt", a:12}, {t:"Bet / Cap", a:20}, {t:"Lit / YOLO", a:30}, {t:"Cool / Awesome", a:45}], c:"social" },
    { q: "Where do you watch most of your videos?", o: [{t:"TikTok / Shorts", a:15}, {t:"YouTube", a:25}, {t:"Streaming Services (Netflix)", a:35}, {t:"Cable TV", a:55}], c:"internet" },
    { q: "Did you ever have a customized ringtone?", o: [{t:"No, my phone is always on silent", a:20}, {t:"I used a preset one", a:30}, {t:"Yes, I bought it via SMS", a:38}, {t:"Yes, I recorded it off the radio", a:48}], c:"mental" },
    { q: "What is LimeWire?", o: [{t:"A citrus drink?", a:16}, {t:"A crypto thing?", a:22}, {t:"The reason my family PC got a virus", a:34}, {t:"A file sharing program", a:45}], c:"internet" },
    { q: "If the internet goes out, you:", o: [{t:"Stare at the ceiling and cry", a:15}, {t:"Play offline mobile games", a:22}, {t:"Read a book or clean", a:35}, {t:"Enjoy the peace and quiet", a:50}], c:"mental" },
    { q: "How do you navigate somewhere new?", o: [{t:"Apple/Google Maps on CarPlay", a:25}, {t:"Google Maps on phone", a:32}, {t:"Printed MapQuest directions", a:42}, {t:"A physical Atlas", a:60}], c:"mental" },
    { q: "What was your first phone?", o: [{t:"iPhone 10 or newer", a:12}, {t:"An older iPhone or Samsung", a:22}, {t:"Slide phone / BlackBerry", a:32}, {t:"Nokia brick / Flip phone", a:45}], c:"social" },
    { q: "Pick a music player:", o: [{t:"Spotify Premium", a:20}, {t:"SoundCloud", a:25}, {t:"iPod Nano / Shuffle", a:33}, {t:"Walkman / Discman", a:48}], c:"internet" },
    { q: "Do you know how to code HTML?", o: [{t:"No, I use website builders", a:20}, {t:"I know a little from school", a:25}, {t:"Yes, to customize my MySpace", a:35}, {t:"I hand-coded websites in the 90s", a:50}], c:"internet" },
    { q: "What happens when you run out of data?", o: [{t:"I have unlimited data", a:18}, {t:"I hunt for Wi-Fi", a:25}, {t:"I wait until next month", a:35}, {t:"I pay per text message anyway", a:55}], c:"social" },
    { q: "Choose a default profile picture style:", o: [{t:"Anime character", a:16}, {t:"A meme", a:22}, {t:"Selfie in the mirror", a:30}, {t:"A picture of my dog/car", a:45}], c:"social" },
    { q: "Your thoughts on AI?", o: [{t:"I use it for homework daily", a:15}, {t:"It's helpful for coding/writing", a:26}, {t:"It's kind of scary", a:40}, {t:"Terminator is happening", a:55}], c:"internet" },
    { q: "What does 'T9' mean to you?", o: [{t:"A sports team?", a:18}, {t:"A keyboard layout", a:25}, {t:"How I used to text without looking", a:38}, {t:"A terminator model", a:50}], c:"mental" },
    { q: "Your go-to way to share photos:", o: [{t:"AirDrop / BeReal", a:18}, {t:"Instagram Stories", a:25}, {t:"Facebook Albums", a:40}, {t:"Printing them out", a:60}], c:"social" },
    { q: "Did you ever 'burn' a CD?", o: [{t:"Like, set it on fire?", a:14}, {t:"No, I just use Spotify", a:22}, {t:"Yes, making mixtapes for friends", a:35}, {t:"Yes, and I kept them in a huge binder", a:45}], c:"mental" },
    { q: "What's your favorite late-night activity?", o: [{t:"Doomscrolling TikTok", a:16}, {t:"Gaming with the squad", a:22}, {t:"Watching a Netflix series", a:32}, {t:"Sleeping. I value my sleep.", a:45}], c:"mental" },
    { q: "How do you feel about lowercase typing?", o: [{t:"it's an aesthetic", a:16}, {t:"I do it when I'm mad", a:24}, {t:"I use normal capitalization", a:35}, {t:"I USE CAPS LOCK A LOT", a:55}], c:"internet" },
    { q: "Choose an internet legend:", o: [{t:"IShowSpeed", a:14}, {t:"MrBeast", a:20}, {t:"PewDiePie", a:28}, {t:"Leeroy Jenkins", a:40}], c:"gamer" },
    { q: "What is 'Blockbuster'?", o: [{t:"A big movie", a:16}, {t:"An old store that went bankrupt", a:25}, {t:"Where I rented games on Friday nights", a:38}, {t:"My weekend hangout spot", a:48}], c:"mental" },
    { q: "How do you pay for things?", o: [{t:"Apple Pay / Cash App", a:18}, {t:"Tap to pay card", a:28}, {t:"Inserting the chip", a:38}, {t:"Cash or Check", a:60}], c:"mental" },
    { q: "What was your encyclopedia?", o: [{t:"ChatGPT", a:15}, {t:"Wikipedia", a:25}, {t:"Encarta CD-ROM", a:38}, {t:"Britannica physical books", a:55}], c:"internet" },
    { q: "Have you ever blown into a cartridge?", o: [{t:"A vape?", a:16}, {t:"No, why would I do that?", a:22}, {t:"Yes, to make the game work", a:35}, {t:"Yes, and I used a Q-tip with alcohol", a:45}], c:"gamer" },
    { q: "Pick a messaging status:", o: [{t:"Do Not Disturb", a:18}, {t:"Online", a:28}, {t:"BRB / AFK", a:35}, {t:"~*~ sLiPpiN InTo DaRkNeSs ~*~", a:38}], c:"social" },
    { q: "Who is your favorite streamer?", o: [{t:"Kai Cenat / xQc", a:16}, {t:"Ninja / Pokimane", a:24}, {t:"I watch YouTube essays instead", a:32}, {t:"What is a streamer?", a:50}], c:"gamer" },
    { q: "Did you ever have a Tamagotchi?", o: [{t:"What is that?", a:15}, {t:"An app on my phone", a:22}, {t:"Yes, I kept it alive for weeks", a:34}, {t:"Yes, they were banned in my school", a:42}], c:"gamer" },
    { q: "Your camera roll is mostly:", o: [{t:"Memes and screenshots", a:16}, {t:"Selfies and friends", a:24}, {t:"Pets and food", a:35}, {t:"Accidental blurry photos", a:55}], c:"social" },
    { q: "What is 'Dial-up'?", o: [{t:"A prank calling app?", a:15}, {t:"A slow internet connection", a:25}, {t:"The screeching sound of my childhood", a:38}, {t:"How I checked my email", a:50}], c:"internet" },
    { q: "Finally, how honestly did you answer?", o: [{t:"No cap, 100% fr", a:15}, {t:"I answered honestly", a:28}, {t:"Pretty accurately", a:38}, {t:"I plead the fifth", a:50}], c:"mental" }
];

let currentQuestion = 0;
let scores = { internet: [], social: [], gamer: [], mental: [] };
let allScores = [];

const screens = {
    landing: document.getElementById('landing-screen'),
    quiz: document.getElementById('quiz-screen'),
    loading: document.getElementById('loading-screen'),
    results: document.getElementById('results-screen')
};

const loadingMessages = [
    "Consulting ancient memes...",
    "Analyzing your TikTok addiction...",
    "Checking your gaming history...",
    "Scanning your internet soul...",
    "Calculating back pain severity...",
    "Measuring emoji irony levels..."
];

// Switch screens
function showScreen(screenName) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    setTimeout(() => {
        screens[screenName].classList.add('active');
    }, 50);
}

// Start Game
document.getElementById('start-btn').addEventListener('click', () => {
    currentQuestion = 0;
    scores = { internet: [], social: [], gamer: [], mental: [] };
    allScores = [];
    showScreen('quiz');
    renderQuestion();
});

// Render Question
function renderQuestion() {
    const qData = questions[currentQuestion];
    document.getElementById('current-q-num').innerText = currentQuestion + 1;
    document.getElementById('progress-fill').style.width = `${(currentQuestion / questions.length) * 100}%`;
    document.getElementById('question-text').innerText = qData.q;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    qData.o.forEach((opt) => {
        const btn = document.createElement('div');
        btn.className = 'option';
        btn.innerText = opt.t;
        btn.onclick = () => handleAnswer(opt.a, qData.c);
        optionsContainer.appendChild(btn);
    });
}

// Handle Answer
function handleAnswer(ageValue, category) {
    scores[category].push(ageValue);
    allScores.push(ageValue);
    
    currentQuestion++;
    if (currentQuestion < questions.length) {
        renderQuestion();
    } else {
        calculateResults();
    }
}

// Loading & Results
function calculateResults() {
    showScreen('loading');
    
    let msgIndex = 0;
    const msgInterval = setInterval(() => {
        msgIndex = (msgIndex + 1) % loadingMessages.length;
        document.getElementById('loading-msg').innerText = loadingMessages[msgIndex];
    }, 800);

    setTimeout(() => {
        clearInterval(msgInterval);
        
        // Calculate averages
        const getAvg = arr => arr.length ? Math.round(arr.reduce((a,b)=>a+b,0)/arr.length) : 25;
        
        const estAge = getAvg(allScores);
        const intAge = getAvg(scores.internet);
        const socAge = getAvg(scores.social);
        const gamAge = getAvg(scores.gamer);
        const menAge = getAvg(scores.mental);
        
        // Populate DOM
        document.getElementById('estimated-age').innerText = estAge;
        document.getElementById('internet-age').innerText = intAge;
        document.getElementById('social-age').innerText = socAge;
        document.getElementById('gamer-age').innerText = gamAge;
        document.getElementById('mental-age').innerText = menAge;
        
        document.getElementById('confidence-score').innerText = `${Math.floor(Math.random() * 10) + 85}%`;
        
        // Title logic
        let title = "The Internet Wanderer";
        let expl = "Your digital footprint is perfectly balanced.";
        
        if (estAge < 18) {
            title = "The Gen Z Overlord";
            expl = "Your brain is entirely powered by short-form content and modern slang. You are the future.";
        } else if (estAge < 26) {
            title = "The TikTok Goblin";
            expl = "You remember a world without iPads, but you still spend 4 hours a day doomscrolling.";
        } else if (estAge < 35) {
            title = "The Meme Archaeologist";
            expl = "You lived through the golden era of the internet. You miss the old YouTube, but adapt to survive.";
        } else if (estAge < 45) {
            title = "The Millennial Elder";
            expl = "You still use laughing emojis ironically and know exactly what a floppy disk sounds like.";
        } else {
            title = "The Internet Grandpa";
            expl = "You type with proper punctuation, sign off on text messages, and have a healthy sleep schedule.";
        }
        
        document.getElementById('user-title').innerText = title;
        document.getElementById('funny-explanation').innerText = expl;
        
        showScreen('results');
        triggerConfetti();
    }, 3500);
}

// Buttons
document.getElementById('restart-btn').addEventListener('click', () => {
    showScreen('landing');
});

document.getElementById('share-btn').addEventListener('click', () => {
    const age = document.getElementById('estimated-age').innerText;
    const title = document.getElementById('user-title').innerText;
    const text = `AI guessed my age is ${age}! I am "${title}".\nCan the AI guess your age?\n🎂 Play now!`;
    
    if (navigator.share) {
        navigator.share({ title: 'Guess Your Age AI', text: text }).catch(console.error);
    } else {
        navigator.clipboard.writeText(text);
        const btn = document.getElementById('share-btn');
        btn.innerText = "Copied to Clipboard!";
        setTimeout(() => btn.innerText = "Share Result", 2000);
    }
});

// Simple Confetti
function triggerConfetti() {
    for (let i = 0; i < 50; i++) {
        const conf = document.createElement('div');
        conf.style.position = 'fixed';
        conf.style.left = Math.random() * 100 + 'vw';
        conf.style.top = '-10px';
        conf.style.width = '10px';
        conf.style.height = '10px';
        conf.style.backgroundColor = ['#8b5cf6', '#06b6d4', '#ec4899', '#ffffff'][Math.floor(Math.random()*4)];
        conf.style.borderRadius = '50%';
        conf.style.zIndex = '9999';
        conf.style.transition = 'transform 3s ease-in, opacity 3s';
        
        document.body.appendChild(conf);
        
        setTimeout(() => {
            conf.style.transform = `translateY(100vh) rotate(${Math.random() * 360}deg)`;
            conf.style.opacity = '0';
        }, 50);
        
        setTimeout(() => conf.remove(), 3000);
    }
}