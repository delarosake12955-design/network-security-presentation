/* =========================================================
   MODULE 12 — NETWORK SECURITY
   FUTURISTIC SLIDE TRANSITION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       CREATE TRANSITION
    ===================================================== */

    const transition = document.createElement("div");

    transition.className = "cyber-transition";

    transition.innerHTML = `

        <!-- BACKGROUND -->

        <div class="cyber-grid"></div>

        <div class="cyber-vignette"></div>

        <div class="scan-beam"></div>


        <!-- CORNER HUD -->

        <div class="hud hud-top-left">
            <span>SECURITY_PROTOCOL</span>
            <b>ACTIVE</b>
        </div>

        <div class="hud hud-top-right">
            <span>MODULE_12</span>
            <b>NETWORK</b>
        </div>

        <div class="hud hud-bottom-left">
            <span>ENCRYPTION</span>
            <b>AES-256</b>
        </div>

        <div class="hud hud-bottom-right">
            <span>CONNECTION</span>
            <b>SECURE</b>
        </div>


        <!-- CENTER -->

        <div class="transition-center">

            <!-- ROTATING OUTER RINGS -->

            <div class="ring ring-1"></div>

            <div class="ring ring-2"></div>

            <div class="ring ring-3"></div>

            <div class="ring ring-4"></div>


            <!-- CENTER CORE -->

            <div class="core">

                <div class="core-inner">

                    <span class="core-symbol">
                        ◈
                    </span>

                </div>

            </div>


            <!-- TEXT -->

            <div class="system-label">
                NETWORK SECURITY
            </div>

            <h1>
                SYSTEM TRANSFER
            </h1>

            <div class="system-status">

                <span class="status-dot"></span>

                SECURE CONNECTION

            </div>


            <!-- PROGRESS -->

            <div class="progress-wrapper">

                <div class="progress-track">

                    <div class="progress-bar"></div>

                    <div class="progress-glow"></div>

                </div>

            </div>


            <div class="progress-info">

                <span id="transition-percent">
                    00
                </span>

                <span>
                    %
                </span>

            </div>


            <div
                class="loading-message"
                id="loading-message"
            >
                INITIALIZING SECURITY PROTOCOL...
            </div>


            <!-- DATA STREAM -->

            <div class="data-stream">

                <span>01001001</span>
                <span>11010110</span>
                <span>00110101</span>
                <span>10101100</span>
                <span>01101001</span>

            </div>

        </div>


        <!-- TOP SCAN -->

        <div class="top-scan"></div>

    `;

    document.body.appendChild(transition);


    /* =====================================================
       FUTURISTIC CSS
    ===================================================== */

    const style = document.createElement("style");

    style.textContent = `

        /* =================================================
           MAIN SCREEN
        ================================================= */

        .cyber-transition {

            position: fixed;

            inset: 0;

            z-index: 999999;

            display: flex;

            align-items: center;

            justify-content: center;

            overflow: hidden;

            background:

                radial-gradient(
                    circle at center,
                    rgba(0, 238, 210, .14),
                    transparent 28%
                ),

                radial-gradient(
                    circle at center,
                    rgba(0, 150, 255, .08),
                    transparent 55%
                ),

                #01050a;

            opacity: 0;

            pointer-events: none;

            transition:
                opacity .25s ease;

        }


        .cyber-transition.active {

            opacity: 1;

            pointer-events: all;

        }


        /* =================================================
           GRID
        ================================================= */

        .cyber-grid {

            position: absolute;

            inset: -20%;

            background-image:

                linear-gradient(
                    rgba(0, 220, 255, .075) 1px,
                    transparent 1px
                ),

                linear-gradient(
                    90deg,
                    rgba(0, 220, 255, .075) 1px,
                    transparent 1px
                );

            background-size:
                45px 45px;

            transform:

                perspective(500px)

                rotateX(60deg)

                translateY(20%);

            transform-origin:
                center bottom;

            animation:
                gridMove 3s linear infinite;

        }


        @keyframes gridMove {

            from {

                background-position:
                    0 0;

            }

            to {

                background-position:
                    0 90px;

            }

        }


        /* =================================================
           VIGNETTE
        ================================================= */

        .cyber-vignette {

            position: absolute;

            inset: 0;

            background:

                radial-gradient(
                    ellipse,
                    transparent 35%,
                    rgba(0,0,0,.72) 100%
                );

        }


        /* =================================================
           SCAN BEAM
        ================================================= */

        .scan-beam {

            position: absolute;

            left: -10%;

            top: -10%;

            width: 120%;

            height: 3px;

            background:

                linear-gradient(
                    90deg,
                    transparent,
                    #00e5c0,
                    #00d9ff,
                    #ffffff,
                    #00d9ff,
                    #00e5c0,
                    transparent
                );

            box-shadow:

                0 0 8px #00e5c0,

                0 0 25px #00d9ff,

                0 0 60px rgba(0,229,192,.7);

            animation:
                scanDown 1.5s linear infinite;

        }


        @keyframes scanDown {

            from {
                top: -10%;
            }

            to {
                top: 110%;
            }

        }


        /* =================================================
           HUD CORNERS
        ================================================= */

        .hud {

            position: absolute;

            display: flex;

            flex-direction: column;

            gap: 5px;

            font-family:
                "Courier New",
                monospace;

            font-size: 8px;

            letter-spacing: 2px;

            color:
                rgba(88, 178, 201, .65);

            z-index: 10;

        }


        .hud b {

            color: #00e5c0;

            text-shadow:
                0 0 8px #00e5c0;

        }


        .hud-top-left {

            top: 35px;

            left: 45px;

        }


        .hud-top-right {

            top: 35px;

            right: 45px;

            text-align: right;

        }


        .hud-bottom-left {

            bottom: 35px;

            left: 45px;

        }


        .hud-bottom-right {

            bottom: 35px;

            right: 45px;

            text-align: right;

        }


        /* =================================================
           CENTER
        ================================================= */

        .transition-center {

            position: relative;

            width: 500px;

            padding: 45px;

            text-align: center;

            z-index: 20;

        }


        /* =================================================
           RINGS
        ================================================= */

        .ring {

            position: absolute;

            left: 50%;

            top: 70px;

            transform:
                translate(-50%, -50%);

            border-radius: 50%;

            pointer-events: none;

        }


        .ring-1 {

            width: 150px;

            height: 150px;

            border:

                1px solid
                rgba(0,255,200,.6);

            box-shadow:

                0 0 15px
                rgba(0,255,200,.25);

            animation:
                rotateClockwise 5s linear infinite;

        }


        .ring-2 {

            width: 190px;

            height: 190px;

            border:

                1px dashed
                rgba(0,210,255,.45);

            animation:
                rotateCounter 8s linear infinite;

        }


        .ring-3 {

            width: 240px;

            height: 240px;

            border:

                1px dotted
                rgba(0,255,200,.3);

            animation:
                rotateClockwise 12s linear infinite;

        }


        .ring-4 {

            width: 290px;

            height: 290px;

            border:

                1px solid
                rgba(0,170,255,.15);

            animation:
                rotateCounter 18s linear infinite;

        }


        @keyframes rotateClockwise {

            from {
                transform:
                    translate(-50%, -50%)
                    rotate(0deg);
            }

            to {
                transform:
                    translate(-50%, -50%)
                    rotate(360deg);
            }

        }


        @keyframes rotateCounter {

            from {
                transform:
                    translate(-50%, -50%)
                    rotate(360deg);
            }

            to {
                transform:
                    translate(-50%, -50%)
                    rotate(0deg);
            }

        }


        /* =================================================
           CORE
        ================================================= */

        .core {

            position: relative;

            width: 105px;

            height: 105px;

            margin:
                0 auto 110px;

            display: flex;

            align-items: center;

            justify-content: center;

            border-radius: 50%;

            background:

                radial-gradient(
                    circle,
                    #00e5c0 0%,
                    rgba(0,229,192,.25) 30%,
                    transparent 70%
                );

            box-shadow:

                0 0 15px #00e5c0,

                0 0 40px
                rgba(0,229,192,.65),

                0 0 90px
                rgba(0,217,255,.3);

            animation:
                corePulse 2s ease-in-out infinite;

        }


        .core-inner {

            width: 62px;

            height: 62px;

            display: flex;

            align-items: center;

            justify-content: center;

            border:

                1px solid
                rgba(255,255,255,.65);

            border-radius: 50%;

            background:

                rgba(0,20,28,.8);

            box-shadow:

                inset 0 0 20px
                rgba(0,229,192,.4);

        }


        .core-symbol {

            color: #ffffff;

            font-size: 25px;

            text-shadow:

                0 0 10px #00e5c0,

                0 0 25px #00d9ff;

            animation:
                symbolSpin 3s linear infinite;

        }


        @keyframes corePulse {

            0%,
            100% {

                transform: scale(1);

            }

            50% {

                transform: scale(1.08);

            }

        }


        @keyframes symbolSpin {

            from {
                transform: rotate(0deg);
            }

            to {
                transform: rotate(360deg);
            }

        }


        /* =================================================
           TEXT
        ================================================= */

        .system-label {

            color: #00d9ff;

            font-size: 9px;

            font-weight: 800;

            letter-spacing: 5px;

            text-shadow:
                0 0 12px #00d9ff;

        }


        .transition-center h1 {

            margin-top: 10px;

            color: white;

            font-size: 32px;

            font-weight: 900;

            letter-spacing: 5px;

            text-shadow:

                0 0 10px white,

                0 0 25px #00e5c0,

                0 0 50px
                rgba(0,229,192,.4);

        }


        /* =================================================
           STATUS
        ================================================= */

        .system-status {

            margin-top: 13px;

            display: flex;

            justify-content: center;

            align-items: center;

            gap: 9px;

            color: #00e5c0;

            font-family:
                "Courier New",
                monospace;

            font-size: 8px;

            letter-spacing: 3px;

        }


        .status-dot {

            width: 6px;

            height: 6px;

            border-radius: 50%;

            background: #00e5c0;

            box-shadow:

                0 0 8px #00e5c0,

                0 0 18px #00e5c0;

            animation:
                statusPulse 1s infinite;

        }


        @keyframes statusPulse {

            0%,
            100% {
                opacity: .35;
            }

            50% {
                opacity: 1;
            }

        }


        /* =================================================
           PROGRESS
        ================================================= */

        .progress-wrapper {

            margin-top: 30px;

            width: 100%;

        }


        .progress-track {

            position: relative;

            width: 100%;

            height: 3px;

            background:

                rgba(255,255,255,.08);

            overflow: hidden;

        }


        .progress-bar {

            width: 0%;

            height: 100%;

            background:

                linear-gradient(
                    90deg,
                    #00d9ff,
                    #00e5c0,
                    #ffffff
                );

            box-shadow:

                0 0 10px #00e5c0,

                0 0 25px #00d9ff;

        }


        .progress-glow {

            position: absolute;

            top: -4px;

            width: 25px;

            height: 11px;

            background: #ffffff;

            filter: blur(5px);

            opacity: .8;

        }


        /* =================================================
           PERCENTAGE
        ================================================= */

        .progress-info {

            margin-top: 12px;

            color: #6fffe2;

            font-family:
                "Courier New",
                monospace;

            font-size: 11px;

            font-weight: bold;

            letter-spacing: 4px;

            text-shadow:
                0 0 10px #00e5c0;

        }


        /* =================================================
           LOADING MESSAGE
        ================================================= */

        .loading-message {

            margin-top: 18px;

            color:
                rgba(112,151,169,.75);

            font-family:
                "Courier New",
                monospace;

            font-size: 8px;

            letter-spacing: 2px;

            animation:
                loadingBlink 1s infinite;

        }


        @keyframes loadingBlink {

            0%,
            100% {
                opacity: .35;
            }

            50% {
                opacity: 1;
            }

        }


        /* =================================================
           DATA STREAM
        ================================================= */

        .data-stream {

            display: flex;

            justify-content: center;

            gap: 18px;

            margin-top: 28px;

            color:
                rgba(0,229,192,.2);

            font-family:
                "Courier New",
                monospace;

            font-size: 7px;

            letter-spacing: 2px;

            animation:
                dataFlicker .7s infinite alternate;

        }


        @keyframes dataFlicker {

            from {
                opacity: .3;
            }

            to {
                opacity: .8;
            }

        }


        /* =================================================
           TOP SCAN
        ================================================= */

        .top-scan {

            position: absolute;

            top: 0;

            left: 0;

            width: 100%;

            height: 1px;

            background: #00e5c0;

            box-shadow:
                0 0 15px #00e5c0;

        }


        /* =================================================
           MOBILE
        ================================================= */

        @media(max-width:700px) {

            .transition-center {

                width: 90%;

                padding: 25px;

            }

            .transition-center h1 {

                font-size: 22px;

            }

            .ring-4 {

                width: 240px;

                height: 240px;

            }

            .hud {

                display: none;

            }

        }

    `;

    document.head.appendChild(style);


    /* =====================================================
       LINK DETECTION
    ===================================================== */

    const links = document.querySelectorAll(
        "a[href$='.html']"
    );


    links.forEach(link => {

        link.addEventListener("click", event => {

            const destination =
                link.getAttribute("href");


            if (
                !destination ||
                destination.startsWith("#")
            ) {
                return;
            }


            event.preventDefault();


            startTransition(destination);

        });

    });


    /* =====================================================
       START TRANSITION
    ===================================================== */

    function startTransition(destination) {

        transition.classList.add("active");


        const progress =
            transition.querySelector(".progress-bar");

        const glow =
            transition.querySelector(".progress-glow");

        const percent =
            transition.querySelector("#transition-percent");

        const message =
            transition.querySelector("#loading-message");


        const messages = [

            "INITIALIZING SECURITY PROTOCOL...",

            "SCANNING NETWORK ENVIRONMENT...",

            "VERIFYING SECURE CHANNEL...",

            "ENCRYPTING CONNECTION...",

            "AUTHENTICATING MODULE...",

            "ESTABLISHING SECURE LINK...",

            "TRANSFER COMPLETE"

        ];


        let value = 0;


        const interval = setInterval(() => {

            value +=
                Math.floor(
                    Math.random() * 7
                ) + 4;


            if (value >= 100) {

                value = 100;

            }


            progress.style.width =
                value + "%";


            glow.style.left =
                `calc(${value}% - 12px)`;


            percent.textContent =
                String(value).padStart(2, "0");


            const messageIndex =
                Math.min(
                    Math.floor(value / 16),
                    messages.length - 1
                );


            message.textContent =
                messages[messageIndex];


            if (value >= 100) {

                clearInterval(interval);


                setTimeout(() => {

                    window.location.href =
                        destination;

                }, 300);

            }

        }, 55);

    }

});


/* ==========================================
   KEYBOARD PRESENTATION CONTROLS
========================================== */

document.addEventListener("keydown", (event) => {

    /* Ignore keys when typing in an input */
    if (
        event.target.tagName === "INPUT" ||
        event.target.tagName === "TEXTAREA"
    ) {
        return;
    }

    const currentPage =
        window.location.pathname
            .split("/")
            .pop();


    /* ==========================================
       RIGHT ARROW → NEXT
    ========================================== */

    if (event.key === "ArrowRight" || event.key === " ") {

        event.preventDefault();

        const nextButton =
            document.querySelector(
                'a[href$=".html"].next, a.navigation.next'
            );

        if (nextButton) {

            nextButton.click();

        }

    }


    /* ==========================================
       LEFT ARROW → PREVIOUS
    ========================================== */

    if (event.key === "ArrowLeft") {

        event.preventDefault();

        const previousButton =
            document.querySelector(
                'a.navigation.previous'
            );

        if (previousButton) {

            previousButton.click();

        }

    }


    /* ==========================================
       ESC → END PRESENTATION
    ========================================== */

    if (event.key === "Escape") {

        event.preventDefault();

        window.location.href =
            "index.html";

    }

});