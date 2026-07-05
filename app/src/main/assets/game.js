/* ========================================================
   ROCKET BUILDER — Core Game Logic
   Educational 3D Rocket Builder for Class 3 & 4
   ======================================================== */

// ===================== VOCABULARY DATA =====================
const VOCABULARY = {
    easy: [
        { word: "MOON", meaning: "The natural satellite of the Earth" },
        { word: "SUN", meaning: "The star around which the earth orbits" },
        { word: "STAR", meaning: "A big ball of hot gas that shines in the night sky" },
        { word: "SKY", meaning: "The region of the atmosphere and outer space seen from the earth" },
        { word: "HEAT", meaning: "The quality of being hot; high temperature" },
        { word: "GAS", meaning: "An air-like fluid substance" },
        { word: "ROCK", meaning: "The solid mineral material forming part of the surface of the earth" },
        { word: "ICE", meaning: "Frozen water" },
        { word: "AIR", meaning: "The invisible gaseous substance surrounding the earth" },
        { word: "ORBIT", meaning: "The path an object takes around a star or planet" }
    ],
    medium: [
        { word: "PLANET", meaning: "A large round object in space that moves around a star" },
        { word: "GRAVITY", meaning: "The force that pulls things towards the ground" },
        { word: "LAUNCH", meaning: "To send a rocket up into space" },
        { word: "ENGINE", meaning: "A machine that makes things move" },
        { word: "THRUST", meaning: "The push that moves a rocket forward" },
        { word: "METEOR", meaning: "A rock from space that burns brightly in the sky" },
        { word: "CRATER", meaning: "A large hole on the surface of a moon or planet" },
        { word: "COMET", meaning: "An icy object with a bright tail that orbits the sun" },
        { word: "SOLAR", meaning: "Related to the sun" },
        { word: "LUNAR", meaning: "Related to the moon" }
    ],
    hard: [
        { word: "GALAXY", meaning: "A huge group of stars, gas, and dust in space" },
        { word: "VOYAGE", meaning: "A long journey, especially by ship or spacecraft" },
        { word: "ROCKET", meaning: "A vehicle that flies into space using burning fuel" },
        { word: "SPACE", meaning: "The area beyond Earth where stars and planets exist" },
        { word: "ASTRONAUT", meaning: "A person who travels in a spacecraft" },
        { word: "TELESCOPE", meaning: "A tool used to see faraway objects in space" },
        { word: "SATELLITE", meaning: "An object that moves around a planet" },
        { word: "ATMOSPHERE", meaning: "The envelope of gases surrounding the earth or another planet" },
        { word: "PLASMA", meaning: "A state of matter consisting of free electrons and ions" },
        { word: "FUSION", meaning: "The process or result of joining two or more things together to form a single entity" }
    ],
    expert: [
        { word: "ANTIMATTER", meaning: "Molecules formed by atoms consisting of antiprotons, antineutrons, and positrons" },
        { word: "NEBULA", meaning: "A giant cloud of dust and gas in space" },
        { word: "INTERSTELLAR", meaning: "Occurring or situated between stars" },
        { word: "SUPERNOVA", meaning: "A star that suddenly increases greatly in brightness because of a catastrophic explosion" },
        { word: "BLACKHOLE", meaning: "A region of space having a gravitational field so intense that no matter or radiation can escape" },
        { word: "WORMHOLE", meaning: "A hypothetical connection between widely separated regions of space-time" }
    ],
    master: [
        { word: "SINGULARITY", meaning: "A point at which a function takes an infinite value, especially in space-time" },
        { word: "QUANTUM", meaning: "A discrete quantity of energy proportional in magnitude to the frequency of the radiation it represents" },
        { word: "INTERGALACTIC", meaning: "Relating to, situated in, or traveling between galaxies" },
        { word: "MULTIVERSE", meaning: "An infinite realm of being or potential being of which the universe is regarded as a part or instance" }
    ]
};

// ===================== MISSION DATA =====================
const MISSIONS = [
    { id: 1, name: "The Moon", difficulty: "easy", bg: 0x222233 },
    { id: 2, name: "Mercury", difficulty: "easy", bg: 0x332222 },
    { id: 3, name: "Venus", difficulty: "easy", bg: 0x443311 },
    { id: 4, name: "Mars", difficulty: "medium", bg: 0x551111 },
    { id: 5, name: "Jupiter", difficulty: "medium", bg: 0x664422 },
    { id: 6, name: "Saturn", difficulty: "medium", bg: 0x554422 },
    { id: 7, name: "Uranus", difficulty: "medium", bg: 0x114455 },
    { id: 8, name: "Neptune", difficulty: "medium", bg: 0x112255 },
    { id: 9, name: "Pluto", difficulty: "hard", bg: 0x221133 },
    { id: 10, name: "Alpha Centauri", difficulty: "hard", bg: 0x441144 },
    { id: 11, name: "Sirius", difficulty: "hard", bg: 0x111155 },
    { id: 12, name: "Orion Nebula", difficulty: "expert", bg: 0x661133 },
    { id: 13, name: "Andromeda Galaxy", difficulty: "expert", bg: 0x330044 },
    { id: 14, name: "Edge of the Universe", difficulty: "master", bg: 0x000000 }
];

// Base parts structure
const ROCKET_PARTS_BASE = [
    { id: "fins", name: "Fins", icon: "🔻", eduTitle: "Fins", eduText: "Fins keep the rocket stable so it flies straight!", eduIcon: "🎯", color: 0xe17055 },
    { id: "engine", name: "Engine", icon: "⚙️", eduTitle: "Engine", eduText: "The engine provides the THRUST to push the rocket up!", eduIcon: "🔬", color: 0x636e72 },
    { id: "fuel_tank", name: "Fuel Tank", icon: "⛽", eduTitle: "Fuel Tank", eduText: "Stores the fuel needed for the journey.", eduIcon: "🔥", color: 0x6c5ce7 },
    { id: "payload", name: "Payload Bay", icon: "📦", eduTitle: "Payload Bay", eduText: "Carries satellites, rovers, or astronauts.", eduIcon: "🛰️", color: 0x00cec9 },
    { id: "nose_cone", name: "Nose Cone", icon: "🔺", eduTitle: "Nose Cone", eduText: "Cuts through the air making the rocket aerodynamic.", eduIcon: "💨", color: 0xfdcb6e }
];

// ===================== GAME STATE =====================
const Game = {
    username: "Astronaut",
    currentScreen: "welcome",
    unlockedMissionId: 1, // Progress starts at 1
    currentMissionId: 1,  // The mission we are currently playing
    earnedParts: [],      // array of part ids for current mission
    assembledParts: [],   // array of part ids (user tapped to assemble)
    vocabTimer: null,
    vocabTimeLeft: 5,
    currentWord: null,
    currentPartIndex: 0,  // which part are we earning next
    wordsUsed: [],
    rocketScene: null,    // Three.js scene for assembly
    launchScene: null,    // Three.js scene for launch

    // ===================== LOGIN =====================
    login() {
        const input = document.getElementById('username-input').value.trim();
        if (input !== "") {
            this.username = input;
            localStorage.setItem('rocket_builder_username', this.username);
        }
        this.showMap();
    },

    // ===================== LOAD DATA =====================
    loadData() {
        const savedName = localStorage.getItem('rocket_builder_username');
        if (savedName) {
            this.username = savedName;
            document.getElementById('username-input').value = savedName;
        }

        const savedProgress = localStorage.getItem('rocket_builder_progress');
        if (savedProgress) {
            this.unlockedMissionId = parseInt(savedProgress, 10);
        }
    },

    saveProgress() {
        localStorage.setItem('rocket_builder_progress', this.unlockedMissionId);
    },

    // ===================== SCREEN NAVIGATION =====================
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById('screen-' + screenId).classList.add('active');
        this.currentScreen = screenId;
    },

    // ===================== MAP SCREEN =====================
    showMap() {
        document.getElementById('map-commander-name').textContent = `Commander ${this.username}'s Cosmic Map`;
        const mapList = document.getElementById('map-list');
        mapList.innerHTML = '';
        
        MISSIONS.forEach(mission => {
            const item = document.createElement('div');
            item.className = 'map-item';
            
            const isUnlocked = mission.id <= this.unlockedMissionId;
            const isCompleted = mission.id < this.unlockedMissionId;
            const isCurrent = mission.id === this.unlockedMissionId;

            if (!isUnlocked) {
                item.classList.add('locked');
            } else if (isCurrent) {
                item.classList.add('current');
            } else if (isCompleted) {
                item.classList.add('completed');
            }

            let statusIcon = isUnlocked ? '🚀' : '🔒';
            if (isCompleted) statusIcon = '✅';

            item.innerHTML = `
                <div class="map-item-info">
                    <span class="map-item-title">Stage ${mission.id}: ${mission.name}</span>
                    <span class="map-item-subtitle">Difficulty: ${mission.difficulty.toUpperCase()}</span>
                </div>
                <div class="map-item-status">${statusIcon}</div>
            `;

            if (isUnlocked) {
                item.onclick = () => this.startMission(mission.id);
            }
            
            mapList.appendChild(item);
        });

        this.showScreen('map');
    },

    // ===================== START MISSION =====================
    startMission(missionId) {
        this.currentMissionId = missionId;
        const mission = MISSIONS.find(m => m.id === missionId);
        document.getElementById('assembly-mission-title').textContent = `Mission: ${mission.name}`;

        this.earnedParts = [];
        this.assembledParts = [];
        this.currentPartIndex = 0;
        this.wordsUsed = [];
        this.showScreen('assembly');
        this.initAssemblyScene();
        this.updateAssemblyUI();
    },

    // ===================== VOCABULARY CHALLENGE =====================
    goToVocab() {
        if (this.currentPartIndex >= ROCKET_PARTS_BASE.length) return;

        const part = ROCKET_PARTS_BASE[this.currentPartIndex];
        document.getElementById('vocab-part-label').textContent = 'Earn: ' + part.name;

        const mission = MISSIONS.find(m => m.id === this.currentMissionId);
        const difficulty = mission.difficulty;
        const poolVocab = VOCABULARY[difficulty];

        // Pick a random word not yet used in this mission
        const available = poolVocab.filter(w => !this.wordsUsed.includes(w.word));
        if (available.length === 0) this.wordsUsed = []; // reset if all used
        const pool = available.length > 0 ? available : poolVocab;
        
        this.currentWord = pool[Math.floor(Math.random() * pool.length)];
        this.wordsUsed.push(this.currentWord.word);

        // Show word
        document.getElementById('vocab-word').textContent = this.currentWord.word;
        document.getElementById('vocab-meaning').textContent = this.currentWord.meaning;
        document.getElementById('vocab-instruction').textContent = 'Remember this word!';
        document.getElementById('vocab-word-display').classList.remove('hidden');
        document.getElementById('vocab-meaning').classList.remove('hidden');
        document.getElementById('vocab-input-area').classList.add('hidden');
        document.getElementById('vocab-feedback').classList.add('hidden');
        document.getElementById('vocab-input').value = '';

        this.showScreen('vocab');
        this.startVocabTimer();
    },

    startVocabTimer() {
        this.vocabTimeLeft = 5; // Reduced to 5 seconds
        const timerText = document.getElementById('timer-text');
        const timerCircle = document.getElementById('timer-circle');
        const circumference = 2 * Math.PI * 45; // r=45

        timerText.textContent = this.vocabTimeLeft;
        timerCircle.style.strokeDashoffset = '0';
        timerCircle.classList.remove('warning', 'danger');

        clearInterval(this.vocabTimer);
        this.vocabTimer = setInterval(() => {
            this.vocabTimeLeft--;
            timerText.textContent = this.vocabTimeLeft;

            // Update circle
            const offset = circumference * (1 - this.vocabTimeLeft / 5);
            timerCircle.style.strokeDashoffset = offset;

            // Color changes
            if (this.vocabTimeLeft <= 1) {
                timerCircle.classList.add('danger');
                timerCircle.classList.remove('warning');
            } else if (this.vocabTimeLeft <= 3) {
                timerCircle.classList.add('warning');
            }

            if (this.vocabTimeLeft <= 0) {
                clearInterval(this.vocabTimer);
                this.hideWordAndPromptInput();
            }
        }, 1000);
    },

    hideWordAndPromptInput() {
        document.getElementById('vocab-word-display').classList.add('hidden');
        document.getElementById('vocab-meaning').classList.add('hidden');
        document.getElementById('vocab-instruction').textContent = 'Now type the word you saw!';
        document.getElementById('vocab-input-area').classList.remove('hidden');
        document.getElementById('vocab-input').focus();
    },

    submitWord() {
        const input = document.getElementById('vocab-input').value.trim().toUpperCase();
        const feedback = document.getElementById('vocab-feedback');
        feedback.classList.remove('hidden', 'correct', 'incorrect');

        if (input === this.currentWord.word) {
            // CORRECT!
            feedback.classList.add('correct');
            feedback.textContent = '✅ Correct! You earned the ' + ROCKET_PARTS_BASE[this.currentPartIndex].name + '!';
            this.earnedParts.push(ROCKET_PARTS_BASE[this.currentPartIndex].id);
            this.currentPartIndex++;

            setTimeout(() => {
                this.showScreen('assembly');
                this.updateAssemblyUI();
                this.updateRocket3D();
            }, 1500);
        } else {
            // INCORRECT
            feedback.classList.add('incorrect');
            feedback.textContent = '❌ Oops! The word was "' + this.currentWord.word + '". Try again!';
            setTimeout(() => {
                this.goToVocab(); // try again for the same part
            }, 2000);
        }
    },

    // ===================== ASSEMBLY SCREEN =====================
    updateAssemblyUI() {
        // Progress dots
        const progressContainer = document.getElementById('assembly-progress');
        progressContainer.innerHTML = '';
        ROCKET_PARTS_BASE.forEach(part => {
            const dot = document.createElement('div');
            dot.className = 'progress-dot';
            if (this.assembledParts.includes(part.id)) {
                dot.classList.add('assembled');
            } else if (this.earnedParts.includes(part.id)) {
                dot.classList.add('earned');
            }
            progressContainer.appendChild(dot);
        });

        // Parts panel
        const partsPanel = document.getElementById('parts-panel');
        partsPanel.innerHTML = '';
        ROCKET_PARTS_BASE.forEach(part => {
            const card = document.createElement('div');
            card.className = 'part-card';
            const isEarned = this.earnedParts.includes(part.id);
            const isAssembled = this.assembledParts.includes(part.id);

            if (isAssembled) {
                card.classList.add('assembled');
            } else if (isEarned) {
                card.classList.add('earned');
            } else {
                card.classList.add('locked');
            }

            card.innerHTML = `
                <span class="part-card-icon">${part.icon}</span>
                <span class="part-card-name">${part.name}</span>
            `;

            if (isEarned && !isAssembled) {
                card.onclick = () => this.assemblePart(part);
            } else if (isAssembled) {
                card.onclick = () => this.showInfoCard(part);
            }

            partsPanel.appendChild(card);
        });

        // Earn button
        const earnBtn = document.getElementById('btn-earn-part');
        if (this.currentPartIndex >= ROCKET_PARTS_BASE.length) {
            earnBtn.classList.add('disabled');
            earnBtn.textContent = '✅ All Parts Earned!';
        } else {
            earnBtn.classList.remove('disabled');
            earnBtn.textContent = '📝 Earn: ' + ROCKET_PARTS_BASE[this.currentPartIndex].name;
        }

        // Launch button
        const launchBtn = document.getElementById('btn-launch');
        if (this.assembledParts.length === ROCKET_PARTS_BASE.length) {
            launchBtn.classList.remove('disabled');
        } else {
            launchBtn.classList.add('disabled');
        }
    },

    assemblePart(part) {
        if (!this.earnedParts.includes(part.id) || this.assembledParts.includes(part.id)) return;
        this.assembledParts.push(part.id);
        
        // Custom text based on mission tier
        const mission = MISSIONS.find(m => m.id === this.currentMissionId);
        let tierPrefix = "Basic";
        if (mission.id > 3) tierPrefix = "Advanced";
        if (mission.id > 6) tierPrefix = "Nuclear";
        if (mission.id > 9) tierPrefix = "Antimatter";
        if (mission.id > 12) tierPrefix = "Quantum";

        document.getElementById('info-card-title').textContent = `${tierPrefix} ${part.eduTitle}`;
        document.getElementById('info-card-text').textContent = part.eduText;
        document.getElementById('info-card-icon').textContent = part.eduIcon;
        document.getElementById('info-card').classList.remove('hidden');

        this.updateAssemblyUI();
        this.updateRocket3D();
    },

    showInfoCard(part) {
        const mission = MISSIONS.find(m => m.id === this.currentMissionId);
        let tierPrefix = "Basic";
        if (mission.id > 3) tierPrefix = "Advanced";
        if (mission.id > 6) tierPrefix = "Nuclear";
        if (mission.id > 9) tierPrefix = "Antimatter";
        if (mission.id > 12) tierPrefix = "Quantum";

        document.getElementById('info-card-title').textContent = `${tierPrefix} ${part.eduTitle}`;
        document.getElementById('info-card-text').textContent = part.eduText;
        document.getElementById('info-card-icon').textContent = part.eduIcon;
        document.getElementById('info-card').classList.remove('hidden');
    },

    closeInfoCard() {
        document.getElementById('info-card').classList.add('hidden');
    },

    // ===================== 3D ASSEMBLY SCENE =====================
    initAssemblyScene() {
        const canvas = document.getElementById('rocket-canvas');
        const container = document.getElementById('rocket-viewport');

        if (this.rocketScene) {
            this.rocketScene.renderer.dispose();
        }

        const width = container.clientWidth;
        const height = container.clientHeight;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x0b0e2d);

        // Add subtle stars to background
        const starsGeometry = new THREE.BufferGeometry();
        const starPositions = [];
        for (let i = 0; i < 500; i++) {
            starPositions.push(
                (Math.random() - 0.5) * 100,
                (Math.random() - 0.5) * 100,
                (Math.random() - 0.5) * 100
            );
        }
        starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
        const starsMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.15, transparent: true, opacity: 0.8 });
        scene.add(new THREE.Points(starsGeometry, starsMaterial));

        const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
        camera.position.set(0, 2, 10);
        camera.lookAt(0, 1, 0);

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Lighting
        const ambientLight = new THREE.AmbientLight(0x6060a0, 0.6);
        scene.add(ambientLight);
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0);
        directionalLight.position.set(5, 10, 7);
        scene.add(directionalLight);
        const pointLight = new THREE.PointLight(0x00cec9, 0.8, 20);
        pointLight.position.set(-3, 5, 5);
        scene.add(pointLight);

        // Platform
        const platformGeo = new THREE.CylinderGeometry(2.5, 2.5, 0.2, 32);
        const platformMat = new THREE.MeshStandardMaterial({
            color: 0x2d3436,
            metalness: 0.6,
            roughness: 0.4,
        });
        const platform = new THREE.Mesh(platformGeo, platformMat);
        platform.position.y = -1.5;
        scene.add(platform);

        // Rocket group
        const rocketGroup = new THREE.Group();
        rocketGroup.position.y = -1.3;
        scene.add(rocketGroup);

        this.rocketScene = { scene, camera, renderer, rocketGroup, canvas, container };

        // Animation loop
        const animate = () => {
            if (!this.rocketScene || this.currentScreen === 'launch') return;
            requestAnimationFrame(animate);
            rocketGroup.rotation.y += 0.005;
            renderer.render(scene, camera);
        };
        animate();

        // Handle resize
        const onResize = () => {
            if (!this.rocketScene) return;
            const w = container.clientWidth;
            const h = container.clientHeight;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        };
        window.addEventListener('resize', onResize);

        this.updateRocket3D();
    },

    updateRocket3D() {
        if (!this.rocketScene) return;
        const { rocketGroup } = this.rocketScene;

        // Clear existing children
        while (rocketGroup.children.length > 0) {
            rocketGroup.remove(rocketGroup.children[0]);
        }

        const assembled = this.assembledParts;
        const earned = this.earnedParts;
        
        // Colors slightly change based on tier
        const mId = this.currentMissionId;
        const hueShift = (mId * 20) % 360;

        // Build parts from bottom to top
        // Fins (y: 0 to 0.5)
        if (assembled.includes('fins') || earned.includes('fins')) {
            const isAssembled = assembled.includes('fins');
            const finMaterial = new THREE.MeshStandardMaterial({
                color: isAssembled ? new THREE.Color(`hsl(${hueShift}, 80%, 50%)`) : 0x555577,
                transparent: !isAssembled,
                opacity: isAssembled ? 1 : 0.4,
                metalness: 0.3 + (mId*0.03),
                roughness: 0.6 - (mId*0.03),
            });
            for (let i = 0; i < 4; i++) {
                const finShape = new THREE.Shape();
                finShape.moveTo(0, 0);
                finShape.lineTo(0.8 + (mId*0.02), 0);
                finShape.lineTo(0, 1.2 + (mId*0.05));
                finShape.closePath();
                const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.08, bevelEnabled: false });
                const fin = new THREE.Mesh(finGeo, finMaterial);
                fin.rotation.y = (Math.PI / 2) * i;
                fin.position.y = 0;
                fin.position.x = Math.sin((Math.PI / 2) * i) * (0.5 + mId*0.01);
                fin.position.z = Math.cos((Math.PI / 2) * i) * (0.5 + mId*0.01);
                rocketGroup.add(fin);
            }
        }

        // Engine (y: 0.3 to 1.2)
        if (assembled.includes('engine') || earned.includes('engine')) {
            const isAssembled = assembled.includes('engine');
            const engineGeo = new THREE.CylinderGeometry(0.55 + (mId*0.01), 0.7 + (mId*0.02), 0.9, 16);
            const engineMat = new THREE.MeshStandardMaterial({
                color: isAssembled ? 0x636e72 : 0x555577,
                transparent: !isAssembled,
                opacity: isAssembled ? 1 : 0.4,
                metalness: 0.7,
                roughness: 0.3,
            });
            const engine = new THREE.Mesh(engineGeo, engineMat);
            engine.position.y = 0.75;
            rocketGroup.add(engine);

            // Nozzle
            const nozzleGeo = new THREE.CylinderGeometry(0.3, 0.5 + (mId*0.01), 0.4, 16);
            const nozzleMat = new THREE.MeshStandardMaterial({
                color: isAssembled ? 0x2d3436 : 0x444466,
                transparent: !isAssembled,
                opacity: isAssembled ? 1 : 0.4,
                metalness: 0.8,
                roughness: 0.2,
            });
            const nozzle = new THREE.Mesh(nozzleGeo, nozzleMat);
            nozzle.position.y = 0.15;
            rocketGroup.add(nozzle);
        }

        // Fuel Tank (y: 1.2 to 3.2)
        if (assembled.includes('fuel_tank') || earned.includes('fuel_tank')) {
            const isAssembled = assembled.includes('fuel_tank');
            const tankGeo = new THREE.CylinderGeometry(0.6 + (mId*0.01), 0.55 + (mId*0.01), 2.0 + (mId*0.05), 16);
            const tankMat = new THREE.MeshStandardMaterial({
                color: isAssembled ? new THREE.Color(`hsl(${hueShift + 20}, 70%, 60%)`) : 0x555577,
                transparent: !isAssembled,
                opacity: isAssembled ? 1 : 0.4,
                metalness: 0.4 + (mId*0.04),
                roughness: 0.5,
            });
            const tank = new THREE.Mesh(tankGeo, tankMat);
            tank.position.y = 2.2 + (mId*0.025);
            rocketGroup.add(tank);
        }

        // Payload Bay (y: 3.2 to 4.2)
        if (assembled.includes('payload') || earned.includes('payload')) {
            const isAssembled = assembled.includes('payload');
            const payloadGeo = new THREE.CylinderGeometry(0.55 + (mId*0.01), 0.6 + (mId*0.01), 1.0, 16);
            const payloadMat = new THREE.MeshStandardMaterial({
                color: isAssembled ? new THREE.Color(`hsl(${hueShift + 60}, 80%, 50%)`) : 0x555577,
                transparent: !isAssembled,
                opacity: isAssembled ? 1 : 0.4,
                metalness: 0.3,
                roughness: 0.5,
            });
            const payload = new THREE.Mesh(payloadGeo, payloadMat);
            payload.position.y = 3.7 + (mId*0.05);
            rocketGroup.add(payload);
        }

        // Nose Cone (y: 4.2 to 5.5)
        if (assembled.includes('nose_cone') || earned.includes('nose_cone')) {
            const isAssembled = assembled.includes('nose_cone');
            const coneGeo = new THREE.ConeGeometry(0.55 + (mId*0.01), 1.5 + (mId*0.05), 16);
            const coneMat = new THREE.MeshStandardMaterial({
                color: isAssembled ? new THREE.Color(`hsl(${hueShift + 120}, 90%, 60%)`) : 0x555577,
                transparent: !isAssembled,
                opacity: isAssembled ? 1 : 0.4,
                metalness: 0.4,
                roughness: 0.4,
            });
            const cone = new THREE.Mesh(coneGeo, coneMat);
            cone.position.y = 4.95 + (mId*0.075);
            rocketGroup.add(cone);
        }
    },

    // ===================== LAUNCH SIMULATION =====================
    launchRocket() {
        if (this.assembledParts.length !== ROCKET_PARTS_BASE.length) return;
        this.showScreen('launch');
        this.runCountdown();
    },

    runCountdown() {
        const overlay = document.getElementById('launch-overlay');
        const countdownEl = document.getElementById('launch-countdown');
        const result = document.getElementById('launch-result');

        overlay.classList.remove('hidden');
        result.classList.add('hidden');

        let count = 3;
        countdownEl.textContent = count;

        const interval = setInterval(() => {
            count--;
            if (count > 0) {
                countdownEl.textContent = count;
            } else if (count === 0) {
                countdownEl.textContent = 'LAUNCH!';
                countdownEl.style.fontSize = '3rem';
            } else {
                clearInterval(interval);
                countdownEl.style.fontSize = '';
                overlay.classList.add('hidden');
                this.runLaunchSimulation();
            }
        }, 1000);
    },

    runLaunchSimulation() {
        const canvas = document.getElementById('launch-canvas');
        const container = document.getElementById('launch-viewport');
        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;

        const scene = new THREE.Scene();
        
        // Base color starts normal
        scene.background = new THREE.Color(0x0b0e2d);

        // Stars
        const starsGeo = new THREE.BufferGeometry();
        const sp = [];
        for (let i = 0; i < 1000; i++) {
            sp.push((Math.random() - 0.5) * 200, (Math.random() - 0.5) * 200, (Math.random() - 0.5) * 200);
        }
        starsGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
        const starsMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.2 });
        const stars = new THREE.Points(starsGeo, starsMat);
        scene.add(stars);

        const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
        camera.position.set(3, 2, 8);
        camera.lookAt(0, 3, 0);

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Lights
        scene.add(new THREE.AmbientLight(0x6060a0, 0.6));
        const dl = new THREE.DirectionalLight(0xffffff, 1.0);
        dl.position.set(5, 10, 7);
        scene.add(dl);

        // We clone the rocket from the assembly scene
        const rocketGroup = this.rocketScene.rocketGroup.clone();
        rocketGroup.position.set(0, 0, 0);
        scene.add(rocketGroup);

        // Flame particle system
        const flameParticles = new THREE.BufferGeometry();
        const flameCount = 200 + (this.currentMissionId * 20); // More thrust for higher levels
        const flamePositions = new Float32Array(flameCount * 3);
        const flameSpeeds = new Float32Array(flameCount);
        for (let i = 0; i < flameCount; i++) {
            flamePositions[i * 3] = (Math.random() - 0.5) * 0.6;
            flamePositions[i * 3 + 1] = -Math.random() * 2;
            flamePositions[i * 3 + 2] = (Math.random() - 0.5) * 0.6;
            flameSpeeds[i] = 0.05 + Math.random() * 0.15 + (this.currentMissionId * 0.01);
        }
        flameParticles.setAttribute('position', new THREE.Float32BufferAttribute(flamePositions, 3));
        const flameMat = new THREE.PointsMaterial({
            color: 0xff6b35,
            size: 0.15 + (this.currentMissionId * 0.01),
            transparent: true,
            opacity: 0.8,
        });
        const flames = new THREE.Points(flameParticles, flameMat);
        flames.position.y = 0.15;
        rocketGroup.add(flames);

        // Launch animation
        let launchTime = 0;
        const launchDuration = 5; // seconds
        let launched = false;
        
        const mission = MISSIONS.find(m => m.id === this.currentMissionId);
        const targetColor = new THREE.Color(mission.bg);
        const startColor = new THREE.Color(0x0b0e2d);

        const animateLaunch = () => {
            if (launched) return;
            requestAnimationFrame(animateLaunch);

            launchTime += 0.016; // ~60fps
            const t = Math.min(launchTime / launchDuration, 1);

            // Rocket rises with acceleration
            const easeIn = t * t * t;
            rocketGroup.position.y = easeIn * 80; // Go higher

            // Camera follows a bit
            camera.position.y = 2 + easeIn * 20;
            camera.lookAt(0, rocketGroup.position.y + 3, 0);

            // Stars scroll faster for higher levels
            stars.position.y = easeIn * (30 + this.currentMissionId * 5);

            // Animate flame particles
            const positions = flameParticles.attributes.position.array;
            for (let i = 0; i < flameCount; i++) {
                positions[i * 3 + 1] -= flameSpeeds[i];
                if (positions[i * 3 + 1] < -3) {
                    positions[i * 3] = (Math.random() - 0.5) * 0.6;
                    positions[i * 3 + 1] = 0;
                    positions[i * 3 + 2] = (Math.random() - 0.5) * 0.6;
                }
            }
            flameParticles.attributes.position.needsUpdate = true;

            // Slight rotation
            rocketGroup.rotation.y += 0.01;

            // Transition background color to the mission's space color
            scene.background.lerpColors(startColor, targetColor, easeIn);

            renderer.render(scene, camera);

            if (t >= 1) {
                launched = true;
                renderer.dispose();
                this.showLaunchResult(true);
            }
        };

        animateLaunch();
    },

    showLaunchResult(success) {
        const result = document.getElementById('launch-result');
        result.classList.remove('hidden');

        if (success) {
            document.getElementById('launch-result-icon').textContent = '🌟';
            document.getElementById('launch-result-title').textContent = 'Mission Complete!';
            document.getElementById('launch-result-text').textContent = `You successfully arrived at ${MISSIONS.find(m => m.id === this.currentMissionId).name}!`;
            
            // Unlock next mission if we just beat the highest unlocked
            if (this.currentMissionId === this.unlockedMissionId && this.unlockedMissionId < MISSIONS.length) {
                this.unlockedMissionId++;
                this.saveProgress();
            }
            
        } else {
            document.getElementById('launch-result-icon').textContent = '💥';
            document.getElementById('launch-result-title').textContent = 'Oops!';
            document.getElementById('launch-result-text').textContent = 'Something went wrong. Try again!';
        }
    },
};

// ===================== KEYBOARD SUPPORT =====================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && Game.currentScreen === 'vocab') {
        const inputArea = document.getElementById('vocab-input-area');
        if (!inputArea.classList.contains('hidden')) {
            Game.submitWord();
        }
    }
});

// ===================== INIT =====================
window.onload = () => {
    Game.loadData();
};
