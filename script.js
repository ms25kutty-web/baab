/* =====================================================
   OPENING SCREEN
===================================================== */

function enterHeart() {

    const opening =
        document.getElementById("opening-screen");

    opening.classList.add("opening-hide");


    // Start music after user's direct tap
    const music =
        document.getElementById("bgMusic");

    music.volume = 0.45;

    music.play()
        .then(() => {

            musicStarted = true;

            updateMusicButton();

        })
        .catch(() => {

            musicStarted = false;

            updateMusicButton();

        });


    setTimeout(() => {

        opening.style.display = "none";

        document.getElementById("auth-screen").style.display =
            "flex";

    }, 1300);

}/* =====================================================
   VARIABLES
===================================================== */

let step = 0;
let qStep = 0;
let awIdx = 0;

let letterStarted = false;
let musicStarted = false;

const anims = [
    "t-stage - flip",
    "t-curtain- part",
    "t-deck- shuffle",
    "t-matrix-dissolve"
];


/* =====================================================
   PASSWORD
===================================================== */

const passcode = document.getElementById("passcode");

passcode.addEventListener("input", function () {

    if (this.value === "0711") {

        startApp();

    } else {

        document.getElementById("wrongCode").style.display = "none";
    }

});


/* =====================================================
   START APP
===================================================== */

function startApp() {

    document.getElementById("auth-screen").style.display = "none";

    document.getElementById("container").style.display = "flex";

    startBg();

    
}


/* =====================================================
   MUSIC
===================================================== */

function startMusic() {

    const music = document.getElementById("bgMusic");

    music.volume = 0.45;

    music.play()
        .then(() => {

            musicStarted = true;

            updateMusicButton();

        })
        .catch(() => {

            // Browser may block autoplay.
            // User can press Music button.

            musicStarted = false;

            updateMusicButton();
        });

}


function toggleMusic() {

    const music = document.getElementById("bgMusic");

    if (music.paused) {

        music.play();

        musicStarted = true;

    } else {

        music.pause();

        musicStarted = false;
    }

    updateMusicButton();
}


function updateMusicButton() {

    const btn = document.getElementById("musicBtn");

    if (musicStarted) {

        btn.innerText = "🔊 Music ON";

    } else {

        btn.innerText = "🔇 Music OFF";
    }
}


/* =====================================================
   REASONS / QUOTES / MEMORIES
===================================================== */

const dataList = [

    {
        b: "REASON #1",
        t: "Much More Me",
        d: "I am much more me when I am with you baby ."
    },

    {
        b: "REASON #2",
        t: "Knowing Love",
        d: "If I know what love is, it is because of you nambuviya therla really 🥺."
    },

    {
        b: "REASON #3",
        t: "My Heartbeat",
        d: "I need you like a heart needs a beat."
    },

    {
        b: "REASON #4",
        t: "Awesome Vibes",
        d: "You make me feel awesome every second baby "
    },

    {
        b: "REASON #5",
        t: "Best Version",
        d: "You encourage me to be the best version of myself."
    },

    {
        b: "REASON #6",
        t: "My Power",
        d: "You are my strength. i am totally addicted to you baby 💞"
    },

    {
        b: "REASON #7",
        t: "Pure Happiness",
        d: "I feel so happy when I am with you."
    },

    {
        b: "REASON #8",
        t: "Completed",
        d: "My life feels complete with you."
    },

    {
        b: "REASON #9",
        t: "No More Doubt",
        d: "You make me feel better when I'm in doubt."
    },

    {
        b: "REASON #10",
        t: "Shining Light",
        d: "You are a shining light in the dark."
    },

    {
        b: "REASON #11",
        t: "Unconditional Love",
        d: "You teach me unconditional love.actual ah nee un style ah kudutha love ah na purinjikkala baby i am sorry"
    },

    {
        b: "REASON #12",
        t: "The Laughter",
        d: "You always make me laugh aana naan iniyaachum unkitta athigama kova padama pathukkuran thangoo ."
    },

    {
        b: "REASON #13",
        t: "Inspiration",
        d: "You inspire me to be a better person every day."
    },

    {
        b: "REASON #14",
        t: "Moon & Stars",
        d: "I love you more than the moon loves the stars more that everything."
    },

    {
        b: "REASON #15",
        t: "Beyond Counting",
        d: "I love you more than I can count stars ah kooda inime vara technology vachi count pannidalam baby na un mela vachi irukkura love ah mudiyathu baby i love you lotzzz."
    },

    {
        b: "REASON #16",
        t: "Absolute Trust",
        d: "I know I can trust you whatever the situation nee sonna seivan i need you i trust you ."
    },

    {
        b: "REASON #17",
        t: "The Missing Piece",
        d: "You fill the gaps in my soul I didn't know existed."
    },

    {
        b: "REASON #18",
        t: "Caring",
        d: "You take care of me when I'm sick aana naan tha theva illama tablet podama unna kashta paduthuran ini apdi irukka maatan baby ."
    },

    {
        b: "REASON #19",
        t: "Bright Side",
        d: "You always help me see the bright side of life."
    },

    {
        b: "REASON #20",
        t: "Your Duty",
        d: "You never run away from your responsibilities."
    },


    /* QUOTES */

    {
        b: "QUOTE #1",
        t: "First Thought",
        d: "You're the first person I want to tell when something beautiful happens not only beautiful anything."
    },

    {
        b: "QUOTE #2",
        t: "Favorite Place",
        d: "You're my favorite place to be un chest innum niraya naal aagum la i am waiting baby ."
    },

    {
        b: "QUOTE #3",
        t: "The Calm",
        d: "You're the calm after every storm in my life."
    },

    {
        b: "QUOTE #4",
        t: "Falling More",
        d: "Every little thing you do makes me fall for you even more."
    },

    {
        b: "QUOTE #5",
        t: "Choosing You",
        d: "You're the one my heart chooses every single day."
    },

    {
        b: "QUOTE #6",
        t: "The Melody",
        d: "Every love song suddenly makes sense because of you like ippa intha website la ippa nee ketutu irukka song ."
    },

    {
        b: "QUOTE #7",
        t: "Lucky Me",
        d: "I'm very very lucky to have you baby ."
    },

    {
        b: "QUOTE #8",
        t: "Building Dreams",
        d: "I want to build every dream with you by my side."
    },

    {
        b: "QUOTE #9",
        t: "Fulfillment",
        d: "With you, I have everything I truly need."
    },

    {
        b: "QUOTE #10",
        t: "Irreplaceable",
        d: "You're my once-in-a-lifetime kind of person nee mattum tha no one 🫂."
    },


    /* MEMORIES */

    {
        b: "MEMORIES #1",
        t: "Innikku Un Day!",
        d: "En ulagame nee dhaan ... indha journey unakaga tha chlm enjoy ."
    },

    {
        b: "MEMORIES #2",
        t: "The First Meet",
        d: "Andha modhal meeting... appove theriyum nee special nu aana en wife aaguvanu ninaikkala ✨."
    },

    {
        b: "MEMORIES #3",
        t: "En chella Kutty",
        d: "Un mela naan vechiruka love eppovume korayadhu d, always special to me."
    },

    {
        b: "MEMORIES #4",
        t: "Those Fights",
        d: "Namma sandai potalum, adhu namma love ah dhaan adhigama tha aakudhu baby nammadhan 🫂."
    },

    {
        b: "MEMORIES #5",
        t: "Un Sirippu",
        d: "Adhu dhaan d en motivation, nee sirichite irukkanum baby nee solluva la unnala enga appa maari enna pathukka mudiyathu na promise pandran namma life mudinji saagura nilamai vanthathum nee enkitta solluva unkitta tha en family ah vida happy ah irunthanu ."
    },

    {
        b: "MEMORIES #6",
        t: "My Strength",
        d: "Life la kashtama irukkura appo nee thara support i need it  baby."
    },

    {
        b: "MEMORIES #7",
        t: "Soulmate",
        d: "God unna enakaga mattume senjiruparo nu thonudhu chlm 🫴🏻🫰🏻 boon from the universe."
    },

    {
        b: "MEMORIES #8",
        t: "Best Friend",
        d: "Partner ah mattum illa, oru nalla friend ah vum nee irukae."
    },

    {
        b: "MEMORIES #9",
        t: "Second Mom",
        d: "Enna nee paathukura vidham... amma ku aprom nee dhaan di en ella naalaiyum birthday va maathuna en amma ku happy birthday ✨💘."
    },

    {
        b: "MEMORIES #10",
        t: "My World",
        d: "Nee illama ennaala oru nimisham kooda nenaika mudiyala baby i cant live without you 💗."
    },

    {
        b: "MEMORIES #11",
        t: "Infinite Talks",
        d: "Un kooda pesite irukanum pola irukum,time tha illa namma , kalyanam pannitu pesuvom 😘 jolly ah 🤗."
    },

    {
        b: "MEMORIES #12",
        t: "The Hugs",
        d: "Unna tight ah hug pannikita, ella kavalayum marandhudum thonum unna pakkura apolam but mudiyathe 🙄."
    },

    {
        b: "MEMORIES #13",
        t: "Un Eyes",
        d: "Un kannaiye paathutu irukalam pola irukum d Thangoo 🤩 ummaah un kannuku  ."
    },

    {
        b: "MEMORIES #14",
        t: "Baby Kena",
        d: "Unna chellama koopidradhu  enaku romba pudikkum neeyum enna solluva 😚😘."
    },

    {
        b: "MEMORIES #15",
        t: "My Luck",
        d: "Nee en vazhkaiku vandhadhu naan senja punniyam baby diamond di ne."
    },

    {
        b: "MEMORIES #16",
        t: "I Promise",
        d: "Life long un kooda irupen baby, unna vittu kuduka maaten enagaiyum unakku yaaro pudikkatho enakkum pudikkathu unna ignore pannangala naanum anga poga maatan u r my first and last baby 🐥🍼."
    },

    {
        b: "MEMORIES #17",
        t: "Stay With Me",
        d: "Ini vara ella birthdays um namma serndhu celebrate pannanum husband/wife ah🫴🏻🫰🏻."
    },

    {
        b: "MEMORIES #18",
        t: "Thinking of You",
        d: "Every second un nenapu mattum dhaan baby enna panra enga pora ana nee ethuvume solla matriya enakku oru maari irukkum 🙄naanum evlo vaati ketu sanda potu mudiyala 🥲 paravailla un ishtam baby 🐥🍼."
    },

    {
        b: "MEMORIES #19",
        t: "You Are Mine",
        d: "Vera yaarkum unna thara maaten di, nee enaku mattum dhaan Mineyyy✨."
    },

    {
        b: "MEMORIES #20",
        t: "Soul Love",
        d: "Un kooda vazhradhu dhaan en life oda purpose 🫴🏻🫰🏻."
    },

    {
        b: "MEMORIES #21",
        t: "Nee Venum",
        d: "Enakku nee eppovume venum baby... En kooda ore paadhaiyil nadapaaya?🫴🏻"
    },

    {
        b: "FINALE",
        t: "Say Yes baby !",
        d: "Un 'Yes' kaaga dhaan naan wait pandren..."
    },

    {
        b: "SURPRISE",
        t: "Ready  ah Thango?",
        d: "Just one more touch on my heart for your birthday surprise..."
    }

];


/* =====================================================
   HEART FLOW
===================================================== */

function handleFlow() {

    const wrap =
        document.getElementById("card-wrap");


    if (step < dataList.length) {

        wrap.className =
            anims[
                Math.floor(
                    Math.random() * anims.length
                )
            ];


        const data =
            dataList[step];


        document.getElementById("badge").innerText =
            data.b;


        document.getElementById("title").innerText =
            data.t;


        document.getElementById("desc").innerText =
            data.d;


       if (data.t === "Nee Venum") {

    document.getElementById("noBtn").style.display =
        "block";
}

step++;


/* After Memory #21 */

if (data.t === "Nee Venum") {

    setTimeout(() => {

        showPhotoSection();

    }, 1200);

    return;
}

    } else {

        wrap.style.display = "none";

        document.getElementById("core-trigger").style.display =
            "none";

        document.getElementById("noBtn").style.display =
            "none";

        document.getElementById("mystery-gift").style.display =
            "block";
    }

}


/* =====================================================
   GIFT → CAKE
===================================================== */

function showCake() {

    document.getElementById("mystery-gift").style.display =
        "none";

    document.getElementById("cake-zone").style.display =
        "block";
}


/* =====================================================
   CAKE KNIFE
===================================================== */

function moveKnife(e) {

    const knife =
        document.getElementById("knife");

    const cake =
        document.getElementById("cake-zone");

    const rect =
        cake.getBoundingClientRect();


    knife.style.left =
        (e.clientX - rect.left - 40) + "px";


    knife.style.top =
        (e.clientY - rect.top) + "px";
}


/* =====================================================
   CUT CAKE
===================================================== */

function cutCake() {

    const cake =
        document.getElementById("cake-zone");


    if (cake.classList.contains("cake-cut")) {
        return;
    }


    cake.classList.add("cake-cut");


    setTimeout(() => {

        cake.style.display = "none";

        document.getElementById("ias-section").style.display =
            "flex";

    }, 1200);
}


/* =====================================================
   QUESTIONS
===================================================== */

const qArr = [

    "One thing about me that makes you smile? 😊",

    "Favorite memory of us? 📸",

    "Hold my hand forever? 💍"

];


function showQuestions() {

    document.getElementById("ias-section").style.display =
        "none";


    document.getElementById("question-box").style.display =
        "block";


    updateQ();
}


function updateQ() {

    if (qStep < qArr.length) {

        document.getElementById("q-text").innerText =
            qArr[qStep];


        document.getElementById("answerInput").value =
            "";

    } else {

        document.getElementById("question-box").style.display =
            "none";


        document.getElementById("delivery-zone").style.display =
            "block";


        setTimeout(() => {

            document.getElementById("parrot").style.left =
                "45%";

        }, 1000);
    }
}


function handleQ() {

    const answer =
        document.getElementById("answerInput").value.trim();


    if (answer.length > 0) {

        qStep++;

        updateQ();
    }

}


/* =====================================================
   LETTER
===================================================== */

const letter = `Happy Birthday, My Love!

Today is all about celebrating the most amazing person in my life.

You are the reason behind so many of my smiles, my peace, and my happiness.

Thank you for always being there, for making every moment special, and for filling my heart with so much love.

On your special day, I wish you endless happiness, good health, success, and all the beautiful things life has to offer.

May every dream in your heart come true, and may this new year of your life bring ever more joy, laughter, and unforgettable memories.

I feel incredibly lucky to have you in my life.


Happy Birthday once again, my love.thank you for your  unconditional love and care en vazhkai full ah venum kidaikkuma baby i always need you 

I love you today, tomorrow, and always.

Luvvvvvvvvv uhhhhhhh ummmaaah 💋❤️`;


function openScroll() {

    if (letterStarted) {
        return;
    }

    letterStarted = true;


    document.getElementById("scroll").classList.add("open");


    const content =
        document.getElementById("scroll-content");


    let i = 0;


    function type() {

        if (i < letter.length) {

            content.textContent +=
                letter.charAt(i);


            i++;


            document.getElementById("scroll").scrollTop =
                9999;


            setTimeout(type, 30);

        } else {

            document.getElementById("rewardBtn").style.display =
                "block";
        }
    }


    type();
}


/* =====================================================
   AWARDS
===================================================== */

const awards = [

    {
        i: "🤍",
        t: "Purity of Soul Medal",
        d: "You help everyone even when they don't notice. Your heart is pure.un manasu ippa yaarukkum puriyalanu kavala padatha sariya one day they will ... baby "
    },

    {
        i: "🏅",
        t: "World's Best Lover Award",
        d: "Official recognition: No one in this world loves as truly as you do.unmaiya baby niraya girls kevalama ethetho pannum bothu nee evlo loyal ah true va irukka i am blessed 🤗"
    },

    {
        i: "📚",
        t: "Future IAS Pride Award",
        d: "For the hard-working soul who never gives up. Your success is written baby i am waiting for the day you put sign as IAS baby 🤩."
    },

    {
        i: "🛡️",
        t: "Unmatched Resilience Trophy",
        d: "Others ignored you, but you stayed kind. That is your power.dont change that attitude baby that is soo good i understood u r always right baby "
    },

    {
        i: "✨",
        t: "The Rare Diamond Award",
        d: "You are 1 in 8 billion. I am lucky I saw the diamond first.i am the only  hunter to hunt you "
    },

    {
        i: "🌟",
        t: "Selfless Soul Citation",
        d: "For making others happy even when your own heart was heavy.Romba nalla manasu baby ana unna yaarum purinjikkalanu kastmaa irukku sari vidu na irukkan pathukkalam nammadhan 🫂"
    },

    {
        i: "👑",
        t: "Queen of My Galaxy",
        d: "You aren't just a part of my life; you rule my heart  Forever baby 💖 ♾️."
    },

    {
        i: "💎",
        t: "The Miracle Award",
        d: "People like you are miracles. The world needs more of you."
    },

    {
        i: "🕊️",
        t: "Peace Maker Trophy",
        d: "For being the calm in my storm and the peace in my chaos.nee illana ennala inga irunthu irukka mudiyathu di saami 🫂"
    },

    {
        i: "👣🦶🏻",
        t: "Step to Success Award",
        d: "Every hard day is leading us to our beautiful future.so dont worry baby we will manage!!!"
    },

    {
        i: "❤️",
        t: "Infinite Patience Award",
        d: "For handling me and my moods with so much love. enkitta romba kovatha paduva but paravailla nallathan irukku "
    },

    {
        i: "🏵️",
        t: "Soulful Listener Badge",
        d: "For being the only one who truly hears my soul is you ."
    },

    {
        i: "🧭",
        t: "My Life Compass Medal",
        d: "For showing me the right path whenever I am lost."
    },

    {
        i: "🎁",
        t: "God's Best Gift Trophy",
        d: "The best thing that ever happened to me is YOU baby ."
    },

    {
        i: "💍",
        t: "Forever Promise Award",
        d: "A lifetime of my loyalty, protection, and endless love."
    }

];


function showRewards() {

    document.getElementById("delivery-zone").style.display =
        "none";


    document.getElementById("reward-zone").style.display =
        "flex";


    nextAward();
}


function nextAward() {

    if (awIdx < awards.length) {

        const award =
            awards[awIdx];


        document.getElementById("aw-icon").innerText =
            award.i;


        document.getElementById("aw-title").innerText =
            award.t;


        document.getElementById("aw-desc").innerText =
            award.d;


        awIdx++;

    } else {

        document.getElementById("reward-zone").innerHTML = `

            <div class="final-message">

                <div style="font-size:6rem;">
                    ❤️
                </div>

                <h1>
                    I Am Yours Forever
                </h1>

                <p>
                    Happy Birthday, Thango 👑
                </p>

            </div>

        `;
    }

}


/* =====================================================
   NO BUTTON
===================================================== */

function dodge() {

    const button =
        document.getElementById("noBtn");


    const maxX =
        window.innerWidth - 120;


    const maxY =
        window.innerHeight - 60;


    button.style.left =
        Math.max(10, Math.random() * maxX) + "px";


    button.style.top =
        Math.max(10, Math.random() * maxY) + "px";
}


/* =====================================================
   GALAXY BACKGROUND
===================================================== */

function startBg() {

    const canvas =
        document.getElementById("bgCanvas");


    const ctx =
        canvas.getContext("2d");


    let particles = [];


    function resizeCanvas() {

        canvas.width =
            window.innerWidth;


        canvas.height =
            window.innerHeight;
    }


    resizeCanvas();


    window.addEventListener(
        "resize",
        resizeCanvas
    );


    for (let i = 0; i < 120; i++) {

        particles.push({

            x:
                Math.random() *
                canvas.width,

            y:
                Math.random() *
                canvas.height,

            s:
                Math.random() * 3 + 1,

            sp:
                Math.random() * 1 + 0.5,

            type:
                Math.random() > 0.5
                    ? "heart"
                    : "star"

        });

    }


    function draw() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        particles.forEach(p => {

            if (p.type === "heart") {

                ctx.fillStyle =
                    "#ff477e";

                ctx.font =
                    "15px serif";

                ctx.fillText(
                    "❤️",
                    p.x,
                    p.y
                );

            } else {

                ctx.fillStyle =
                    "white";

                ctx.beginPath();

                ctx.arc(
                    p.x,
                    p.y,
                    p.s,
                    0,
                    Math.PI * 2
                );

                ctx.fill();
            }


            p.y -= p.sp;


            if (p.y < -20) {

                p.y =
                    canvas.height + 20;

                p.x =
                    Math.random() *
                    canvas.width;
            }

        });


        requestAnimationFrame(draw);
    }


    draw();
}
/* =====================================================
   MEMORIES → PHOTO GALLERY
===================================================== */

function showPhotoSection() {

    document.getElementById("card-wrap").style.display =
        "none";

    document.getElementById("core-trigger").style.display =
        "none";

    document.getElementById("photo-section").style.display =
        "block";
}


function continueAfterPhotos() {

    document.getElementById("photo-section").style.display =
        "none";

    document.getElementById("mystery-gift").style.display =
        "block";
}