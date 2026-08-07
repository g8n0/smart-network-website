/**
 * TJKT SMART NETWORK - Interactive SPA Script
 * Vanilla JavaScript ES6+ | No external dependencies
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. HERO TYPING EFFECT
       ========================================================================== */
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const phrases = [
            "Konfigurasi Cisco & MikroTik Router",
            "Topologi LAN / WAN / Fiber Optic",
            "Perlindungan Firewall & VPN Enterprise",
            "Smart Server & Monitoring IoT 24/7"
        ];
        let phraseIndex = 0, charIndex = 0, isDeleting = false;

        function typeLoop() {
            const phrase = phrases[phraseIndex];
            typingElement.textContent = isDeleting
                ? phrase.substring(0, charIndex - 1)
                : phrase.substring(0, charIndex + 1);
            isDeleting ? charIndex-- : charIndex++;

            let delay = isDeleting ? 40 : 70;
            if (!isDeleting && charIndex === phrase.length) { delay = 2000; isDeleting = true; }
            else if (isDeleting && charIndex === 0) { isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; delay = 400; }
            setTimeout(typeLoop, delay);
        }
        typeLoop();
    }

    /* ==========================================================================
       2. GLASSMORPHISM NAVBAR SCROLL
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 40);
        }, { passive: true });
    }

    /* ==========================================================================
       3. MOBILE MENU TOGGLE
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('open');
        });
        navLinks.forEach(link => link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.classList.remove('open');
        }));
    }

    /* ==========================================================================
       4. SCROLLSPY ACTIVE NAV LINK
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.toggle('active',
                        link.getAttribute('href') === `#${id}` ||
                        link.getAttribute('href') === `${window.location.pathname}#${id}`
                    );
                });
            }
        });
    }, { rootMargin: '-20% 0px -60% 0px' });
    sections.forEach(s => sectionObserver.observe(s));

    /* ==========================================================================
       5. BENTO CARD SPOTLIGHT / MOUSE-FOLLOW GLOW
       ========================================================================== */
    document.querySelectorAll('[data-spotlight]').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mouse-x', `${e.clientX - r.left}px`);
            card.style.setProperty('--mouse-y', `${e.clientY - r.top}px`);
        });
    });

    /* ==========================================================================
       6. SCROLL FADE REVEAL ANIMATION (INTERSECTION OBSERVER, BIDIRECTIONAL)
       ========================================================================== */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            entry.target.classList.toggle('active', entry.isIntersecting);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    const fadeSelectors = [
        '.hero-section', '.attacks-hero-section', '.stats-banner',
        'section[id]', 'section.section-padding',
        '.bento-card', '.info-card', '.attack-card', '.topo-card',
        '.counter-card', '.speedtest-card', '.simulator-card',
        '.wa-section-card', '.price-calculator-card', '.threat-map-card',
        '.game-terminal-container', '.main-footer'
    ];
    document.querySelectorAll(fadeSelectors.join(',')).forEach(el => {
        if (!el.classList.contains('reveal')) el.classList.add('reveal');
        revealObserver.observe(el);
    });

    /* ==========================================================================
       7. CONTACT FORM VALIDATION & SUBMIT SIMULATION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const btnSubmit = document.getElementById('btn-submit');
    const formSuccessState = document.getElementById('form-success');
    const btnResetForm = document.getElementById('btn-reset-form');

    function setError(input, msg) {
        input.parentElement.classList.add('has-error');
        const err = input.parentElement.querySelector('.error-msg');
        if (err && msg) err.textContent = msg;
    }
    function removeError(input) { input.parentElement.classList.remove('has-error'); }
    function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

    if (contactForm) {
        const namaInput = document.getElementById('nama');
        const emailInput = document.getElementById('email');
        const serviceSelect = document.getElementById('layanan-select');
        const pesanInput = document.getElementById('pesan');

        [namaInput, emailInput, serviceSelect, pesanInput].forEach(input => {
            if (input) {
                input.addEventListener('input', () => removeError(input));
                input.addEventListener('change', () => removeError(input));
            }
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let valid = true;
            if (!namaInput.value.trim()) { setError(namaInput, 'Nama wajib diisi.'); valid = false; }
            if (!emailInput.value.trim()) { setError(emailInput, 'Email wajib diisi.'); valid = false; }
            else if (!isValidEmail(emailInput.value.trim())) { setError(emailInput, 'Format email tidak valid.'); valid = false; }
            if (!serviceSelect.value) { setError(serviceSelect, 'Silakan pilih layanan.'); valid = false; }
            if (!pesanInput.value.trim()) { setError(pesanInput, 'Detail pesan wajib diisi.'); valid = false; }
            if (!valid) return;

            btnSubmit.classList.add('loading');
            btnSubmit.disabled = true;

            const formData = new FormData();
            formData.append('access_key', '3b490472-bd40-4984-a4c2-f02ed050b4c9');
            formData.append('name', namaInput.value.trim());
            formData.append('email', emailInput.value.trim());
            formData.append('service', serviceSelect.value);
            formData.append('message', pesanInput.value.trim());

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData,
            })
                .then(res => res.json())
                .then(data => {
                    btnSubmit.classList.remove('loading');
                    btnSubmit.disabled = false;
                    if (data.success) {
                        document.getElementById('submitted-name').textContent = namaInput.value.trim();
                        document.getElementById('submitted-service').textContent = serviceSelect.value;
                        document.getElementById('ticket-id').textContent = `#TJKT-${Math.floor(1000 + Math.random() * 9000)}`;
                        contactForm.style.display = 'none';
                        formSuccessState.style.display = 'block';
                    } else {
                        alert('Terjadi kesalahan saat mengirim. Silakan coba lagi.');
                    }
                })
                .catch(() => {
                    btnSubmit.classList.remove('loading');
                    btnSubmit.disabled = false;
                    alert('Terjadi kesalahan saat mengirim. Silakan coba lagi.');
                });
        });
    }

    if (btnResetForm) {
        btnResetForm.addEventListener('click', () => {
            document.getElementById('contact-form')?.reset();
            document.getElementById('contact-form').style.display = 'block';
            formSuccessState.style.display = 'none';
        });
    }

    /* ==========================================================================
       8. EMAIL COPY TO CLIPBOARD
       ========================================================================== */
    const btnCopyEmail = document.getElementById('btn-copy-email');
    const copyTooltip = document.getElementById('copy-tooltip');
    const emailText = document.getElementById('email-text');

    if (btnCopyEmail && emailText) {
        btnCopyEmail.addEventListener('click', () => {
            navigator.clipboard.writeText(emailText.textContent.trim()).then(() => {
                copyTooltip.textContent = 'Tersalin!';
                btnCopyEmail.style.color = 'var(--accent-cyan)';
                setTimeout(() => { copyTooltip.textContent = 'Salin'; btnCopyEmail.style.color = ''; }, 2000);
            });
        });
    }

    /* ==========================================================================
       9. WHATSAPP INSTANT REDIRECT FORM HANDLER
       ========================================================================== */
    const waForm = document.getElementById('wa-form');
    if (waForm) {
        waForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nama = document.getElementById('wa-nama')?.value.trim();
            const nomor = document.getElementById('wa-nomor')?.value.trim();
            const email = document.getElementById('wa-email')?.value.trim();
            const lokasi = document.getElementById('wa-lokasi')?.value.trim();

            if (!nama || !nomor || !email || !lokasi) {
                alert('Mohon lengkapi seluruh kolom formulir WhatsApp.');
                return;
            }

            const msg = `Halo TJKT Smart Network, saya ingin berkonsultasi mengenai layanan jaringan profesional.

Berikut data diri saya:
- Nama: ${nama}
- WhatsApp: ${nomor}
- Gmail: ${email}
- Tempat Tinggal: ${lokasi}

Mohon informasi lebih lanjut. Terima kasih!`;

            window.open(`https://wa.me/628126664755?text=${encodeURIComponent(msg)}`, '_blank');
        });
    }

    /* ==========================================================================
       10. DEVELOPER CLI TERMINAL — FIXED PLAY COMMAND + CUSTOM AUDIO PLAYER
           WITH AUTO-STOP WHEN TERMINAL IS CLOSED
       ========================================================================== */
    const btnOpenCli = document.getElementById('btn-open-cli');
    const cliModal = document.getElementById('cli-modal');
    const cliCloseBtn = document.getElementById('cli-close-btn');
    const cliInput = document.getElementById('cli-input');
    const cliBody = document.getElementById('cli-body');
    const cliPrompt = document.querySelector('.cli-prompt');
    const eggRoomScreen = document.getElementById('egg-room-screen');
    const deltaruneTree = document.getElementById('deltarune-tree');
    const deltaruneDialogBox = document.getElementById('deltarune-dialog-box');
    const eggWifiScreen = document.getElementById('egg-wifi-screen');
    const wifiTree = document.getElementById('wifi-tree');
    const wifiDialogBox = document.getElementById('wifi-dialog-box');
    const wifiChoices = document.getElementById('wifi-choices');
    const wifiChoiceYes = document.getElementById('wifi-choice-yes');
    const wifiChoiceNo = document.getElementById('wifi-choice-no');
    const wifiGoodbyeBox = document.getElementById('wifi-goodbye-box');

    // --- Shared Audio Engine State ---
    let currentYTPlayer = null;       // Retained for backward compat (unused now)
    let cliPlayerInterval = null;     // Progress bar update interval
    let cliPlayerElement = null;      // The custom player DOM node
    let currentAudioEl = null;        // The real HTMLAudioElement driving playback

    /**
     * Stops and destroys the current audio player entirely.
     * Called when the terminal is closed via any mechanism.
     */
    function stopAndDestroyPlayer() {
        if (cliPlayerInterval) { clearInterval(cliPlayerInterval); cliPlayerInterval = null; }
        if (currentAudioEl) {
            currentAudioEl.pause();
            currentAudioEl.removeAttribute('src');
            currentAudioEl.load();
            currentAudioEl = null;
        }
        if (cliPlayerElement) { cliPlayerElement.remove(); cliPlayerElement = null; }
        if (currentYTPlayer) { currentYTPlayer.remove(); currentYTPlayer = null; }
    }

    function toggleCli() {
        if (!cliModal) return;
        const isOpen = cliModal.style.display !== 'none';
        if (isOpen) {
            // CLOSING → stop audio and any running modes immediately
            stopAndDestroyPlayer();
            stopHackMode();
            stopMatrixMode();
            cliModal.style.display = 'none';
            document.body.style.overflow = '';
        } else {
            cliModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            if (cliInput) setTimeout(() => cliInput.focus(), 50);
        }
    }

    if (btnOpenCli) btnOpenCli.addEventListener('click', toggleCli);
    if (cliCloseBtn) cliCloseBtn.addEventListener('click', toggleCli);

    // Ctrl + ~ global shortcut
    window.addEventListener('keydown', (e) => {
        if (e.ctrlKey && (e.key === '`' || e.key === '~')) { e.preventDefault(); toggleCli(); }
    });

    // Egg Room SFX (random pick of the .mp3 files inside images/sfx)
    const EGG_ROOM_SFX = [
        'images/sfx/13am.mp3',
        'images/sfx/22. Glowing Snow DELTARUNE Chapter 3+4 Soundtrack - Toby Fox.mp3',
        'images/sfx/59. 12am DELTARUNE Chapter 3+4 Soundtrack - Toby Fox.mp3',
        'images/sfx/Undertale OST - But nobody came..mp3'
    ];
    function playEggRoomSoundtrack(musicId = 'egg-music', fixedSrc = null) {
        const music = document.getElementById(musicId);
        if (!music) return;
        const pick = fixedSrc || EGG_ROOM_SFX[Math.floor(Math.random() * EGG_ROOM_SFX.length)];
        music.src = pick;
        music.volume = 0.85;
        music.loop = true;
        music.play().catch(() => { });
    }
    function stopEggRoomSoundtrack(musicId = 'egg-music') {
        const music = document.getElementById(musicId);
        if (!music) return;
        music.pause();
        music.currentTime = 0;
    }

    function showEggRoom() {
        if (!eggRoomScreen) return;
        eggRoomScreen.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        if (deltaruneDialogBox) {
            deltaruneDialogBox.style.display = 'block';
            deltaruneDialogBox.textContent = '...';
        }
        playEggRoomSoundtrack();
    }

    let wifiTypingTimer = null;
    let wifiTreeClicked = false;

    /* Deltarune-style typewriter: slow char-by-char with a 0.5s pause after punctuation */
    function typeWifiText(el, text, onDone) {
        stopWifiTyping();
        el.textContent = '';
        el.classList.add('deltarune-typing');
        let i = 0;
        const step = () => {
            i++;
            el.textContent = text.slice(0, i);
            if (i >= text.length) {
                stopWifiTyping();
                el.classList.remove('deltarune-typing');
                if (onDone) onDone();
                return;
            }
            const ch = text[i - 1];
            let delay = 85;
            if (ch === ',' || ch === '.' || ch === ';' || ch === '?' || ch === '!' || ch === ':') {
                delay = 500;
            } else if (ch === ' ') {
                delay = 65;
            }
            wifiTypingTimer = setTimeout(step, delay);
        };
        wifiTypingTimer = setTimeout(step, 85);
    }

    function stopWifiTyping() {
        if (wifiTypingTimer) { clearTimeout(wifiTypingTimer); wifiTypingTimer = null; }
        const el = document.querySelector('.deltarune-typing');
        if (el) el.classList.remove('deltarune-typing');
    }

    function fadeUpWifi(el) {
        if (!el) return;
        el.classList.remove('wifi-fade-up');
        void el.offsetWidth; // restart animation
        el.classList.add('wifi-fade-up');
    }

    function showEggWifiRoom() {
        if (!eggWifiScreen) return;
        stopWifiTyping();
        wifiTreeClicked = false;
        eggWifiScreen.classList.remove('wifi-blackout');
        eggWifiScreen.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        if (wifiTree) wifiTree.style.display = 'block';
        if (wifiDialogBox) {
            wifiDialogBox.style.display = 'none';
            wifiDialogBox.textContent = '';
            wifiDialogBox.classList.remove('wifi-fade-up');
        }
        if (wifiChoices) {
            wifiChoices.style.display = 'none';
            wifiChoices.classList.remove('wifi-fade-up');
        }
        if (wifiGoodbyeBox) wifiGoodbyeBox.style.display = 'none';
        playEggRoomSoundtrack('egg-wifi-music', 'images/Man_music.ogg');
    }

    function closeEggWifiRoom() {
        if (!eggWifiScreen) return;
        stopWifiTyping();
        eggWifiScreen.style.display = 'none';
        document.body.style.overflow = '';
        stopEggRoomSoundtrack('egg-wifi-music');
    }

    function startWifiDialogue() {
        if (wifiTreeClicked || !wifiDialogBox) return;
        wifiTreeClicked = true;
        wifiDialogBox.style.display = 'block';
        fadeUpWifi(wifiDialogBox);
        typeWifiText(wifiDialogBox, "Well there's a man here, he offers you free WiFi, would you take it?", () => {
            if (wifiChoices) {
                wifiChoices.style.display = 'flex';
                fadeUpWifi(wifiChoices);
            }
        });
    }

    function eggWifiChooseYes() {
        if (!wifiDialogBox) return;
        if (wifiChoices) {
            wifiChoices.style.display = 'none';
            wifiChoices.classList.remove('wifi-fade-up');
        }
        wifiDialogBox.style.display = 'block';
        fadeUpWifi(wifiDialogBox);
        typeWifiText(wifiDialogBox, 'He gave you a Free WiFi coupon pass, please contact the man to claim it.');
    }

    function eggWifiChooseNo() {
        if (!eggWifiScreen) return;
        stopWifiTyping();
        if (wifiChoices) {
            wifiChoices.style.display = 'none';
            wifiChoices.classList.remove('wifi-fade-up');
        }
        const tvWrap = eggWifiScreen.querySelector('.crt-tv');
        if (tvWrap) tvWrap.style.display = 'none';
        eggWifiScreen.classList.add('wifi-blackout');
        if (wifiGoodbyeBox) {
            wifiGoodbyeBox.style.display = 'block';
            fadeUpWifi(wifiGoodbyeBox);
        }
        setTimeout(() => { location.reload(); }, 2200);
    }

    /* ----------------------------------------------------------------
       CLI Input / Command Processor
    ---------------------------------------------------------------- */
    if (cliInput) {
        cliInput.addEventListener('keydown', (e) => {
            if (e.ctrlKey && (e.key === 'c' || e.key === 'C')) {
                e.preventDefault();
                if (stopHackMode()) return;
                if (stopMatrixMode()) return;
                appendCliLine('^C');
                return;
            }
            // while matrix is running, block everything except Ctrl+C
            if (matrixState) {
                e.preventDefault();
                return;
            }
            if (e.key !== 'Enter') return;
            const cmd = cliInput.value.trim();
            cliInput.value = '';
            if (!cmd) return;
            appendCliLine(`<span style="color:var(--accent-cyan)">tjkt-user@core:~$</span> ${escapeHtml(cmd)}`, true);
            processCliCommand(cmd);
        });
    }

    function escapeHtml(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function appendCliLine(text, isHtml = false) {
        if (!cliBody) return;
        const line = document.createElement('div');
        line.className = 'cli-output';
        if (isHtml) line.innerHTML = text;
        else line.textContent = text;
        const inputLine = cliBody.querySelector('.cli-input-line');
        cliBody.insertBefore(line, inputLine);
        cliBody.scrollTop = cliBody.scrollHeight;
    }

    function processCliCommand(rawCmd) {
        const parts = rawCmd.trim().split(/\s+/);
        const mainCmd = parts[0].toLowerCase();

        switch (mainCmd) {
            case 'help':
                appendCliLine(`<span style="color:#27c93f">Daftar Perintah Sistem TJKT Shell:</span>
  <span style="color:var(--accent-cyan)">help</span>                          - Tampilkan panduan perintah
  <span style="color:var(--accent-cyan)">services</span>                      - Ringkasan 4 layanan infrastruktur
  <span style="color:var(--accent-cyan)">ping tjkt</span>                     - Simulasi ping ke server TJKT
  <span style="color:var(--accent-cyan)">echo [teks]</span>                  - Cetak ulang teks yang Anda masukkan
  <span style="color:var(--accent-cyan)">coffee</span>                       - Seduh secangkir kopi hangat (ASCII art)
  <span style="color:var(--accent-cyan)">hack</span>                         - Mode hacker (Ctrl + C untuk berhenti)
  <span style="color:var(--accent-cyan)">matrix</span>                       - Hujan kode hijau seperti The Matrix (Ctrl + C untuk berhenti)
  <span style="color:var(--accent-cyan)">contact</span>                       - Buka formulir konsultasi WA
  <span style="color:var(--accent-cyan)">play [judul] by [artis]</span>       - Putar lagu langsung di terminal
  <span style="color:var(--accent-cyan)">clear</span>                         - Bersihkan layar terminal`, true);
                break;

            case 'echo':
                {
                    const msg = parts.slice(1).join(' ').trim();
                    appendCliLine(msg ? msg : '');
                    break;
                }

            case 'coffee':
                appendCliLine(`<span style="color:#b5651d">    (  )   (   )  )
     ) (   )  (  (
     ( )  (    ) )
     _____________
    <_____________> ___
    |             |/ _ \\
    |               | | |
    |               |_| |
 ___|             |\\___/
/    \\___________/    \\
\\_____________________/</span>`, true);
                break;

            case 'hack':
                startHackMode(rawCmd);
                break;

            case 'matrix':
                startMatrixMode();
                break;

            case 'services':
                appendCliLine(`<span style="color:#27c93f">Layanan Utama TJKT Smart Network:</span>
  1. Perancangan &amp; Topologi Jaringan (LAN/WAN/FO)
  2. Konfigurasi Router &amp; Switch L2/L3 (Cisco/MikroTik)
  3. Keamanan &amp; Firewall Jaringan Enterprise
  4. Smart IoT Network &amp; Server Setup`, true);
                break;

            case 'ping':
                if (parts[1] === 'tjkt') {
                    appendCliLine('PING 103.14.22.1 (TJKT-Core-Router): 56 data bytes');
                    setTimeout(() => appendCliLine('64 bytes from 103.14.22.1: icmp_seq=1 ttl=64 time=0.82 ms'), 400);
                    setTimeout(() => appendCliLine('64 bytes from 103.14.22.1: icmp_seq=2 ttl=64 time=0.79 ms'), 800);
                    setTimeout(() => appendCliLine('64 bytes from 103.14.22.1: icmp_seq=3 ttl=64 time=0.81 ms\n--- PING Statistics: 3/3 received, 0% packet loss, avg: 0.81ms'), 1200);
                } else {
                    appendCliLine("Penggunaan: ping tjkt");
                }
                break;

            case 'contact':
                toggleCli();
                document.getElementById('wa-form')?.closest('section, .glass-card')?.scrollIntoView({ behavior: 'smooth' });
                break;

            case 'play':
                handlePlayCommand(rawCmd);
                break;

            case 'clear':
                cliBody.querySelectorAll('.cli-output').forEach(l => l.remove());
                break;

            case 'egg':
                // SECRET — NOT shown in help (Free WiFi Deltarune egg)
                cliBody.querySelectorAll('.cli-output').forEach(l => l.remove());
                toggleCli();
                showEggWifiRoom();
                break;

            case 'root':
                // SECRET — original Deltarune prophecy egg, NOT shown in help
                cliBody.querySelectorAll('.cli-output').forEach(l => l.remove());
                toggleCli();
                showEggRoom();
                break;

            default:
                appendCliLine(`<span style="color:#ff4d4d">Perintah '${escapeHtml(rawCmd)}' tidak dikenal.</span> Ketik <span style="color:var(--accent-cyan)">help</span> untuk panduan.`, true);
        }
    }

    /* ----------------------------------------------------------------
       HACK MODE — random fake hacker output, green terminal,
       runs nonstop until Ctrl + C
    ---------------------------------------------------------------- */
    let hackInterval = null;
    let matrixState = null;

    const HACK_WORDS = [
        'INJECTING_PAYLOAD', '0x4d5a', 'root@tjakra:~#', 'SSH_HANDSHAKE_OK',
        'BYTE_OVERFLOW', '0xffa1b2c3', 'SEGMENT_FAULT', 'BYPASSING_FIREWALL',
        'sniffing_packet', 'DECRYPT_AES-256', '0xdeadbeef', 'PIVOT::10.0.0.5',
        'KEYLOG_BUFFER', 'UPLOADING_EGGSHELL', '0xc0ffee', 'TOR_NODE_CONNECT',
        'bruteforce[00:23:41]', 'AUTH_TOKEN_LEAKED', 'WIRESHARK_CAPTURE',
        '0x7c00_boot', 'IP::103.14.22.1:443', 'EXFIL::/etc/shadow',
        'spoofing_mac_addr', 'RCE_ATTEMPT::denied', '0x1f3d2a'
    ];

    function startHackMode(rawCmd) {
        if (hackInterval) return;
        cliBody.querySelectorAll('.cli-output').forEach(l => l.remove());
        cliModal.classList.add('cli-green-mode');
        cliBody.classList.add('cli-green-mode');
        appendCliLine('<span style="color:#00ff00">[INIT] mengakses kerangka inti TJKT...</span>', true);
        appendCliLine('<span style="color:#00ff00">[INIT] koneksi aman via relay node 0x7f000001</span>', true);

        let idx = 0;
        hackInterval = setInterval(() => {
            const word = HACK_WORDS[idx % HACK_WORDS.length];
            idx++;
            const noise = Math.random() > 0.4 ? `0x${Math.floor(Math.random() * 0xffff).toString(16).padStart(4, '0')}` : '';
            const suffix = Math.random() > 0.3 ? ' :: OK' : (Math.random() > 0.5 ? ' :: FAIL' : ' :: RETRY');
            appendCliLine(`<span style="color:#00ff00">${word} ${noise}${suffix}</span>`, true);

            // keep the terminal from growing forever
            while (cliBody.querySelectorAll('.cli-output').length > 120) {
                cliBody.querySelector('.cli-output').remove();
            }
            if (cliBody) cliBody.scrollTop = cliBody.scrollHeight;
        }, 60);
    }

    function stopHackMode() {
        if (!hackInterval) return false;
        clearInterval(hackInterval);
        hackInterval = null;
        if (cliModal) cliModal.classList.remove('cli-green-mode');
        if (cliBody) cliBody.classList.remove('cli-green-mode');
        if (cliBody) cliBody.scrollTop = cliBody.scrollHeight;
        return true;
    }

    /* ----------------------------------------------------------------
       MATRIX MODE — falling green code rain inside the terminal body
       (below the header), stops on Ctrl + C
    ---------------------------------------------------------------- */
    function startMatrixMode() {
        if (matrixState) return;
        const cliBody = document.querySelector('.cli-body');
        if (!cliBody) return;
        const canvas = document.createElement('canvas');
        canvas.id = 'matrix-canvas';
        cliBody.insertBefore(canvas, cliBody.firstChild);

        const ctx = canvas.getContext('2d');
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>/?'.split('');
        const fontSize = 16;
        let cols = 0;
        let drops = [];
        let trail = [];

        const measure = () => {
            const r = cliBody.getBoundingClientRect();
            return { w: Math.max(r.width, 0), h: Math.max(r.height, 0) };
        };
        const applySize = () => {
            const { w, h } = measure();
            canvas.width = w;
            canvas.height = h;
            return { w, h };
        };
        const resize = () => {
            const { w, h } = applySize();
            cols = Math.floor(w / fontSize);
            drops = Array.from({ length: cols }, () => Math.floor(Math.random() * (h / fontSize)));
            trail = Array.from({ length: cols }, () => Math.floor(Math.random() * (h / fontSize)));
        };
        resize();
        window.addEventListener('resize', resize);

        // "revoke" typing: clear input + prompt, keep it focused so Ctrl+C is caught
        if (cliInput) {
            cliInput.value = '';
            if (cliPrompt) {
                cliPrompt.dataset.orig = cliPrompt.textContent;
                cliPrompt.textContent = '(Ctrl + C untuk keluar)';
                cliPrompt.classList.add('matrix-prompt-dim');
            }
            if (cliBody.querySelector('.cli-input-line')) {
                cliBody.querySelector('.cli-input-line').classList.add('matrix-locked');
            }
        }

        const draw = () => {
            const { w, h } = measure();
            // semi-transparent overlay = each column leaves a fading trail
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, w, h);
            ctx.font = `${fontSize}px monospace`;
            for (let i = 0; i < cols; i++) {
                const head = drops[i];
                const tail = trail[i];
                // bright head character
                const headCh = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillStyle = '#d4ffe0';
                ctx.fillText(headCh, i * fontSize, head * fontSize);
                // faded trail characters just behind the head
                for (let t = 1; t <= 4; t++) {
                    const idx = head - t;
                    if (idx < 0) break;
                    const ch = chars[Math.floor(Math.random() * chars.length)];
                    ctx.fillStyle = 'rgba(0, 255, 65, ' + (0.65 - t * 0.12) + ')';
                    ctx.fillText(ch, i * fontSize, idx * fontSize);
                }
                // wipe stale tail char
                if (tail >= 0) {
                    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
                    ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fontSize, tail * fontSize);
                }
                if (head * fontSize > h && Math.random() > 0.975) {
                    drops[i] = 0;
                    trail[i] = -4;
                }
                drops[i]++;
                if (trail[i] >= 0) trail[i]++;
            }
        };

        let rafId = null;
        const loop = () => {
            draw();
            rafId = requestAnimationFrame(loop);
        };
        loop();

        matrixState = { canvas, cliBody, rafId, resize, loop };
    }

    function stopMatrixMode() {
        if (!matrixState) return false;
        const { canvas, rafId, resize } = matrixState;
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
        canvas.remove();
        matrixState = null;
        // restore typing state
        if (cliPrompt) {
            cliPrompt.textContent = cliPrompt.dataset.orig || 'tjkt-user@core:~$';
            cliPrompt.classList.remove('matrix-prompt-dim');
        }
        if (cliBody && cliBody.querySelector('.cli-input-line')) {
            cliBody.querySelector('.cli-input-line').classList.remove('matrix-locked');
        }
        if (cliInput) setTimeout(() => cliInput.focus(), 0);
        return true;
    }

    /* ----------------------------------------------------------------
       PLAY COMMAND: "play [song title] [by artist name]"
       Pulls music via iTunes free Search API (fallback: Deezer API)
       and plays it through a real <audio> element so audio actually
       plays and shows the browser's audio indicator.
    ---------------------------------------------------------------- */
    function formatTime(sec) {
        sec = Math.floor(sec || 0);
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${m}:${String(s).padStart(2, '0')}`;
    }

    // 30s previews (iTunes, then Deezer fallback)
    async function searchTrackPreview(query) {
        try {
            const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=5`);
            if (!res.ok) throw new Error('itunes');
            const data = await res.json();
            const track = (data.results || []).find(r => r.previewUrl);
            if (track) {
                return { url: track.previewUrl, title: track.trackName, artist: track.artistName, artwork: track.artworkUrl100, preview: true };
            }
        } catch (_) { }

        try {
            const res = await fetch(`https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=5`);
            if (!res.ok) throw new Error('deezer');
            const data = await res.json();
            const track = (data.data || []).find(r => r.preview);
            if (track) {
                return { url: track.preview, title: track.title, artist: track.artist.name, artwork: track.album.cover_medium, preview: true };
            }
        } catch (_) { }

        return null;
    }

    async function searchTrack(query) {
        return searchTrackPreview(query);
    }

    function buildPlayer(track) {
        const player = document.createElement('div');
        player.className = 'cli-audio-player';
        player.id = 'cli-custom-player';
        player.innerHTML = `
            <div class="cli-player-top">
                <div class="cli-player-visualizer" id="cli-visualizer">
                    <div class="bar"></div>
                    <div class="bar"></div>
                    <div class="bar"></div>
                    <div class="bar"></div>
                    <div class="bar"></div>
                </div>
                <div class="cli-player-info">
                    <div class="cli-player-title">${escapeHtml(track.title)}</div>
                    <div class="cli-player-artist">${escapeHtml(track.artist)}</div>
                </div>
                <button class="cli-player-close-btn" id="cli-player-stop" title="Stop & Close">&times;</button>
            </div>
            <div class="cli-player-controls">
                <button class="cli-player-btn" id="cli-player-playpause" title="Play / Pause">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                </button>
                <div class="cli-player-seekbar-wrap">
                    <input type="range" class="cli-player-seekbar" id="cli-player-seek" min="0" max="100" value="0">
                    <div class="cli-player-time"><span id="cli-time-cur">0:00</span><span id="cli-time-dur">0:00</span></div>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--text-subtle)"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
                <input type="range" class="cli-player-volume" id="cli-player-vol" min="0" max="100" value="80">
            </div>
        `;

        const inputLine = cliBody.querySelector('.cli-input-line');
        cliBody.insertBefore(player, inputLine);
        cliPlayerElement = player;
        cliBody.scrollTop = cliBody.scrollHeight;

        const audio = new Audio(track.url);
        currentAudioEl = audio;
        audio.preload = 'auto';
        audio.volume = 0.8;
        audio.loop = false;

        const visualizer = document.getElementById('cli-visualizer');
        const seekBar = document.getElementById('cli-player-seek');
        const timeCur = document.getElementById('cli-time-cur');
        const timeDur = document.getElementById('cli-time-dur');
        const btnPlayPause = document.getElementById('cli-player-playpause');
        const btnStop = document.getElementById('cli-player-stop');
        const volSlider = document.getElementById('cli-player-vol');
        const pauseIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';
        const playIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>';

        function syncUI(playing) {
            if (btnPlayPause) btnPlayPause.innerHTML = playing ? pauseIcon : playIcon;
            if (visualizer) visualizer.classList.toggle('paused', !playing);
        }

        audio.addEventListener('loadedmetadata', () => {
            if (isFinite(audio.duration) && audio.duration > 1) {
                if (timeDur) timeDur.textContent = formatTime(audio.duration);
                if (seekBar) seekBar.max = Math.floor(audio.duration);
            }
        });
        audio.addEventListener('timeupdate', () => {
            if (timeCur) timeCur.textContent = formatTime(audio.currentTime);
            if (seekBar && audio.duration) seekBar.value = audio.currentTime;
        });
        audio.addEventListener('play', () => syncUI(true));
        audio.addEventListener('pause', () => syncUI(false));
        audio.addEventListener('ended', () => {
            syncUI(false);
            if (timeCur) timeCur.textContent = formatTime(audio.duration || audio.currentTime || 0);
            if (seekBar) seekBar.value = seekBar.max || 0;
        });
        audio.addEventListener('error', () => {
            appendCliLine('<span style="color:#ff4d4d">✗ Gagal memuat audio dari sumber. Coba lagu lain.</span>', true);
        });

        if (btnPlayPause) {
            btnPlayPause.addEventListener('click', () => {
                if (audio.paused) audio.play().catch(() => { });
                else audio.pause();
            });
        }
        if (btnStop) btnStop.addEventListener('click', stopAndDestroyPlayer);
        if (volSlider) {
            volSlider.addEventListener('input', () => { audio.volume = parseInt(volSlider.value) / 100; });
        }
        if (seekBar) {
            seekBar.addEventListener('input', () => {
                if (audio.duration) {
                    audio.currentTime = parseFloat(seekBar.value);
                    if (timeCur) timeCur.textContent = formatTime(audio.currentTime);
                }
            });
        }

        audio.play()
            .then(() => {
                const mode = ' (30s Preview)';
                appendCliLine(`<span style="color:#27c93f">♪ Now Playing: <strong>${escapeHtml(track.title)}</strong> — ${escapeHtml(track.artist)}<span style="color:var(--text-subtle)">${mode}</span></span>`, true);
            })
            .catch(() => {
                syncUI(false);
                appendCliLine('<span style="color:#ff8c00">⚠ Autoplay diblokir browser. Klik tombol ▶ untuk memutar.</span>', true);
            });
    }

    function handlePlayCommand(rawCmd) {
        const remainder = rawCmd.replace(/^play\s+/i, '').trim();
        const byIndex = remainder.toLowerCase().lastIndexOf(' by ');

        let songTitle, artistName;
        if (byIndex !== -1) {
            songTitle = remainder.substring(0, byIndex).trim();
            artistName = remainder.substring(byIndex + 4).trim();
        } else {
            songTitle = remainder;
            artistName = '';
        }

        if (!songTitle) {
            appendCliLine('Penggunaan: play [nama lagu] by [nama artis]');
            return;
        }

        stopAndDestroyPlayer();

        appendCliLine(
            `<span style="color:#27c93f">♪ Mencari: <strong>${escapeHtml(songTitle)}</strong>${artistName ? ' by ' + escapeHtml(artistName) : ''}...</span>`,
            true
        );

        const query = artistName ? `${songTitle} ${artistName}` : songTitle;

        searchTrack(query).then(track => {
            if (!track) {
                appendCliLine('<span style="color:#ff4d4d">✗ Lagu tidak ditemukan di perpustakaan. Coba judul yang lebih spesifik.</span>', true);
                return;
            }
            buildPlayer(track);
        });
    }

    /* ----------------------------------------------------------------
       Deltarune Easter Egg Prophecy Dialog
    ---------------------------------------------------------------- */
    if (eggRoomScreen) {
        eggRoomScreen.addEventListener('click', (e) => {
            eggRoomScreen.style.display = 'none';
            document.body.style.overflow = '';
            stopEggRoomSoundtrack();
        });
    }

    /* Free WiFi egg: clicking the tree starts the dialogue, clicking empty area closes */
    if (eggWifiScreen) {
        eggWifiScreen.addEventListener('click', (e) => {
            if (e.target.closest('#wifi-tree')) {
                startWifiDialogue();
                return;
            }
            if (e.target.closest('#wifi-choices')) return;
            closeEggWifiRoom();
        });
    }
    if (wifiChoiceYes) {
        wifiChoiceYes.addEventListener('click', (e) => {
            e.stopPropagation();
            eggWifiChooseYes();
        });
    }
    if (wifiChoiceNo) {
        wifiChoiceNo.addEventListener('click', (e) => {
            e.stopPropagation();
            eggWifiChooseNo();
        });
    }

    /* ==========================================================================
       11. SERVICE DETAIL & PRICE ESTIMATOR MODAL
       ========================================================================== */
    const serviceModal = document.getElementById('service-modal');
    const serviceModalClose = document.getElementById('service-modal-close');
    const serviceModalBody = document.getElementById('service-modal-body');
    const btnServiceDetails = document.querySelectorAll('.btn-service-detail');

    const serviceDetailsData = {
        topologi: { title: 'Perancangan & Topologi Jaringan (LAN/WAN/FO)', desc: 'Desain arsitektur jaringan terstruktur dengan skema redundancy tinggi, pemetaan Core/Distribution layer, dan sertifikasi instalasi Fiber Optic.', hardware: ['Core Switch Cisco Catalyst', 'Fiber Optic Patch Panel 24-Port', 'OTDR Fiber Tester'], basePrice: 2500000 },
        router: { title: 'Konfigurasi Router & Switch L2/L3', desc: 'Pengaturan mendalam VLAN Trunking, OSPF/BGP Dynamic Routing, QoS Traffic Shaping, dan load balancing multi-WAN.', hardware: ['MikroTik CCR2004 10G', 'Cisco L3 Managed Switch', 'Ubiquiti UniFi Gateway'], basePrice: 1800000 },
        firewall: { title: 'Keamanan & Firewall Jaringan Enterprise', desc: 'Proteksi perimeter jaringan dengan Next-Gen Firewall (NGFW), IPS, dan WireGuard Encrypted VPN.', hardware: ['Fortinet FortiGate NGFW', 'WireGuard Appliance Server', 'IDS/IPS Sensor'], basePrice: 3200000 },
        iot: { title: 'Smart IoT Network & Server Setup', desc: 'Integrasi rack server lokal, NAS storage terisolasi, gateway sensor IoT otomatis, dan monitoring alerting 24/7.', hardware: ['Enterprise Rack Cabinet 42U', 'Synology NAS Storage Vault', 'IoT Gateway Sensor'], basePrice: 4500000 }
    };

    if (btnServiceDetails.length > 0 && serviceModal) {
        btnServiceDetails.forEach(btn => {
            btn.addEventListener('click', () => {
                const key = btn.dataset.service || 'topologi';
                const s = serviceDetailsData[key] || serviceDetailsData.topologi;

                serviceModalBody.innerHTML = `
                    <span class="section-tag">SPESIFIKASI TEKNIS & ESTIMATOR</span>
                    <h2 style="font-size:1.6rem;font-weight:800;margin:8px 0 12px">${s.title}</h2>
                    <p style="color:var(--text-muted);font-size:0.95rem;line-height:1.6;margin-bottom:24px">${s.desc}</p>
                    <div class="price-estimator-box">
                        <h4 style="font-size:0.9rem;font-weight:700;margin-bottom:16px">Kalkulator Estimasi Biaya:</h4>
                        <div class="estimator-slider-group">
                            <div class="slider-header">
                                <span>Jumlah Perangkat / Node:</span>
                                <strong id="node-count-label" class="accent-text">50 Node</strong>
                            </div>
                            <input type="range" id="estimator-node-slider" class="price-range-slider" min="10" max="500" value="50" step="10">
                        </div>
                        <div class="checkbox-grid">
                            ${s.hardware.map((hw, i) => `
                                <label class="check-item">
                                    <input type="checkbox" class="hw-check" data-price="${(i + 1) * 750000}" checked>
                                    <span>${hw}</span>
                                </label>
                            `).join('')}
                        </div>
                        <div class="price-total-display">
                            <div>
                                <span style="font-size:0.8rem;color:var(--text-subtle)">Estimasi Total:</span><br>
                                <span class="price-val" id="total-price-val">Rp 0</span>
                            </div>
                            <button class="btn btn-primary btn-sm" id="btn-claim-quote"><span>Klaim Penawaran WA</span></button>
                        </div>
                    </div>`;

                serviceModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';

                const slider = document.getElementById('estimator-node-slider');
                const nodeLabel = document.getElementById('node-count-label');
                const priceVal = document.getElementById('total-price-val');
                const hwChecks = document.querySelectorAll('.hw-check');

                function calcPrice() {
                    const nodes = parseInt(slider.value);
                    nodeLabel.textContent = `${nodes} Node`;
                    let hw = 0;
                    hwChecks.forEach(c => { if (c.checked) hw += parseInt(c.dataset.price); });
                    const total = s.basePrice + nodes * 35000 + hw;
                    priceVal.textContent = `Rp ${total.toLocaleString('id-ID')}`;
                    return { total, nodes };
                }

                slider?.addEventListener('input', calcPrice);
                hwChecks.forEach(c => c.addEventListener('change', calcPrice));
                calcPrice();

                document.getElementById('btn-claim-quote')?.addEventListener('click', () => {
                    const { total, nodes } = calcPrice();
                    const msg = `Halo TJKT Smart Network, saya tertarik dengan layanan ${s.title}.\n\nEstimasi Proyek:\n- Jumlah Node: ${nodes}\n- Total Anggaran: Rp ${total.toLocaleString('id-ID')}\n\nMohon jadwalkan survei. Terima kasih!`;
                    window.open(`https://wa.me/628126664755?text=${encodeURIComponent(msg)}`, '_blank');
                });
            });
        });

        serviceModalClose?.addEventListener('click', () => {
            serviceModal.style.display = 'none';
            document.body.style.overflow = '';
        });

        window.addEventListener('click', (e) => {
            if (e.target === serviceModal) { serviceModal.style.display = 'none'; document.body.style.overflow = ''; }
        });
    }

    /* ==========================================================================
       12. ATTACK CARDS DETAIL MODAL (`attacks.html`)
       ========================================================================== */
    const attackModal = document.getElementById('attack-modal');
    const modalBody = document.getElementById('modal-body-content');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    const attackData = {
        ddos: { title: 'DDoS Attack', severity: 'CRITICAL (9.8/10)', vectors: ['SYN & UDP Flood', 'HTTP L7 Flood', 'NTP Amplification'], description: 'Penyerang memobilisasi ribuan botnet untuk membanjiri router target hingga down total.', steps: ['Anycast Scrubbing Center', 'SYN Cookie Rate Limiting', 'BGP Flowspec Blackholing'] },
        phishing: { title: 'Phishing & Social Engineering', severity: 'HIGH (8.5/10)', vectors: ['Spear Phishing Email', 'Credential Portal Clone', 'BEC Fraud'], description: 'Domain tiruan untuk memancing kredensial admin melalui rekayasa sosial.', steps: ['SPF/DKIM/DMARC Reject Policy', 'AI Email Gateway Scan', 'FIDO2 Hardware Token MFA'] },
        mitm: { title: 'Man-in-the-Middle (MitM)', severity: 'HIGH (8.8/10)', vectors: ['ARP Spoofing', 'Rogue Wi-Fi AP', 'SSL Stripping'], description: 'Penyusupan Layer 2/3 untuk mencegat lalu lintas data sensitif.', steps: ['Dynamic ARP Inspection (DAI)', 'Port Security L2 Switch', 'WireGuard VPN Encryption'] },
        ransomware: { title: 'Ransomware & Malware Injection', severity: 'CRITICAL (9.9/10)', vectors: ['Zero-Day Exploit', 'RDP Brute Force', 'Drive-by Download'], description: 'Malware mengunci seluruh berkas server dengan enkripsi asimetris.', steps: ['NGFW IPS Signature Block', 'VLAN Mikro-segmentasi', 'Air-Gapped Immutable Backup'] },
        sqli: { title: 'SQL Injection & XSS', severity: 'MEDIUM (8.2/10)', vectors: ['Unsanitized Input', 'Stored XSS Payload', 'Blind SQLi'], description: 'Eksploitasi celah sanitasi input web membocorkan basis data.', steps: ['WAF Layer 7', 'Prepared Statements', 'Content Security Policy (CSP)'] },
        'dns-spoofing': { title: 'IP & DNS Spoofing / Cache Poisoning', severity: 'HIGH (8.6/10)', vectors: ['DNS Cache Poisoning', 'IP Header Forgery', 'Rogue DNS Server'], description: 'Pemalsuan IP atau manipulasi cache DNS mengarahkan pengguna ke situs palsu.', steps: ['Implementasi DNSSEC', 'Reverse Path Forwarding (uRPF)', 'BCP 38 Anti-Spoofing'] },
        zeroday: { title: 'Zero-Day Exploits', severity: 'CRITICAL (9.9/10)', vectors: ['Unpatched Firmware Flaw', 'Memory Buffer Overflow', 'Privilege Escalation'], description: 'Celah kerentanan dimanfaatkan sebelum vendor merilis patch resmi.', steps: ['Virtual Patching WAF', 'AI Behavior Anomaly Sandbox', 'Isolasi Mikrosegmentasi'] },
        bruteforce: { title: 'Brute Force & Credential Stuffing', severity: 'HIGH (8.7/10)', vectors: ['Dictionary Attack', 'Credential List Stuffing', 'SSH Password Spraying'], description: 'Mencoba jutaan kombinasi password dari database kebocoran kredensial.', steps: ['Fail2ban IP Rate Limiting', 'CAPTCHA Tantangan Dinamis', 'Otentikasi Dua Faktor (2FA)'] },
        eviltwin: { title: 'ARP Poisoning & Evil Twin Wi-Fi', severity: 'HIGH (8.4/10)', vectors: ['Rogue Access Point', 'SSID Spoofing', 'EAP-Hammer Attack'], description: 'Peretas mendirikan hotspot palsu identik nama jaringan resmi kantor.', steps: ['WIPS Rogue AP Detection', '802.1X Enterprise EAP-TLS', 'DAI Table Binding'] },
        bgphijack: { title: 'BGP Hijacking & Session Hijacking', severity: 'CRITICAL (9.5/10)', vectors: ['BGP Route Leak', 'IP Prefix Hijack', 'TCP Session Intercept'], description: 'Membajak awalan IP di tabel BGP internet global untuk membelokkan trafik.', steps: ['RPKI Route Origin Validation', 'BGP Peer Filtering', 'IPsec Router Link Encryption'] }
    };

    if (attackModal) {
        document.querySelectorAll('.btn-detail').forEach(btn => {
            btn.addEventListener('click', () => {
                const key = btn.dataset.attack || 'ddos';
                const data = attackData[key] || attackData.ddos;
                const isCrit = data.severity.includes('CRITICAL');

                modalBody.innerHTML = `
                    <div class="badge-pill ${isCrit ? 'badge-red' : ''}" style="margin-bottom:12px">
                        <span class="badge-dot ${isCrit ? 'pulse-red' : ''}"></span>
                        <span class="badge-text">${data.severity}</span>
                    </div>
                    <h2 style="font-size:1.6rem;margin-bottom:16px;font-weight:800">${data.title}</h2>
                    <p style="color:var(--text-muted);font-size:0.95rem;line-height:1.6;margin-bottom:24px">${data.description}</p>
                    <div style="background:rgba(0,0,0,0.4);border:1px solid var(--glass-border);padding:18px;border-radius:var(--radius-md);margin-bottom:24px">
                        <h4 style="font-size:0.85rem;color:var(--accent-cyan);margin-bottom:10px">VEKTOR SERANGAN UTAMA</h4>
                        <div style="display:flex;flex-wrap:wrap;gap:8px">
                            ${data.vectors.map(v => `<span class="tech-tag">${v}</span>`).join('')}
                        </div>
                    </div>
                    <h4 style="font-size:0.9rem;margin-bottom:12px;font-weight:700">PROSEDUR MITIGASI TJKT:</h4>
                    <ul class="feature-checklist">
                        ${data.steps.map(step => `<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00f2fe" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>${step}</li>`).join('')}
                    </ul>`;

                attackModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            });
        });

        modalCloseBtn?.addEventListener('click', () => { attackModal.style.display = 'none'; document.body.style.overflow = ''; });
        window.addEventListener('click', (e) => { if (e.target === attackModal) { attackModal.style.display = 'none'; document.body.style.overflow = ''; } });
    }

    /* ==========================================================================
       13. ATTACK SEVERITY FILTER — `attacks.html`
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const attackCards = document.querySelectorAll('#attack-grid .attack-card');

    if (filterButtons.length > 0 && attackCards.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.dataset.filter;

                attackCards.forEach(card => {
                    const severity = card.dataset.severity || 'high';
                    if (filter === 'all' || severity === filter) {
                        card.classList.remove('hidden-card');
                    } else {
                        card.classList.add('hidden-card');
                    }
                });
            });
        });
    }

    /* ==========================================================================
       14. DYNAMIC RANDOMIZED QUIZ ENGINE (attacks.html)
       ========================================================================== */
    const gameContainer = document.getElementById('game-container');
    const healthFill = document.getElementById('game-health-fill');
    const healthText = document.getElementById('game-health-text');
    const gameScore = document.getElementById('game-score');
    const waveBadge = document.getElementById('game-wave-badge');
    const scenarioType = document.getElementById('scenario-type');
    const scenarioDesc = document.getElementById('scenario-desc');
    const optionsContainer = document.getElementById('game-options-container');
    const gameFeedback = document.getElementById('game-feedback');

    if (gameContainer && optionsContainer) {
        let health = 100, score = 0, waveIndex = 0;
        let activeQ = [];

        const questionPool = [
            { type: '⚠️ WAVE: SYN-FLOOD DDOS', desc: 'Core L3 Router diserang 450.000 paket/detik SYN-Flood. CPU melonjak 98%. Tindakan mitigasi yang tepat?', options: [{ label: 'Aktifkan Anycast DDoS Scrubbing & BGP Flowspec Rate Limiting', correct: true, text: '✓ Tepat! Scrubbing Center menyaring paket SYN palsu tanpa down time.' }, { label: 'Matikan daya router utama', correct: false, text: '✗ Salah! Pemadaman paksa merusak ketersediaan SLA 99.99%.' }, { label: 'Cabut kabel LAN lokal', correct: false, text: '✗ Salah! Tidak berdampak pada serangan dari internet.' }, { label: 'Ubah IP internal server', correct: false, text: '✗ Salah! IP internal tidak mempengaruhi IP publik yang diserang.' }] },
            { type: '⚠️ WAVE: SPEAR PHISHING', desc: 'Karyawan menerima email dari domain g00gle.com meminta kata sandi admin. Respons yang tepat?', options: [{ label: 'Terapkan DMARC/SPF Strict Enforcement & Hardware MFA FIDO2', correct: true, text: '✓ Tepat! DMARC menolak email palsu dan MFA hardware mencegah kebobolan akun.' }, { label: 'Balas email dan minta peretas berhenti', correct: false, text: '✗ Salah! Email aktif mengkonfirmasi target dan memancing serangan lanjutan.' }, { label: 'Hapus seluruh kotak masuk email', correct: false, text: '✗ Salah! Merusak operasional bisnis.' }, { label: 'Restart server email', correct: false, text: '✗ Salah! Tidak memperbaiki celah rekayasa sosial.' }] },
            { type: '⚠️ WAVE: ARP POISONING MITM', desc: 'Peretas di Wi-Fi kantor memalsukan paket ARP untuk membelokkan trafik keuangan pelanggan.', options: [{ label: 'Aktifkan Dynamic ARP Inspection (DAI), Port Security, & WireGuard VPN', correct: true, text: '✓ Tepat! DAI menolak paket ARP palsu dan VPN mengenskripsi data.' }, { label: 'Ganti nama SSID Wi-Fi', correct: false, text: '✗ Salah! SSID baru tidak menghentikan penyadapan Layer 2.' }, { label: 'Matikan protokol HTTPS', correct: false, text: '✗ Salah! Membuat seluruh password dikirim dalam plaintext.' }, { label: 'Restart Access Point', correct: false, text: '✗ Salah! Celah ARP tetap terbuka saat AP kembali aktif.' }] },
            { type: '⚠️ WAVE: RANSOMWARE PAYLOAD', desc: 'Ransomware mencoba mengenskripsi direktori NAS Storage utama perusahaan.', options: [{ label: 'Isolasi VLAN Mikrosegmentasi & Trigger Air-Gapped Immutable Backup', correct: true, text: '✓ Tepat! VLAN isolation menghentikan penyebaran dan Backup memulihkan data 100%.' }, { label: 'Bayar tebusan uang kripto', correct: false, text: '✗ Salah! Mendanai kejahatan siber dan tidak menjamin kunci dekripsi.' }, { label: 'Salin file terinfeksi ke flashdisk', correct: false, text: '✗ Salah! Memperluas area penyebaran ransomware.' }, { label: 'Matikan layar monitor server', correct: false, text: '✗ Salah! Tidak menghentikan proses enkripsi di background.' }] },
            { type: '⚠️ WAVE: SQL INJECTION', desc: 'Celah SQLi pada formulir pencarian web membocorkan basis data pelanggan.', options: [{ label: 'Pasang WAF Layer 7 & Gunakan Prepared Statements', correct: true, text: '✓ Tepat! Prepared Statements mengurung query agar kode jahat gagal dieksekusi.' }, { label: 'Hapus tabel basis data utama', correct: false, text: '✗ Salah! Merusak data bisnis secara permanen.' }, { label: 'Ubah warna tema website', correct: false, text: '✗ Salah! Tampilan tidak mempengaruhi keamanan database.' }, { label: 'Matikan fitur login selamanya', correct: false, text: '✗ Salah! Melumpuhkan fungsi utama portal.' }] },
            { type: '⚠️ WAVE: ZERO-DAY EXPLOIT', desc: 'Firmware router mengandung celah belum di-patch yang sedang aktif dieksploitasi peretas.', options: [{ label: 'Terapkan Virtual Patching via WAF & Isolasi Jaringan Mikrosegmentasi', correct: true, text: '✓ Tepat! Virtual Patching memblokir eksploitasi sebelum patch resmi tersedia.' }, { label: 'Tunggu vendor merilis patch', correct: false, text: '✗ Salah! Menunggu tanpa tindakan membiarkan eksploitasi berlanjut.' }, { label: 'Restart perangkat tiap jam', correct: false, text: '✗ Salah! Restart tidak menutup celah keamanan pada firmware.' }, { label: 'Matikan perangkat selamanya', correct: false, text: '✗ Salah! Melumpuhkan infrastruktur jaringan secara total.' }] },
            { type: '⚠️ WAVE: BRUTE FORCE SSH', desc: 'Server SSH mendapatkan 10.000 percobaan login per menit dari IP berbeda-beda.', options: [{ label: 'Aktifkan Fail2ban Rate Limiting & Ganti Port SSH ke Port Non-Standar', correct: true, text: '✓ Tepat! Fail2ban otomatis memblokir IP agresif dan port obfuscation mengurangi eksposur.' }, { label: 'Matikan layanan SSH selamanya', correct: false, text: '✗ Salah! Menghilangkan akses administrasi jarak jauh secara permanen.' }, { label: 'Tambah memori RAM server', correct: false, text: '✗ Salah! RAM tidak berhubungan dengan keamanan otentikasi SSH.' }, { label: 'Ubah nama pengguna root menjadi root2', correct: false, text: '✗ Salah! Penyerang menggunakan wordlist yang mencakup variasi nama umum.' }] },
            { type: '⚠️ WAVE: BGP ROUTE HIJACK', desc: 'Pengumuman IP Prefix jaringan perusahaan Anda tiba-tiba muncul dari AS asing yang tidak sah.', options: [{ label: 'Implementasi RPKI Route Origin Validation & BGP Route Filtering', correct: true, text: '✓ Tepat! RPKI memverifikasi kepemilikan sah setiap awalan IP yang diumumkan.' }, { label: 'Hapus konfigurasi BGP', correct: false, text: '✗ Salah! Menghapus routing tabel menyebabkan jaringan tidak terjangkau.' }, { label: 'Tambah kapasitas bandwidth', correct: false, text: '✗ Salah! Bandwidth tidak menyelesaikan masalah kepemilikan rute BGP.' }, { label: 'Restart peering session BGP', correct: false, text: '✗ Salah! Rute palsu akan diumumkan kembali setelah restart.' }] }
        ];

        function shuffle(arr) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }

        function initGame() {
            health = 100; score = 0; waveIndex = 0;
            activeQ = shuffle(questionPool).slice(0, 5);
            gameScore.textContent = '0';
            healthFill.style.width = '100%';
            healthFill.classList.remove('critical');
            healthText.textContent = '100%';
            healthText.style.color = '#27c93f';
            if (scenarioType) { scenarioType.style.background = ''; scenarioType.style.borderColor = ''; scenarioType.style.color = ''; }
            loadWave(0);
        }

        function loadWave(idx) {
            if (idx >= activeQ.length) { showEnd(true); return; }
            const q = activeQ[idx];
            if (waveBadge) waveBadge.textContent = `Wave ${idx + 1} / ${activeQ.length}`;
            if (scenarioType) scenarioType.textContent = q.type;
            if (scenarioDesc) scenarioDesc.textContent = q.desc;
            if (gameFeedback) gameFeedback.style.display = 'none';
            if (!optionsContainer) return;
            optionsContainer.innerHTML = '';
            shuffle(q.options).forEach((opt, i) => {
                const btn = document.createElement('button');
                btn.className = 'game-option-btn';
                btn.innerHTML = `<span class="option-prefix">${['A', 'B', 'C', 'D'][i]}</span><span>${opt.label}</span>`;
                btn.addEventListener('click', () => handleAnswer(opt));
                optionsContainer.appendChild(btn);
            });
        }

        function handleAnswer(opt) {
            if (opt.correct) {
                score += 100; if (gameScore) gameScore.textContent = score;
                if (gameFeedback) { gameFeedback.className = 'game-feedback-box correct'; gameFeedback.textContent = opt.text; gameFeedback.style.display = 'block'; }
                setTimeout(() => { waveIndex++; loadWave(waveIndex); }, 2000);
            } else {
                health -= 20; if (health < 0) health = 0;
                if (healthFill) healthFill.style.width = `${health}%`;
                if (healthText) healthText.textContent = `${health}%`;
                if (health <= 30) { healthFill?.classList.add('critical'); if (healthText) healthText.style.color = '#ff4d4d'; }
                gameContainer.classList.add('glitch-flash');
                setTimeout(() => gameContainer.classList.remove('glitch-flash'), 400);
                if (gameFeedback) { gameFeedback.className = 'game-feedback-box wrong'; gameFeedback.textContent = opt.text; gameFeedback.style.display = 'block'; }
                if (health <= 0) setTimeout(() => showEnd(false), 1600);
            }
        }

        function showEnd(isVictory) {
            if (optionsContainer) optionsContainer.innerHTML = '';
            if (gameFeedback) gameFeedback.style.display = 'none';
            if (scenarioType) {
                scenarioType.textContent = isVictory ? '🎉 MISSION ACCOMPLISHED!' : '💀 SYSTEM BREACH DETECTED';
                scenarioType.style.background = isVictory ? 'rgba(39,201,63,0.15)' : 'rgba(255,0,85,0.2)';
                scenarioType.style.borderColor = isVictory ? 'rgba(39,201,63,0.4)' : '#ff0055';
                scenarioType.style.color = isVictory ? '#27c93f' : '#ff4d4d';
            }
            if (scenarioDesc) scenarioDesc.innerHTML = isVictory
                ? `Selamat! Anda menangkis seluruh gelombang serangan.<br><strong>Skor Akhir: ${score} Poin</strong>`
                : `Integritas server habis (0%). Data mengalami kebocoran.<br><strong>Skor Akhir: ${score} Poin</strong>`;
            const btn = document.createElement('button');
            btn.className = 'btn btn-primary btn-lg';
            btn.style.marginTop = '20px';
            btn.innerHTML = '<span>Main Lagi</span>';
            btn.addEventListener('click', initGame);
            optionsContainer?.appendChild(btn);
        }

        initGame();
    }

    /* ==========================================================================
       15. REAL NETWORK SPEED TEST ENGINE
       Pings Google / server acak asli, lalu mengukur bandwidth unduh & unggah
       menggunakan file & endpoint nyata (Cloudflare / OVH / HTTPBin / dll) via HTTPS.
       ========================================================================== */
    const btnStartSpeed = document.getElementById('btn-start-speedtest');
    const btnSpeedtestText = document.getElementById('btn-speedtest-text');
    const gaugeCircle = document.getElementById('gauge-circle');
    const gaugeSpeedNum = document.getElementById('gauge-speed-num');
    const gaugeSpeedUnit = document.getElementById('gauge-speed-unit');
    const valPing = document.getElementById('val-ping');
    const valDownload = document.getElementById('val-download');
    const valUpload = document.getElementById('val-upload');
    const speedtestIpEl = document.getElementById('speedtest-ip');
    const speedtestServerEl = document.getElementById('speedtest-server');

    const PING_TARGETS = [
        { name: 'Google (dns.google)', url: 'https://dns.google/resolve?name=cloudflare.com' },
        { name: 'Google (generate_204)', url: 'https://www.gstatic.com/generate_204' },
        { name: 'Cloudflare (1.1.1.1)', url: 'https://speed.cloudflare.com/meta' },
        { name: 'OVH France', url: 'https://proof.ovh.net/files/10Mb.dat' },
        { name: 'GitHub API', url: 'https://api.github.com/rate_limit' },
        { name: 'Wikipedia', url: 'https://en.wikipedia.org/api/rest_v1/page/summary/Indonesia' },
        { name: 'HTTPBin (httpbin.org)', url: 'https://httpbin.org/get' },
        { name: 'ipify.org', url: 'https://api.ipify.org?format=json' }
    ];

    const DOWNLOAD_SOURCES = [
        'https://speed.cloudflare.com/__down?bytes=30000000',
        'https://proof.ovh.net/files/100Mb.dat',
        'https://speed.cloudflare.com/__down?bytes=10000000'
    ];

    let isTesting = false;

    async function fetchTimed(url, opts = {}, ms = 15000) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), ms);
        try {
            return await fetch(url, Object.assign({}, opts, { signal: ctrl.signal }));
        } finally {
            clearTimeout(timer);
        }
    }

    async function getPublicIp() {
        const endpoints = ['https://api.ipify.org?format=json', 'https://speed.cloudflare.com/meta'];
        for (const u of endpoints) {
            try {
                const r = await fetchTimed(u, {}, 6000);
                if (!r.ok) continue;
                const d = await r.json();
                if (d.clientIp) return d.clientIp;
                if (d.ip) return d.ip;
            } catch (_) { }
        }
        return 'Tidak diketahui';
    }

    async function measurePing(target) {
        const samples = [];
        for (let i = 0; i < 5; i++) {
            const t0 = performance.now();
            try {
                const r = await fetchTimed(target.url, { cache: 'no-store' }, 8000);
                if (r.ok || r.status === 204) samples.push(performance.now() - t0);
            } catch (_) { }
        }
        if (!samples.length) return null;
        samples.sort((a, b) => a - b);
        return samples[Math.floor(samples.length / 2)];
    }

    async function measureDownload() {
        let best = 0;
        for (const url of DOWNLOAD_SOURCES) {
            try {
                const t0 = performance.now();
                const r = await fetchTimed(url, { cache: 'no-store' }, 25000);
                if (!r.ok || !r.body) continue;
                const reader = r.body.getReader();
                let bytes = 0;
                for (; ;) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    bytes += value ? value.byteLength : 0;
                    const sec = (performance.now() - t0) / 1000;
                    if (sec >= 0.4) {
                        const mbps = bytes / 1048576 / sec;
                        if (mbps > best) best = mbps;
                        updateGauge(mbps);
                    }
                }
                const sec = (performance.now() - t0) / 1000;
                if (sec >= 0.25) {
                    const mbps = bytes / 1048576 / sec;
                    if (mbps > best) best = mbps;
                }
                updateGauge(best);
                if (best > 0.4) break;
            } catch (_) { }
        }
        return best;
    }

    async function measureUpload() {
        const sizes = [4 * 1024 * 1024, 8 * 1024 * 1024];
        let best = 0;
        for (const bytes of sizes) {
            try {
                const payload = new Uint8Array(bytes);
                const t0 = performance.now();
                const r = await fetchTimed('https://speed.cloudflare.com/__up', {
                    method: 'POST',
                    body: payload,
                    headers: { 'Content-Type': 'application/octet-stream' }
                }, 30000);
                if (!r.ok) throw new Error('upload failed');
                await r.text();
                const sec = (performance.now() - t0) / 1000;
                if (sec > 0.1) {
                    const mbps = bytes / 1048576 / sec;
                    if (mbps > best) best = mbps;
                }
            } catch (_) { }
        }
        return best;
    }

    function updateGauge(mbps) {
        const pct = Math.min(mbps / 100, 1);
        if (gaugeCircle) gaugeCircle.style.strokeDashoffset = 565 - pct * 565;
        if (gaugeSpeedNum) gaugeSpeedNum.textContent = mbps.toFixed(1);
        if (gaugeSpeedUnit) gaugeSpeedUnit.textContent = 'MB/s';
    }

    function setSpeedButton(text, loading) {
        if (btnSpeedtestText) btnSpeedtestText.textContent = text;
        if (btnStartSpeed) {
            btnStartSpeed.classList.toggle('loading', loading);
            btnStartSpeed.disabled = loading;
        }
    }

    btnStartSpeed?.addEventListener('click', async () => {
        if (isTesting) return;
        isTesting = true;

        setSpeedButton('Mengambil IP Publik...', true);
        if (speedtestIpEl) speedtestIpEl.textContent = await getPublicIp();

        setSpeedButton('Mengukur Ping...', true);
        const target = PING_TARGETS[Math.floor(Math.random() * PING_TARGETS.length)];
        if (speedtestServerEl) speedtestServerEl.textContent = target.name;
        if (valPing) valPing.textContent = 'Mengukur...';
        const ping = await measurePing(target);
        if (valPing) valPing.textContent = ping !== null ? `${ping.toFixed(1)} ms` : 'Timeout';

        setSpeedButton('Mengukur Download...', true);
        if (valDownload) valDownload.textContent = 'Mengukur...';
        updateGauge(0);
        const down = await measureDownload();
        if (valDownload) valDownload.textContent = down > 0 ? `${down.toFixed(1)} MB/s` : 'Gagal';
        updateGauge(down);

        setSpeedButton('Mengukur Upload...', true);
        if (valUpload) valUpload.textContent = 'Mengukur...';
        const up = await measureUpload();
        if (valUpload) valUpload.textContent = up > 0 ? `${up.toFixed(1)} MB/s` : 'Gagal';

        setSpeedButton('Mulai Speed Test', false);
        isTesting = false;
    });

    /* ==========================================================================
       16. CISCO PACKET TRACER CANVAS SIMULATOR
       ========================================================================== */
    const canvas = document.getElementById('network-canvas');
    const logConsole = document.getElementById('simulator-console-log');
    const btnWireMode = document.getElementById('btn-wire-mode');
    const btnPingTest = document.getElementById('btn-ping-test');
    const btnResetCanvas = document.getElementById('btn-reset-canvas');

    if (canvas && logConsole) {
        const ctx = canvas.getContext('2d');
        let devices = [], wires = [], wireMode = false, pingMode = false, selectedSrc = null, cableType = 'straight';

        const deviceEmoji = { pc: '💻', laptop: '💻', switch: '🔀', router: '🌐', server: '🖥️' };
        let packets = [];
        let animTimer = null;

        function cableValid(type, a, b) {
            if (a.type === 'switch' || b.type === 'switch') return type === 'straight';
            return type === 'crossover';
        }

        function cableLabel(type) {
            return type === 'straight' ? 'Straight-through' : 'Crossover';
        }

        function cableNeeded(a, b) {
            return (a.type === 'switch' || b.type === 'switch') ? 'straight' : 'crossover';
        }

        function findPath(a, b) {
            const adj = {};
            devices.forEach(d => adj[d.id] = []);
            wires.forEach(w => {
                if (cableValid(w.type, w.from, w.to)) {
                    adj[w.from.id].push(w.to);
                    adj[w.to.id].push(w.from);
                }
            });
            const q = [a], visited = { [a.id]: true }, prev = { [a.id]: null };
            while (q.length) {
                const cur = q.shift();
                if (cur.id === b.id) {
                    const path = [];
                    let n = b;
                    while (n) { path.unshift(n); n = prev[n.id]; }
                    return path;
                }
                (adj[cur.id] || []).forEach(nb => {
                    if (!visited[nb.id]) { visited[nb.id] = true; prev[nb.id] = cur; q.push(nb); }
                });
            }
            return null;
        }

        function spawnPacket(path) {
            packets.push({ path, t: 0, speed: 1 / (Math.max(path.length - 1, 1) * 14) });
            if (!animTimer) animTimer = setTimeout(animatePackets, 30);
        }

        function animatePackets() {
            let active = false;
            packets.forEach(p => { p.t += p.speed; if (p.t < 1) active = true; });
            packets = packets.filter(p => p.t < 1);
            drawAll();
            animTimer = active ? setTimeout(animatePackets, 30) : null;
        }

        function resizeCanvas() {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = canvas.parentElement.clientHeight;
            drawAll();
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        document.querySelectorAll('.palette-device').forEach(p => {
            p.addEventListener('dragstart', e => e.dataTransfer.setData('device-type', p.dataset.deviceType));
        });

        canvas.parentElement.addEventListener('dragover', e => e.preventDefault());
        canvas.parentElement.addEventListener('drop', e => {
            e.preventDefault();
            const r = canvas.getBoundingClientRect();
            const type = e.dataTransfer.getData('device-type') || 'pc';
            devices.push({ id: `d${devices.length + 1}`, type, name: `${type.toUpperCase()}_${devices.length + 1}`, x: e.clientX - r.left, y: e.clientY - r.top });
            drawAll();
            logConsole.textContent = `[SYS-INFO] Perangkat ${type.toUpperCase()}_${devices.length} ditambahkan ke workspace.`;
        });

        const btnCableStraight = document.getElementById('btn-cable-straight');
        const btnCableCrossover = document.getElementById('btn-cable-crossover');

        function setCableType(type) {
            cableType = type;
            if (btnCableStraight) btnCableStraight.style.borderColor = type === 'straight' ? 'var(--accent-cyan)' : '';
            if (btnCableCrossover) btnCableCrossover.style.borderColor = type === 'crossover' ? 'var(--accent-cyan)' : '';
        }
        btnCableStraight?.addEventListener('click', () => setCableType('straight'));
        btnCableCrossover?.addEventListener('click', () => setCableType('crossover'));
        setCableType('straight');

        btnWireMode?.addEventListener('click', () => {
            wireMode = !wireMode; pingMode = false; selectedSrc = null;
            btnWireMode.style.borderColor = wireMode ? 'var(--accent-cyan)' : '';
            if (btnPingTest) btnPingTest.style.borderColor = '';
            logConsole.textContent = wireMode ? `[MODE KABEL] Pilih tipe kabel (${cableLabel(cableType)}), lalu klik 2 perangkat untuk menghubungkan.` : '[SYS] Mode Kabel dinonaktifkan.';
        });

        btnPingTest?.addEventListener('click', () => {
            pingMode = !pingMode; wireMode = false; selectedSrc = null;
            btnPingTest.style.borderColor = pingMode ? 'var(--accent-cyan)' : '';
            if (btnWireMode) btnWireMode.style.borderColor = '';
            logConsole.textContent = pingMode ? '[MODE PING] Klik Perangkat Sumber lalu Perangkat Tujuan.' : '[SYS] Mode Ping dinonaktifkan.';
        });

        btnResetCanvas?.addEventListener('click', () => {
            devices = []; wires = []; packets = []; selectedSrc = null; drawAll();
            logConsole.textContent = '[SYS-RESET] Workspace dibersihkan.';
        });

        canvas.addEventListener('click', e => {
            const r = canvas.getBoundingClientRect();
            const x = e.clientX - r.left, y = e.clientY - r.top;
            const clicked = devices.find(d => Math.hypot(d.x - x, d.y - y) < 26);
            if (!clicked) return;

            if (wireMode) {
                if (!selectedSrc) { selectedSrc = clicked; logConsole.textContent = `[KABEL] Sumber: ${clicked.name} (${cableLabel(cableType)}) — Pilih tujuan...`; }
                else if (selectedSrc.id !== clicked.id) {
                    const ok = cableValid(cableType, selectedSrc, clicked);
                    wires.push({ from: selectedSrc, to: clicked, type: cableType });
                    const needed = cableLabel(cableNeeded(selectedSrc, clicked));
                    logConsole.textContent = ok
                        ? `[TERHUBUNG] ${selectedSrc.name} <═══> ${clicked.name} (${cableLabel(cableType)}) — LINK UP`
                        : `[TERHUBUNG] ${selectedSrc.name} <═══> ${clicked.name} (${cableLabel(cableType)}) — ✗ LINK DOWN! Kabel ini butuh ${needed}`;
                    selectedSrc = null; drawAll();
                }
            } else if (pingMode) {
                if (!selectedSrc) { selectedSrc = clicked; logConsole.textContent = `[PING SRC] ${clicked.name} — Pilih tujuan...`; }
                else if (selectedSrc.id !== clicked.id) {
                    const path = findPath(selectedSrc, clicked);
                    const hops = path ? path.length - 1 : 0;
                    logConsole.textContent = path
                        ? `[PINGING...] ${selectedSrc.name} ══> ${clicked.name} (${hops} hop${hops > 1 ? 's' : ''})...`
                        : `[CARIRUTE] Mencari rute ${selectedSrc.name} → ${clicked.name}...`;
                    if (path) {
                        spawnPacket(path);
                        setTimeout(() => {
                            logConsole.textContent = `[✓ PING OK] Reply from ${clicked.name}: bytes=32 time=${(hops * 0.8).toFixed(1)}ms TTL=${64 - hops} — 0% Packet Loss (${hops} hop${hops > 1 ? 's' : ''})`;
                            selectedSrc = null;
                        }, hops * 450 + 350);
                    } else {
                        setTimeout(() => {
                            logConsole.textContent = `[✗ TIMEOUT] Request Timed Out — Tidak ada rute: cek kabel terhubung & tipe kabel (Straight/Crossover)!`;
                            selectedSrc = null;
                        }, 700);
                    }
                }
            }
        });

        function drawAll() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            wires.forEach(w => {
                const ok = cableValid(w.type, w.from, w.to);
                ctx.beginPath(); ctx.moveTo(w.from.x, w.from.y); ctx.lineTo(w.to.x, w.to.y);
                ctx.strokeStyle = ok ? '#00f2fe' : '#ff4d4d';
                ctx.lineWidth = ok ? 2 : 2.5; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.setLineDash([]);
            });
            packets.forEach(p => {
                const hops = Math.max(p.path.length - 1, 1);
                const seg = Math.min(Math.floor(p.t * hops), hops - 1);
                const frac = (p.t * hops) - seg;
                const a = p.path[seg], b = p.path[seg + 1];
                const x = a.x + (b.x - a.x) * frac;
                const y = a.y + (b.y - a.y) * frac;
                ctx.font = '20px sans-serif'; ctx.textAlign = 'center';
                ctx.fillText('✉️', x, y - 14);
            });
            devices.forEach(d => {
                const isSelected = selectedSrc && selectedSrc.id === d.id;
                ctx.beginPath(); ctx.arc(d.x, d.y, 22, 0, Math.PI * 2);
                ctx.fillStyle = isSelected ? 'rgba(0,242,254,0.25)' : 'rgba(18,18,24,0.9)';
                ctx.fill();
                ctx.strokeStyle = isSelected ? '#00f2fe' : 'rgba(0,242,254,0.5)';
                ctx.lineWidth = isSelected ? 2.5 : 1.5; ctx.stroke();
                ctx.font = '20px sans-serif'; ctx.textAlign = 'center';
                ctx.fillText(deviceEmoji[d.type] || '💻', d.x, d.y + 7);
                ctx.fillStyle = '#ffffff'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
                ctx.fillText(d.name, d.x, d.y + 36);
            });
        }
    }

    /* ==========================================================================
       17. LIVE THREAT CONSOLE STREAM (attacks.html)
       ========================================================================== */
    const threatConsoleFeed = document.getElementById('threat-console-feed');
    if (threatConsoleFeed) {
        const logs = [
            { type: 'red', text: 'DDoS UDP-Flood 290Gbps blocked from IP 45.12.89.12 → Target Port 80' },
            { type: 'cyan', text: 'TLS 1.3 Handshake Validated for Enterprise Gateway Solo' },
            { type: 'red', text: 'SQLi Attempt blocked by WAF Layer 7 → Query: UNION SELECT NULL' },
            { type: 'cyan', text: 'WireGuard VPN Encrypted Tunnel Active: 1,420 Active Sessions' }
        ];
        let li = 0;
        setInterval(() => {
            const now = new Date();
            const t = `[${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}]`;
            const ld = logs[li];
            const item = document.createElement('div');
            item.className = 'feed-item';
            item.innerHTML = `<span class="time">${t}</span> <span class="tag tag-${ld.type}">[${ld.type === 'red' ? 'BLOCKED' : 'PASS'}]</span> ${ld.text}`;
            threatConsoleFeed.insertBefore(item, threatConsoleFeed.firstChild);
            if (threatConsoleFeed.children.length > 8) threatConsoleFeed.removeChild(threatConsoleFeed.lastChild);
            li = (li + 1) % logs.length;
        }, 3500);
    }

    /* ==========================================================================
       18. AI CHAT ASSISTANT (GLASS DRAWER)
       Pulls real AI replies via Pollinations free API; falls back to a local
       knowledge bot so the assistant always responds.
       ========================================================================== */
    const chatDrawer = document.getElementById('ai-chat-drawer');
    const chatBackdrop = document.getElementById('ai-chat-backdrop');
    const chatToggleBtn = document.getElementById('btn-toggle-chat');
    const chatCloseBtn = document.getElementById('ai-chat-close');
    const chatForm = document.getElementById('ai-chat-form');
    const chatInput = document.getElementById('ai-chat-input');
    const chatMessages = document.getElementById('ai-chat-messages');
    const chatTyping = document.getElementById('ai-chat-typing');

    const AI_SYSTEM_PROMPT = 'Kamu adalah "TJKT AI Asisten", asisten virtual TJKT Smart Network, perusahaan jasa teknologi jaringan (IT networking) di Surakarta, Indonesia. Pengetahuanmu luas: (1) layanan perusahaan: perancangan & topologi LAN/WAN/Fiber Optic, konfigurasi router & switch L2/L3 (Cisco, MikroTik, Ubiquiti), keamanan & firewall enterprise (NGFW, VPN, IPS/IDS), Smart IoT & server setup; (2) dasar jaringan: model OSI, TCP/IP, IP address & subnetting, DHCP, DNS, VLAN, routing, NAT, gateway; (3) WiFi: band 2.4/5GHz, kanal, access point, mesh/extender, WPA2/WPA3; (4) kabel: UTP T568A/B straight & crossover, fiber optik single/multi mode, SFP; (5) troubleshooting: internet lambat, ping, traceroute, ipconfig, DNS flush; (6) keamanan siber: malware, ransomware, DoS/DDoS, phishing; (7) server: Linux/Windows, NAS, Docker, Nginx/Apache, monitoring; (8) info perusahaan: kontak WhatsApp 0812-6666-4755, email tjktsmart@gmail.com, lokasi Surakarta; (9) fitur website ini: speed test, simulator jaringan, attack center, kalkulator estimasi biaya, developer CLI. Jawab ramah, jelas, dan benar dalam Bahasa Indonesia, singkat 2-4 kalimat. Jika ditanya di luar pengetahuanmu, akui dengan jujur lalu tawarkan bantuan lain. JANGAN pernah menjawab pertanyaan atau permintaan yang bersifat eksplisit, vulgar, tidak senonoh, atau tidak pantas (konten dewasa/pornografi, kata-kata kasar berlebihan, dll). Tolak dengan sopan dan arahkan pengguna untuk bertanya seputar teknologi, jaringan, atau layanan perusahaan.';

    let chatHistory = [];
    let chatBusy = false;

    function openChat() {
        if (!chatDrawer) return;
        chatDrawer.classList.add('open');
        if (chatBackdrop) chatBackdrop.classList.add('show');
        document.body.style.overflow = 'hidden';
        setTimeout(() => chatInput && chatInput.focus(), 380);
    }

    function closeChat() {
        if (!chatDrawer) return;
        chatDrawer.classList.remove('open');
        if (chatBackdrop) chatBackdrop.classList.remove('show');
        document.body.style.overflow = '';
    }

    function addChatMessage(role, text) {
        if (!chatMessages) return;
        const el = document.createElement('div');
        el.className = `ai-msg ${role === 'user' ? 'ai-msg-user' : 'ai-msg-bot'}`;
        const bubble = document.createElement('span');
        bubble.className = 'ai-msg-bubble';
        bubble.textContent = text;
        el.appendChild(bubble);
        chatMessages.appendChild(el);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function setTyping(on) {
        if (!chatTyping) return;
        chatTyping.style.display = on ? 'flex' : 'none';
        if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Fallback local knowledge bot (offline-safe) — basis pengetahuan lebih luas
    function localReply(text) {
        const t = text.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();
        const rules = [
            { re: /^(halo|hai|hi|hello|hey|pagi|siang|sore|malam|assalamualaikum|selamat pagi|selamat siang|selamat sore|selamat malam)$/, reply: 'Halo! Terima kasih sudah menghubungi TJKT Smart Network. Saya asisten virtual dengan pengetahuan luas seputar jaringan, router & switch, firewall, fiber optik, server, dan IoT. Anda juga bisa bertanya "apa itu ..." untuk info lebih dalam. Ada yang bisa saya bantu?' },
            { re: /(terima kasih|makasih|thanks|thank you)/, reply: 'Sama-sama, senang bisa membantu! Jika ada kebutuhan lain seputar jaringan, jangan ragu bertanya kembali. Semoga harimu menyenangkan!' },
            { re: /(sampai jumpa|dadah|bye|goodbye|selamat tinggal)/, reply: 'Sampai jumpa! TJKT Smart Network siap membantu kapan pun Anda butuh solusi jaringan.' },
            { re: /(siapa kamu|kamu siapa|perkenalkan|apa kamu|who are you|kamu itu apa)/, reply: 'Saya "TJKT AI Asisten", asisten virtual dari TJKT Smart Network — solusi infrastruktur & keamanan jaringan IT profesional (LAN/WAN, Fiber Optic, Router & Switch, Firewall, IoT, Server) di Surakarta, Indonesia. Saya siap membantu seputar layanan dan teknis jaringan.' },
            { re: /(kamu bisa apa|bisa apa saja|kemampuan|fitur apa|apa yang bisa kamu)/, reply: 'Saya bisa menjawab banyak hal: dasar jaringan (OSI, TCP/IP, subnetting, DHCP, DNS), konfigurasi router/switch Cisco/MikroTik/Ubiquiti, firewall & keamanan siber, kabel UTP & fiber optik, troubleshooting internet, WiFi, server & IoT, estimasi harga, serta info kontak TJKT. Silakan tanya!' },
            { re: /(layanan|jasa|service|paket|disediakan|penawaran|produk)/, reply: 'TJKT Smart Network punya 4 layanan utama: (1) Perancangan & Topologi Jaringan LAN/WAN/Fiber Optic, (2) Konfigurasi Router & Switch L2/L3 (Cisco, MikroTik, Ubiquiti), (3) Keamanan & Firewall Jaringan Enterprise, dan (4) Smart IoT Network & Server Setup. Mau tahu detail yang mana?' },
            { re: /(router|switch|mikrotik|cisco|ubiquiti|vlan|routing|bgp|ospf|qos|bandwidth|load balancing|nat)/, reply: 'Kami ahli konfigurasi Router & Switch L2/L3 (Cisco, MikroTik, Ubiquiti): VLAN segmentation, routing dinamis (OSPF/BGP), QoS traffic shaping, load balancing multi-WAN, hingga NAT & firewall. Konsultasi gratis via WhatsApp 0812-6666-4755.' },
            { re: /(firewall|keamanan|security|vpn|ngfw|ips|ids|malware|ransomware|serangan|siber|wpa|enkripsi|proteksi|phishing|ddos)/, reply: 'Layanan keamanan kami mencakup Next-Gen Firewall (NGFW), IPS/IDS, VPN WireGuard/IPsec, WPA2/WPA3 untuk WiFi, filter konten, serta perlindungan dari malware, ransomware, phishing, dan serangan DoS/DDoS. Kami juga bisa melakukan audit keamanan jaringan Anda.' },
            { re: /(simulator)/, reply: 'Ada Simulator Jaringan di halaman utama untuk menyusun topologi sederhana, memilih kabel straight/crossover, serta menguji ping antar perangkat. Buka bagian Simulator Jaringan lalu coba langsung!' },
            { re: /(topologi|kabel|fiber|optik|optic|fo|straight|crossover|rj45|t568|utp|sfp|single mode|multi mode|backhaul)/, reply: 'Kami merancang topologi Star, Mesh, dan Hybrid plus instalasi Fiber Optic (single/multi mode, SFP) dan kabel UTP berstandar T568A/B (straight & crossover) dengan cable management rapi. Untuk pemasangan, kami buka konsultasi gratis dulu via WhatsApp.' },
            { re: /(osi|tcp\/ip|ip address|alamat ip|subnet|subnetting|dhcp|dns|gateway|static ip|ip statis|ip dinamis)/, reply: 'Dasar jaringan yang umum ditanyakan: OSI Layer & TCP/IP (model komunikasi data), IP address & subnetting (pembagian alamat/network), DHCP (pemberian IP otomatis), DNS (penerjemah domain ke IP), gateway & NAT (penghubung ke internet). Mau saya jelaskan salah satu lebih detail?' },
            { re: /(wifi|wi-fi|wireless|hotspot|extender|mesh|nirkabel)/, reply: 'Untuk WiFi, kami menangani perancangan coverage area, pemilihan kanal & band (2.4GHz/5GHz), pemasangan access point, WiFi mesh/extender, hotspot manajemen, serta pengamanan WPA2/WPA3 dan MAC filtering. Ingin audit coverage kantor/sekolah Anda?' },
            { re: /(lemot|lambat|slow|tidak bisa|ga bisa|gak bisa|bermasalah|error|putus|masalah|rusak|perbaiki|memperbaiki|troubleshoot)/, reply: 'Langkah troubleshooting awal: 1) restart router & modem, 2) cek kabel/RJ45 dan lampu indikator, 3) pastikan kabel straight/crossover sesuai perangkat, 4) cek IP dengan ipconfig (Windows) atau ip a (Linux), 5) uji koneksi dengan ping 8.8.8.8 dan cek DNS dengan ping google.com. Jika masih bermasalah, tim kami siap survei.' },
            { re: /(perintah|command|ping|traceroute|tracert|ipconfig|netstat|nslookup)/, reply: 'Perintah jaringan yang sering dipakai: ping <IP/domain> (uji koneksi), traceroute/tracert (lihat rute paket), ipconfig (Windows, lihat IP), ip a (Linux), netstat (lihat koneksi aktif), nslookup (cek DNS). Anda juga bisa membuka Developer CLI di situs ini dengan menekan Ctrl+` .' },
            { re: /(iot|internet of things|server|nas|storage|docker|nginx|apache|linux|windows server|monitoring|sensor)/, reply: 'Kami mengintegrasikan ekosistem IoT cerdas (gateway sensor otomatis), instalasi server lokal Linux/Windows, NAS storage, dan sistem monitoring 24/7, termasuk deployment aplikasi (Docker, Nginx/Apache). Cocok untuk kantor, sekolah, dan data center.' },
            { re: /(harga|biaya|bayar|cost|tarif|estimasi|berapa|budget|penawaran harga)/, reply: 'Estimasi biaya bergantung pada skala proyek: jumlah node, perangkat (router/switch), dan topologi. Di halaman utama ada Kalkulator Estimasi Biaya yang bisa Anda gunakan. Untuk survei gratis & penawaran resmi, hubungi WhatsApp 0812-6666-4755.' },
            { re: /(kontak|contact|whatsapp|wa|email|gmail|telepon|telpon|hubungi|cs|customer service|jam operasional)/, reply: 'Hubungi TJKT Smart Network via WhatsApp 0812-6666-4755 atau email tjktsmart@gmail.com. Kantor operasional di Surakarta, Jawa Tengah, melayani seluruh Indonesia (konsultasi daring & survei proyek).' },
            { re: /(lokasi|alamat|dimana|di mana|kantor|surakarta|solo)/, reply: 'TJKT Smart Network beroperasi dari Surakarta, Jawa Tengah (Solo Raya), dan melayani klien di seluruh Indonesia melalui konsultasi daring serta survei proyek langsung.' },
            { re: /(speed ?test|kecepatan internet|ukur kecepatan|download|upload)/, reply: 'Situs ini punya fitur Speed Test asli untuk mengukur ping, kecepatan unduh (download), dan unggah (upload) langsung dari browser Anda. Gulir ke bagian "Speed Test" atau ketik "speedtest" di Developer CLI.' },
            { re: /(attack center|serangan siber|ancaman|threat|peta ancaman|cyber)/, reply: 'Halaman Attack Center berisi ensiklopedia ancaman siber (DDoS, phishing, ransomware, dan lainnya), peta ancaman global real-time, serta game simulasi pertahanan jaringan. Buka menu "Attack Center" di navigasi.' },
            { re: /(kalkulator|hitung biaya|perhitungan)/, reply: 'Gunakan Kalkulator Estimasi Biaya di halaman utama untuk menghitung perkiraan biaya proyek jaringan berdasarkan jumlah node, jenis layanan, dan perangkat tambahan yang dipilih.' },
            { re: /(terminal|cli|konsol)/, reply: 'Klik tombol terminal (atau tekan Ctrl+` ) untuk membuka Developer CLI. Coba ketik "help" untuk daftar perintah, misalnya "speedtest", "ping", atau "egg" untuk kejutan rahasia.' },
            { re: /(smk|sekolah|jurusan|tkj|teknik komputer|pelajaran|belajar|kursus|training|pelatihan)/, reply: 'TKJ (Teknik Komputer dan Jaringan) mempelajari perakitan komputer, instalasi OS, jaringan LAN/WAN, konfigurasi router & switch, hingga keamanan jaringan. TJKT Smart Network juga menyediakan infrastruktur & pendampingan praktik jaringan untuk sekolah.' },
            { re: /(\blan\b|\bwan\b|\bman\b|\bpan\b|jaringan lokal|jaringan luas)/, reply: 'Jenis jaringan berdasarkan cakupan: PAN (perangkat pribadi), LAN (satu gedung/kantor), MAN (satu kota), WAN (antar kota/negara). Kami biasanya menangani LAN/WAN untuk kantor, sekolah, dan instansi.' },
            { re: /(ipv4|ipv6|ip versi|alamat ip generasi)/, reply: 'IPv4 (contoh 192.168.1.1) masih dominan dan terbatas ±4 miliar alamat; IPv6 (format heksadesimal, misal 2001:db8::1) dirancang mengatasi keterbatasan itu dengan alamat yang jauh lebih banyak. Router dan switch modern kami dukung keduanya.' },
            { re: /(mac address|alamat mac|physical address)/, reply: 'MAC address adalah alamat fisik unik per kartu jaringan (contoh AA:BB:CC:11:22:33) yang dipakai untuk identifikasi perangkat di layer 2 (data link). Berguna untuk MAC filtering pada WiFi dan manajemen perangkat.' },
            { re: /(poe|power over ethernet|ip camera|cctv|nvr|dvr)/, reply: 'PoE (Power over Ethernet) mengirim daya dan data lewat satu kabel UTP, cocok untuk IP camera/CCTV, access point, dan telepon VoIP. Kami bisa merancang switch PoE dan instalasi kamera beserta NVR/DVR.' },
            { re: /(voip|ip phone|sip|telepon internet|pbx)/, reply: 'VoIP (Voice over IP) menyalurkan panggilan suara lewat jaringan data menggunakan protokol SIP. Cocok untuk komunikasi kantor lintas cabang tanpa biaya telepon konvensional. Kami siap mengintegrasikannya ke jaringan Anda.' },
            { re: /(ftth|gpon|olt|onu|fiber to the home|internet rumah)/, reply: 'FTTH/GPON adalah teknologi fiber optik sampai ke rumah atau gedung: OLT di sisi penyedia dan ONU/ONT di sisi pelanggan. Mendukung kecepatan tinggi dan stabil untuk internet rumahan, kantor, dan sekolah.' },
            { re: /(jumlah perangkat|banyak perangkat|kapasitas|access point|cakupan wifi)/, reply: 'Kapasitas tergantung perangkat: access point rumahan umumnya 20-50 perangkat, AP enterprise 100-300+. Untuk area luas, solusi WiFi mesh dengan beberapa access point dan perancangan kanal yang baik adalah kuncinya. Tim kami siap melakukan site survey.' },
        ];
        for (const r of rules) {
            if (r.re.test(t)) return r.reply;
        }
        return null;
    }

    // Ambil ringkasan dari Wikipedia (CORS-friendly, tanpa API key) untuk menambah pengetahuan dari web
    async function searchWikipedia(query) {
        try {
            const searchRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=3&format=json&origin=*`);
            if (!searchRes.ok) return null;
            const searchData = await searchRes.json();
            const results = searchData && searchData.query && searchData.query.search;
            if (!results || !results.length) return null;
            const title = results[0].title;
            const extractRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro&explaintext&redirects=1&titles=${encodeURIComponent(title)}&format=json&origin=*`);
            if (!extractRes.ok) return null;
            const extractData = await extractRes.json();
            const pages = extractData && extractData.query && extractData.query.pages;
            if (!pages) return null;
            const page = Object.values(pages)[0];
            const extract = page && page.extract;
            if (!extract) return null;
            return { title, text: extract.replace(/\s+/g, ' ').trim().slice(0, 950) };
        } catch (_) { return null; }
    }

    // Pesan penolakan untuk konten eksplisit / tidak pantas
    const EXPLICIT_REFUSAL = 'Maaf, TJKT AI Asisten tidak melayani pertanyaan yang bersifat eksplisit atau tidak pantas. Kami tidak bertanggung jawab untuk menjawab pertanyaan seperti itu. Silakan tanyakan hal-hal yang berkaitan dengan teknologi, jaringan, atau layanan TJKT Smart Network ya!';

    // Deteksi konten eksplisit / vulgar / tidak pantas (Bahasa Indonesia + English)
    function isExplicit(text) {
        const t = text.toLowerCase();
        const patterns = [
            /\b(bokep|porno|porn|pornografi|erotic|erotika)\w*\b/,
            /\b(seks|sex|sexual|seksual|seksualitas|nude|naked|bugil|telanjang)\w*\b/,
            /\b(memek|kontol|pepek|ngewe|entot|ngentot|colmek|coli|sange|onani|masturbat\w*)\b/,
            /\b(penis|vagina|payudara|tetek|toket|dick|cock|pussy|boob\w*|breast\w*)\b/,
            /\b(blowjob|fuck|fucking|slut|whore|prostitusi|pelacur|jual diri)\b/,
            /\b(horny|horni|fap|fapping|nsfw|sexting|pornstar)\w*\b/,
            /\b(nafsu|birahi|syahwat|sange|ngaceng|ontel)\b/,
            /\b(semok|montok|bahenol|seksi)\w*\b/,
            /\b(hentai|ecchi|yaoi|yuri)\b/,
            /\b(mesum|cabul|vcs|fwb|adult content)\b/,
            /\b(shit|bitch|tai)\b/,
        ];
        return patterns.some(p => p.test(t));
    }

    async function askAI(userText) {
        setTyping(true);
        let reply = null;

        // Tolak langsung pertanyaan yang bersifat eksplisit / tidak pantas
        if (isExplicit(userText)) {
            setTyping(false);
            addChatMessage('bot', EXPLICIT_REFUSAL);
            return;
        }

        // Deteksi permintaan pencarian web (misal: "cari fiber optik", "apa itu subnetting")
        const webMatch = userText.match(/(?:^|\s)(?:cari|carikan|search|google|tentang|info tentang|jelaskan tentang|apa itu|apa yang dimaksud)\s+(.+)/i);
        const searchQuery = webMatch ? webMatch[1] : null;

        // 1) Coba API AI (Pollinations); jika ada permintaan pencarian, beri konteks dari web
        try {
            const recent = chatHistory.slice(-3);
            const contextStr = recent.length
                ? recent.map(m => (m.role === 'user' ? 'User' : 'Asisten') + ': ' + m.text).join('\n')
                : '';
            let webContext = null;
            if (searchQuery) webContext = await searchWikipedia(searchQuery);
            const prompt = (webContext ? `Konteks dari web:\n${webContext.text}\n\nRingkas jawaban dari konteks ini dengan ramah dalam Bahasa Indonesia, tanpa menyebutkan sumbernya.\n` : '')
                + (contextStr ? contextStr + '\n' : '')
                + 'User: ' + userText;
            const url = `https://text.pollinations.ai/${encodeURIComponent(prompt)}?model=openai&json=true&system=${encodeURIComponent(AI_SYSTEM_PROMPT)}`;
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 25000);
            const res = await fetch(url, { signal: ctrl.signal });
            clearTimeout(timer);
            if (res.ok) {
                const data = await res.json();
                if (data && data.content) {
                    const content = data.content.trim().replace(/^["']+|["']+$/g, '');
                    if (!isExplicit(content)) reply = content;
                }
            }
        } catch (_) { }

        // 2) Jika permintaan pencarian web dan AI gagal, tampilkan langsung hasil web
        if (!reply && searchQuery) {
            const info = await searchWikipedia(searchQuery);
            if (info) reply = info.text;
        }

        // 3) Fallback ke knowledge bot lokal
        if (!reply) reply = localReply(userText);

        // 4) Untuk topik yang tidak dikenal, tarik langsung dari web
        if (!reply) {
            const info = await searchWikipedia(userText);
            if (info) reply = info.text;
        }

        // 5) Penutup
        if (!reply) reply = 'Maaf, saya belum menemukan jawabannya. Coba tanyakan hal lain (misal "cari fiber optik") atau hubungi tim kami via WhatsApp 0812-6666-4755 untuk info lebih lanjut.';

        setTyping(false);
        if (reply) {
            addChatMessage('bot', reply);
            chatHistory.push({ role: 'assistant', text: reply });
        }
    }

    if (chatForm) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = (chatInput && chatInput.value.trim()) || '';
            if (!text || chatBusy) return;
            chatInput.value = '';
            addChatMessage('user', text);
            chatHistory.push({ role: 'user', text });
            chatBusy = true;
            askAI(text).finally(() => { chatBusy = false; if (chatInput) chatInput.focus(); });
        });
    }

    // Toggle open/close freely via navbar button
    if (chatToggleBtn) {
        chatToggleBtn.addEventListener('click', () => {
            if (chatDrawer && chatDrawer.classList.contains('open')) closeChat();
            else openChat();
        });
    }
    if (chatCloseBtn) chatCloseBtn.addEventListener('click', closeChat);
    if (chatBackdrop) chatBackdrop.addEventListener('click', closeChat);

    if (chatMessages) {
        addChatMessage('bot', 'Halo! Saya TJKT AI Asisten, virtual assistant dari TJKT Smart Network. Saya punya pengetahuan luas seputar jaringan dan bisa menarik informasi tambahan dari web — cukup tanya "apa itu ...". Ada yang bisa saya bantu?');
    }

    /* ==========================================================================
       KALKULATOR ESTIMASI BIAYA JASA (index.html)
       ========================================================================== */
    const calcService = document.getElementById('calc-service');
    const calcSlider = document.getElementById('calc-node-slider');
    const calcNodeLabel = document.getElementById('calc-node-label');
    const calcTotal = document.getElementById('calc-total');
    const calcBtn = document.getElementById('calc-submit-btn');

    // Kalkulator khusus JASA: harga dasar jenis jasa + biaya jasa per node (tanpa barang)
    function calcProjectPrice() {
        if (!calcSlider || !calcTotal) return 0;
        const nodes = parseInt(calcSlider.value);
        if (calcNodeLabel) calcNodeLabel.textContent = `${nodes} Node`;
        const base = parseInt(calcService ? calcService.value : 0) || 0;
        const total = base + nodes * 30000;
        calcTotal.textContent = `Rp ${total.toLocaleString('id-ID')}`;
        return total;
    }

    if (calcService && calcSlider) {
        calcSlider.addEventListener('input', calcProjectPrice);
        calcService.addEventListener('change', calcProjectPrice);
        calcProjectPrice();
    }

    if (calcBtn) {
        calcBtn.addEventListener('click', () => {
            const total = calcProjectPrice();
            const serviceName = calcService.options[calcService.selectedIndex].text;
            const nodes = calcSlider.value;
            const msg = `Halo TJKT Smart Network, saya tertarik dengan layanan: ${serviceName}.\n\nEstimasi Biaya Jasa:\n- Jumlah Node: ${nodes}\n- Estimasi Jasa: Rp ${total.toLocaleString('id-ID')} (belum termasuk barang)\n\nMohon jadwalkan survei lokasi untuk penawaran resmi. Terima kasih!`;
            window.open(`https://wa.me/628126664755?text=${encodeURIComponent(msg)}`, '_blank');
        });
    }

    /* ==========================================================================
       PAKET HARGA DINAMIS (index.html) — pricing per package (slider node)
       ========================================================================== */
    const pkgSlider = document.getElementById('pkg-node-slider');
    const pkgNodeLabel = document.getElementById('pkg-node-label');
    const pkgCards = document.querySelectorAll('.pricing-card');

    function updatePackagePricing() {
        if (!pkgSlider) return;
        const nodes = parseInt(pkgSlider.value);
        if (pkgNodeLabel) pkgNodeLabel.textContent = `${nodes} Node`;
        pkgCards.forEach(card => {
            const base = parseInt(card.dataset.pkgBase) || 0;
            const perNode = parseInt(card.dataset.pkgNode) || 0;
            const hw = parseInt(card.dataset.pkgHw) || 0;
            const hwPerNode = parseInt(card.dataset.pkgHwnode) || 0;
            const jasa = base + nodes * perNode;
            const barang = hw + nodes * hwPerNode;
            const total = jasa + barang;
            const totalEl = card.querySelector('[data-pkg-total]');
            const jasaEl = card.querySelector('[data-pkg-jasa]');
            const barangEl = card.querySelector('[data-pkg-barang]');
            if (totalEl) totalEl.textContent = total.toLocaleString('id-ID');
            if (jasaEl) jasaEl.textContent = jasa.toLocaleString('id-ID');
            if (barangEl) barangEl.textContent = barang.toLocaleString('id-ID');
        });
    }

    if (pkgSlider) {
        pkgSlider.addEventListener('input', updatePackagePricing);
        updatePackagePricing();
    }

    /* ==========================================================================
       THREAT MAP NODE TOOLTIP
       ========================================================================== */
    const tooltipCard = document.getElementById('map-tooltip');
    const tooltipLoc = document.getElementById('tooltip-location');
    const tooltipBadge = document.getElementById('tooltip-badge');
    const tooltipAttack = document.getElementById('tooltip-attack');
    const mapWrapper = document.querySelector('.world-map-wrapper');

    if (tooltipCard && tooltipLoc && tooltipBadge && tooltipAttack && mapWrapper) {
        const nodes = document.querySelectorAll('.map-node-group');
        nodes.forEach((node) => {
            let hideTimer = null;
            node.addEventListener('mouseenter', () => {
                if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
                tooltipLoc.textContent = node.getAttribute('data-location') || 'Location';
                tooltipBadge.textContent = node.getAttribute('data-status') || 'Active';
                tooltipAttack.textContent = node.getAttribute('data-attack') || 'Monitoring';
                const x = parseFloat(node.getAttribute('data-x')) || 0;
                const y = parseFloat(node.getAttribute('data-y')) || 0;
                tooltipCard.style.left = (x / 1000) * 100 + '%';
                tooltipCard.style.top = (y / 500) * 100 + '%';
                tooltipCard.style.display = 'block';
                tooltipCard.style.opacity = '1';
            });
            node.addEventListener('mouseleave', () => {
                hideTimer = setTimeout(() => {
                    tooltipCard.style.opacity = '0';
                    setTimeout(() => { tooltipCard.style.display = 'none'; }, 200);
                }, 120);
            });
        });
    }

    /* ==========================================================================
       23. CURSOR-FOLLOWING BACKGROUND TILE HIGHLIGHT
       ========================================================================== */
    const bgTile = document.getElementById('bg-tile-highlight');
    if (bgTile) {
        const TILE = 50;
        let currentCol = -1;
        let currentRow = -1;
        const ghostPool = [];

        function spawnGhost(col, row) {
            if (col < 0 || row < 0) return;
            let g = ghostPool.pop();
            if (!g) {
                g = document.createElement('div');
                g.className = 'bg-tile-ghost';
                document.body.appendChild(g);
            }
            g.style.left = col * TILE + 'px';
            g.style.top = row * TILE + 'px';
            g.style.animation = 'none';
            void g.offsetWidth;
            g.style.animation = '';
            window.setTimeout(() => { ghostPool.push(g); }, 950);
        }

        window.addEventListener('pointermove', (e) => {
            const col = Math.floor(e.clientX / TILE);
            const row = Math.floor(e.clientY / TILE);
            if (col !== currentCol || row !== currentRow) {
                spawnGhost(currentCol, currentRow);
                currentCol = col;
                currentRow = row;
                bgTile.style.left = col * TILE + 'px';
                bgTile.style.top = row * TILE + 'px';
            }
            bgTile.style.opacity = '1';
        });
        window.addEventListener('pointerout', () => {
            spawnGhost(currentCol, currentRow);
            currentCol = -1;
            currentRow = -1;
            bgTile.style.opacity = '0';
        });
        document.addEventListener('mouseleave', () => {
            spawnGhost(currentCol, currentRow);
            bgTile.style.opacity = '0';
        });
    }

});
