import * as THREE from 'three';

// ========================================
// Page elements and libraries
// ========================================

const container = document.querySelector('#scene-container');
const canvas = document.querySelector('#three-canvas');

if (!container || !canvas) {
    throw new Error('Three.js canvas or container not found.');
}

const gsap = window.gsap;

if (!gsap) {
    throw new Error('GSAP failed to load.');
}


// ========================================
// VALENTINE PERSONALIZATION
// ========================================

const VALENTINE_CONFIG = {

    recipientName: "Sarah",

    messageLines: [
        "Every moment with you",
        "is a beautiful memory.",
        "You make life brighter."
    ],

    signature: "Forever yours ❤️"

};

// ========================================
// Scene setup
// ========================================

const scene = new THREE.Scene();

// ========================================
// Camera setup
// ========================================

const camera = new THREE.PerspectiveCamera(
    45,                              // Field of view
    container.clientWidth / container.clientHeight,
    0.1,                             // Near clipping plane
    100                              // Far clipping plane
);

camera.position.set(0, 0, 6);

// ========================================
// Renderer setup
// ========================================

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderer.outputColorSpace = THREE.SRGBColorSpace;

renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;

renderer.setSize(
    container.clientWidth,
    container.clientHeight,
    false
);

// ========================================
// Scene lighting
// ========================================

// Soft general lighting
const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.5
);

scene.add(ambientLight);

// Pink point light
const pinkLight = new THREE.PointLight(
    0xff4f91,
    30,
    15
);

pinkLight.position.set(-3, 2, 4);

scene.add(pinkLight);

// White directional light
const directionalLight = new THREE.DirectionalLight(
    0xffffff,
    3
);

directionalLight.position.set(3, 4, 5);

scene.add(directionalLight);

// ========================================
// Heart model
// ========================================

// Step 1: Define the heart shape

const heartShape = new THREE.Shape();

heartShape.moveTo(0, -0.95);

heartShape.bezierCurveTo(
    -0.35, -0.55,
    -1.15, 0.05,
    -1.15, 0.75
);

heartShape.bezierCurveTo(
    -1.15, 1.55,
    -0.2, 1.75,
    0, 1.05
);

heartShape.bezierCurveTo(
    0.2, 1.75,
    1.15, 1.55,
    1.15, 0.75
);

heartShape.bezierCurveTo(
    1.15, 0.05,
    0.35, -0.55,
    0, -0.95
);

// Step 2: Give the heart thickness

const heartGeometry = new THREE.ExtrudeGeometry(
    heartShape,
    {
        depth: 0.35,

        bevelEnabled: true,
        bevelSegments: 6,
        steps: 2,

        bevelSize: 0.06,
        bevelThickness: 0.08,

        curveSegments: 32
    }
);

// Center the geometry

heartGeometry.center();

// Step 3: Create a beautiful material

const heartMaterial = new THREE.MeshPhysicalMaterial({

    color: 0xff3d78,

    metalness: 0.12,
    roughness: 0.22,

    clearcoat: 1,
    clearcoatRoughness: 0.12,

    emissive: 0x650020,
    emissiveIntensity: 0.25

});

// Step 4: Create the heart mesh

const heart = new THREE.Mesh(
    heartGeometry,
    heartMaterial
);

heart.position.set(0, 0.5, 0.2);

scene.add(heart);

// ========================================
// Orbital ring
// ========================================

const ringGeometry = new THREE.TorusGeometry(
    1.5,     // Radius
    0.012,   // Tube thickness
    16,
    120
);

const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0xff9cbd,
    transparent: true,
    opacity: 0.55
});

const ring = new THREE.Mesh(
    ringGeometry,
    ringMaterial
);

ring.rotation.x = Math.PI / 3;

scene.add(ring);
ring.position.z = -0.45;

// ========================================
// Gift box model
// ========================================

// Main group containing the entire gift

const giftGroup = new THREE.Group();

giftGroup.position.set(0, -1.62, 0);

scene.add(giftGroup);

// ========================================
// GIFT MATERIALS
// ========================================

const boxMaterial = new THREE.MeshPhysicalMaterial({

    color: 0xa81e52,

    metalness: 0.12,
    roughness: 0.26,

    clearcoat: 0.8,
    clearcoatRoughness: 0.2

});

const lidMaterial = new THREE.MeshPhysicalMaterial({

    color: 0xe83f7b,

    metalness: 0.1,
    roughness: 0.22,

    clearcoat: 1,
    clearcoatRoughness: 0.15

});

const ribbonMaterial = new THREE.MeshPhysicalMaterial({

    color: 0xffd8e5,

    metalness: 0.2,
    roughness: 0.2,

    clearcoat: 1

});

// ========================================
// GIFT BODY — OPEN TOP
// ========================================

const giftBody = new THREE.Group();

giftGroup.add(giftBody);

const bodyWidth = 1.45;
const bodyHeight = 0.78;
const bodyDepth = 1.05;

const wallThickness = 0.09;
const bottomThickness = 0.12;

const wallHeight = bodyHeight - bottomThickness;

const wallCenterY =
    -bodyHeight / 2 +
    bottomThickness +
    wallHeight / 2;

// Bottom panel

const bottomPanel = new THREE.Mesh(
    new THREE.BoxGeometry(
        bodyWidth,
        bottomThickness,
        bodyDepth
    ),
    boxMaterial
);

bottomPanel.position.y =
    -bodyHeight / 2 + bottomThickness / 2;

giftBody.add(bottomPanel);

// Front wall

const frontWall = new THREE.Mesh(
    new THREE.BoxGeometry(
        bodyWidth,
        wallHeight,
        wallThickness
    ),
    boxMaterial
);

frontWall.position.set(
    0,
    wallCenterY,
    bodyDepth / 2 - wallThickness / 2
);

giftBody.add(frontWall);

// Back wall

const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(
        bodyWidth,
        wallHeight,
        wallThickness
    ),
    boxMaterial
);

backWall.position.set(
    0,
    wallCenterY,
    -bodyDepth / 2 + wallThickness / 2
);

giftBody.add(backWall);

// Left wall

const leftWall = new THREE.Mesh(
    new THREE.BoxGeometry(
        wallThickness,
        wallHeight,
        bodyDepth - wallThickness * 2
    ),
    boxMaterial
);

leftWall.position.set(
    -bodyWidth / 2 + wallThickness / 2,
    wallCenterY,
    0
);

giftBody.add(leftWall);

// Right wall

const rightWall = new THREE.Mesh(
    new THREE.BoxGeometry(
        wallThickness,
        wallHeight,
        bodyDepth - wallThickness * 2
    ),
    boxMaterial
);

rightWall.position.set(
    bodyWidth / 2 - wallThickness / 2,
    wallCenterY,
    0
);

giftBody.add(rightWall);

// ========================================
// FRONT RIBBON
// ========================================

const frontRibbon = new THREE.Mesh(

    new THREE.BoxGeometry(
        0.17,
        0.79,
        0.025
    ),

    ribbonMaterial

);

frontRibbon.position.set(0, 0, 0.54);

giftBody.add(frontRibbon);

// ========================================
// Hinged lid
// ========================================

// The pivot is positioned at the back edge
// of the gift box.

const lidPivot = new THREE.Group();

lidPivot.position.set(
    0,
    0.39,
    -0.525
);

giftGroup.add(lidPivot);

// Create the actual lid

const lid = new THREE.Mesh(

    new THREE.BoxGeometry(
        1.58,
        0.24,
        1.18
    ),

    lidMaterial

);

// Position it relative to the hinge

lid.position.set(
    0,
    0.12,
    0.59
);

lidPivot.add(lid);

// ========================================
// LID RIBBON
// ========================================

const lidRibbon = new THREE.Mesh(

    new THREE.BoxGeometry(
        0.18,
        0.03,
        1.18
    ),

    ribbonMaterial

);

lidRibbon.position.set(
    0,
    0.255,
    0.59
);

lidPivot.add(lidRibbon);

// ========================================
// Gift bow
// ========================================

const bowGeometry = new THREE.TorusGeometry(
    0.20,
    0.05,
    16,
    40
);

// Left bow loop

const leftBow = new THREE.Mesh(
    bowGeometry,
    ribbonMaterial
);

leftBow.scale.set(1, 1.2, 0.7);

leftBow.position.set(
    -0.20,
    0.39,
    0.59
);

leftBow.rotation.z = 0.65;

lidPivot.add(leftBow);

// Right bow loop

const rightBow = new THREE.Mesh(
    bowGeometry,
    ribbonMaterial
);

rightBow.scale.set(1, 1.2, 0.7);

rightBow.position.set(
    0.20,
    0.39,
    0.59
);

rightBow.rotation.z = -0.65;

lidPivot.add(rightBow);

// Center of the bow

const bowKnot = new THREE.Mesh(

    new THREE.SphereGeometry(
        0.12,
        32,
        32
    ),

    ribbonMaterial

);

bowKnot.position.set(
    0,
    0.37,
    0.59
);

lidPivot.add(bowKnot);

// ========================================
// Gift interior light
// ========================================

const insideGlow = new THREE.PointLight(
    0xff5c9c,
    0,
    3
);

insideGlow.position.set(
    0,
    0.15,
    0
);

giftGroup.add(insideGlow);

// ========================================
// Magical particles
// ========================================

const magicParticles = new THREE.Group();

giftGroup.add(magicParticles);

// Shared geometry for the sparkling particles

const sparkleGeometry = new THREE.SphereGeometry(
    1,
    12,
    12
);

// Particle colors

const particleColors = [
    0xffffff,
    0xffb6d5,
    0xff6f9c,
    0xffd700
];

// Create one magical particle

function createMagicParticle(isHeart = false) {

    const color = particleColors[
        Math.floor(Math.random() * particleColors.length)
    ];

    const material = isHeart
        ? heartMaterial.clone()
        : new THREE.MeshBasicMaterial({
            color: color,
            transparent: true,
            opacity: 0,
            depthWrite: false
        });

    if (isHeart) {
        material.transparent = true;
        material.opacity = 0;
    }

    const geometry = isHeart
        ? heartGeometry
        : sparkleGeometry;

    const particle = new THREE.Mesh(
        geometry,
        material
    );

    // Small initial size
    const size = isHeart ? 0.075 : 0.025 + Math.random() * 0.025;

    particle.scale.setScalar(0);

    particle.userData.targetSize = size;

    // Start inside the gift box

    particle.position.set(
        (Math.random() - 0.5) * 0.85,
        0.05 + Math.random() * 0.25,
        (Math.random() - 0.5) * 0.55
    );

    particle.rotation.z = Math.random() * Math.PI;

    magicParticles.add(particle);
}

// Create 24 sparkles

for (let i = 0; i < 24; i++) {
    createMagicParticle(false);
}

// Create 6 tiny hearts

for (let i = 0; i < 6; i++) {
    createMagicParticle(true);
}

// ========================================
// Particle release animation
// ========================================

function releaseMagicParticles() {

    magicParticles.children.forEach((particle) => {

        const delay = Math.random() * 0.4;

        const startPosition = particle.position.clone();

        const targetPosition = {

            x: startPosition.x +
                (Math.random() - 0.5) * 1.2,

            y: startPosition.y +
                1.5 + Math.random() * 1.2,

            z: startPosition.z +
                (Math.random() - 0.5) * 0.8

        };

        // Make the particle appear

        gsap.to(particle.material, {

            opacity: 1,

            duration: 0.3,

            delay: delay

        });

        // Make the particle rise

        gsap.to(particle.position, {

            ...targetPosition,

            duration: 1.8 + Math.random(),

            ease: "power2.out",

            delay: delay

        });

        // Grow the particle

        gsap.to(particle.scale, {

            x: particle.userData.targetSize,
            y: particle.userData.targetSize,
            z: particle.userData.targetSize,

            duration: 0.4,

            ease: "back.out(2)",

            delay: delay

        });

        // Rotate while floating

        gsap.to(particle.rotation, {

            x: particle.rotation.x + Math.PI * 2,
            y: particle.rotation.y + Math.PI * 2,

            duration: 2,

            ease: "power1.out",

            delay: delay

        });

        // Disappear gradually

        gsap.to(particle.material, {

            opacity: 0,

            duration: 0.8,

            delay: delay + 1.1

        });

    });

}

// ========================================
// Heart and ring animations
// ========================================

// Floating effect

gsap.to(heart.position, {
    y: 0.65,
    duration: 2.5,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
});

// 3D rotation

gsap.to(heart.rotation, {

    y: 0.3,

    duration: 3,

    ease: "sine.inOut",

    repeat: -1,

    yoyo: true

});

// Gentle heart pulse

gsap.to(heart.scale, {

    x: 1.05,
    y: 1.05,
    z: 1.05,

    duration: 1.2,

    ease: "power1.inOut",

    repeat: -1,

    yoyo: true

});

// Orbital ring rotation

gsap.to(ring.rotation, {

    z: Math.PI * 2,

    duration: 12,

    ease: "none",

    repeat: -1

});

// ========================================
// Responsive resizing
// ========================================

function handleResize() {

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height, false);

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );
}

window.addEventListener('resize', handleResize);

// ========================================
// Love letter model
// ========================================

// Main letter group

const letterGroup = new THREE.Group();

letterGroup.position.set(0, 0.05, 0.95);

letterGroup.scale.setScalar(0.82);

giftGroup.add(letterGroup);

// ========================================
// Envelope material
// ========================================

const envelopeMaterial = new THREE.MeshPhysicalMaterial({

    color: 0xff8eb5,

    roughness: 0.3,

    metalness: 0.05,

    clearcoat: 0.8

});

// ========================================
// Envelope body
// ========================================

const envelopeBody = new THREE.Mesh(

    new THREE.BoxGeometry(
        1.22,
        0.82,
        0.07
    ),

    envelopeMaterial

);

letterGroup.add(envelopeBody);

// ========================================
// Letter card
// ========================================

const letterCard = new THREE.Group();

letterCard.position.set(
    0,
    -0.12,
    0.055
);

letterGroup.add(letterCard);

// Paper material

const paperMaterial = new THREE.MeshPhysicalMaterial({

    color: 0xfff6fa,

    roughness: 0.65,

    metalness: 0

});

// Paper geometry

const paper = new THREE.Mesh(

    new THREE.BoxGeometry(
        1.06,
        0.68,
        0.025
    ),

    paperMaterial

);

letterCard.add(paper);

// ========================================
// Letter message texture
// ========================================

const letterCanvas = document.createElement('canvas');

letterCanvas.width = 1024;
letterCanvas.height = 640;

const ctx = letterCanvas.getContext('2d');

// Background

ctx.fillStyle = '#fff6fa';

ctx.fillRect(
    0,
    0,
    1024,
    640
);

// Decorative border

ctx.strokeStyle = '#e9a0ba';

ctx.lineWidth = 8;

ctx.strokeRect(
    25,
    25,
    974,
    590
);

// ========================================
// PERSONALIZED LETTER CONTENT
// ========================================

ctx.textAlign = 'center';

// Heading

ctx.fillStyle = '#b52f62';

ctx.font = 'bold 68px Georgia';

ctx.fillText(
    `Dear ${VALENTINE_CONFIG.recipientName},`,
    512,
    145,
    850
);

// Main message

ctx.fillStyle = '#664253';

ctx.font = '48px Georgia';

VALENTINE_CONFIG.messageLines
    .slice(0, 4)
    .forEach((line, index) => {

        ctx.fillText(
            line,
            512,
            260 + index * 75,
            850
        );

    });

// Signature

ctx.fillStyle = '#b52f62';

ctx.font = 'italic 48px Georgia';

ctx.fillText(
    VALENTINE_CONFIG.signature,
    512,
    520,
    850
);

// Decorative heart

ctx.fillStyle = '#ed6a98';

ctx.font = '70px Georgia';

ctx.fillText(
    '♥',
    512,
    605
);

// Convert canvas into a Three.js texture

const letterTexture = new THREE.CanvasTexture(
    letterCanvas
);

letterTexture.colorSpace = THREE.SRGBColorSpace;

// Material for the text

const letterTextMaterial = new THREE.MeshBasicMaterial({

    map: letterTexture,

    transparent: true,

    opacity: 0,

    side: THREE.DoubleSide,

    depthWrite: false

});

// Display message on the paper

const letterText = new THREE.Mesh(

    new THREE.PlaneGeometry(
        1.02,
        0.64
    ),

    letterTextMaterial

);

letterText.position.z = 0.014;

letterCard.add(letterText);

// ========================================
// Envelope flap
// ========================================

const flapPivot = new THREE.Group();

flapPivot.position.set(
    0,
    0.41,
    0.10
);

letterGroup.add(flapPivot);

// Triangular envelope flap

const flapShape = new THREE.Shape();

flapShape.moveTo(-0.61, 0);

flapShape.lineTo(0.61, 0);

flapShape.lineTo(0, -0.46);

flapShape.closePath();

const flapGeometry = new THREE.ShapeGeometry(
    flapShape
);

const flapMaterial = new THREE.MeshPhysicalMaterial({

    color: 0xffa8c5,

    roughness: 0.3,

    side: THREE.DoubleSide

});

const envelopeFlap = new THREE.Mesh(
    flapGeometry,
    flapMaterial
);

flapPivot.add(envelopeFlap);

// ========================================
// Envelope seal
// ========================================

const sealMaterial = new THREE.MeshPhysicalMaterial({

    color: 0xd92e70,

    roughness: 0.2,

    clearcoat: 1

});

const envelopeSeal = new THREE.Mesh(
    heartGeometry,
    sealMaterial
);

envelopeSeal.scale.setScalar(0.10);

envelopeSeal.position.set(
    0,
    -0.24,
    0.045
);

flapPivot.add(envelopeSeal);

console.log('3D love letter created!');

// ========================================
// Love letter reveal animation
// ========================================

function revealLoveLetter() {

    const timeline = gsap.timeline();

    // Step 1: Letter rises from the gift

    timeline.to(letterGroup.position, {

        y: 1.05,

        duration: 1.2,

        ease: "back.out(1.2)"

    });

    // Step 2: Slight rotation for natural movement

    timeline.to(letterGroup.rotation, {

        z: -0.05,

        duration: 0.8,

        ease: "power2.out"

    }, 0.3);

    // Step 3: Paper emerges from envelope

    timeline.to(letterCard.position, {

        y: 0.18,

        duration: 0.8,

        ease: "back.out(1.4)"

    }, 0.7);

    // Step 4: Envelope flap opens

    timeline.to(flapPivot.rotation, {

        x: Math.PI * 0.88,

        duration: 0.9,

        ease: "back.out(1.2)"

    }, 1.1);

    // Step 5: Reveal the message

    timeline.to(letterTextMaterial, {

        opacity: 1,

        duration: 0.9,

        ease: "power2.out"

    }, 1.7);

    // ========================================
    // SHOW REPLAY BUTTON
    // ========================================

    timeline.call(() => {

        const replayButton = document.querySelector('#replayBtn');

        if (!replayButton) return;

        replayButton.hidden = false;

        gsap.fromTo(

            replayButton,

            {
                autoAlpha: 0,
                y: 15
            },

            {
                autoAlpha: 1,
                y: 0,
                duration: 0.7,
                ease: "power2.out"
            }

        );

    }, null, 2.8);

}

// ========================================
// Ambient scene details
// ========================================

const particleCount = 140;

const particlePositions = new Float32Array(
    particleCount * 3
);

// Random particle positions

for (let i = 0; i < particleCount; i++) {

    particlePositions[i * 3] =
        (Math.random() - 0.5) * 6;

    particlePositions[i * 3 + 1] =
        (Math.random() - 0.5) * 5;

    particlePositions[i * 3 + 2] =
        -1.5 + Math.random() * 0.8;

}

// Buffer geometry

const ambientGeometry = new THREE.BufferGeometry();

ambientGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(particlePositions, 3)
);

// Particle material

const ambientMaterial = new THREE.PointsMaterial({

    color: 0xffb6d5,

    size: 0.035,

    transparent: true,

    opacity: 0.65,

    depthWrite: false,

    sizeAttenuation: true

});

// Create particle system

const ambientParticles = new THREE.Points(
    ambientGeometry,
    ambientMaterial
);

scene.add(ambientParticles);

// ========================================
// Floating roses
// ========================================

// Shared rose geometries

const rosePetalGeometry = new THREE.SphereGeometry(
    1,
    20,
    16
);

const roseCenterGeometry = new THREE.SphereGeometry(
    0.11,
    24,
    24
);

const rosePetalMaterial = new THREE.MeshPhysicalMaterial({

    color: 0xff477e,

    roughness: 0.28,

    metalness: 0.05,

    clearcoat: 1

});

const roseCenterMaterial = new THREE.MeshPhysicalMaterial({

    color: 0xc91855,

    roughness: 0.2,

    clearcoat: 1

});

const roseStemMaterial = new THREE.MeshStandardMaterial({

    color: 0x34794b,

    roughness: 0.7

});

const roseLeafMaterial = new THREE.MeshStandardMaterial({

    color: 0x45965b,

    roughness: 0.55

});

// Rose creation function

function createFloatingRose(x, y, z, size = 1) {

    const rose = new THREE.Group();

    // Flower petals

    const petalCount = 7;

    for (let i = 0; i < petalCount; i++) {

        const angle =
            (i / petalCount) * Math.PI * 2;

        const petal = new THREE.Mesh(
            rosePetalGeometry,
            rosePetalMaterial
        );

        petal.scale.set(
            0.8,
            1.15,
            0.35
        );

        petal.position.set(
            Math.cos(angle) * 0.11,
            Math.sin(angle) * 0.11,
            0
        );

        petal.rotation.z = angle;

        rose.add(petal);

    }

    // Center of the rose

    const center = new THREE.Mesh(
        roseCenterGeometry,
        roseCenterMaterial
    );

    center.position.z = 0.08;

    rose.add(center);

    // Stem

    const stem = new THREE.Mesh(

        new THREE.CylinderGeometry(
            0.018,
            0.025,
            0.55,
            8
        ),

        roseStemMaterial

    );

    stem.position.set(0, -0.36, -0.03);

    rose.add(stem);

    // Two leaves

    for (let i = 0; i < 2; i++) {

        const leaf = new THREE.Mesh(

            new THREE.SphereGeometry(
                1,
                16,
                12
            ),

            roseLeafMaterial

        );

        leaf.scale.set(
            0.12,
            0.055,
            0.025
        );

        leaf.position.set(
            i === 0 ? -0.09 : 0.09,
            -0.3,
            0
        );

        leaf.rotation.z = i === 0 ? -0.5 : 0.5;

        rose.add(leaf);

    }

    // Position and scale

    rose.position.set(x, y, z);

    rose.scale.setScalar(size);

    scene.add(rose);

    // Floating animation

    gsap.to(rose.position, {

        y: y + 0.22,

        duration: 3 + Math.random() * 2,

        ease: "sine.inOut",

        repeat: -1,

        yoyo: true

    });

    // Gentle rotation

    gsap.to(rose.rotation, {

        z: 0.15,

        duration: 4,

        ease: "sine.inOut",

        repeat: -1,

        yoyo: true

    });

    return rose;

}

// Create three roses

const roses = [

    createFloatingRose(-2.0, 0.35, -0.55, 0.75),

    createFloatingRose(2.0, -0.55, -0.75, 0.72),

    createFloatingRose(1.75, 1.25, -0.9, 0.55)

];

// Animate particle system

gsap.to(ambientParticles.rotation, {

    z: 0.12,

    duration: 12,

    ease: "sine.inOut",

    repeat: -1,

    yoyo: true

});

// ========================================
// Pointer camera interaction
// ========================================

container.addEventListener('pointermove', (event) => {

    if (event.pointerType === 'touch') return;

    const rect = container.getBoundingClientRect();

    // Normalize mouse coordinates

    const mouseX =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    const mouseY =
        ((event.clientY - rect.top) / rect.height) * 2 - 1;

    // Move camera smoothly

    gsap.to(camera.position, {

        x: mouseX * 0.16,

        y: -mouseY * 0.12,

        duration: 0.8,

        ease: "power2.out",

        overwrite: "auto"

    });

});

// Reset camera position

container.addEventListener('pointerleave', () => {

    gsap.to(camera.position, {

        x: 0,

        y: 0,

        duration: 1,

        ease: "power2.out"

    });

});

gsap.to(ambientParticles.position, {

    y: 0.12,

    duration: 5,

    ease: "sine.inOut",

    repeat: -1,

    yoyo: true

});

// Twinkling effect

gsap.to(ambientMaterial, {

    opacity: 0.25,

    duration: 2,

    ease: "sine.inOut",

    repeat: -1,

    yoyo: true

});

// ========================================
// Gift interaction
// ========================================

const yesButton = document.querySelector('#yesBtn');

let giftOpened = false;

yesButton.addEventListener('click', () => {

    if (giftOpened) return;

    giftOpened = true;

    // 1. Open the gift
    gsap.to(lidPivot.rotation, {
        x: -1.25,
        duration: 1.2,
        ease: "back.out(1.4)"
    });

    // 2. Release magical particles
    releaseMagicParticles();

    // 3. Activate the interior glow
    gsap.to(insideGlow, {
        intensity: 5,
        duration: 0.8,
        ease: "power2.out"
    });

    // 4. Reveal the love letter
    gsap.delayedCall(0.7, revealLoveLetter);

    // 5. Gift bounce
    gsap.fromTo(
        giftBody.scale,
        { y: 1 },
        {
            y: 1.08,
            duration: 0.3,
            yoyo: true,
            repeat: 1,
            ease: "power1.inOut"
        }
    );

    // 6. Cinematic camera zoom
    gsap.to(camera.position, {
        z: 5.2,
        duration: 2,
        ease: "power2.inOut",
        overwrite: "auto"
    });

    // 8. Update the button
    yesButton.textContent = "YOU MADE MY DAY! ❤️";

    yesButton.disabled = true;

});

// ========================================
// Render loop
// ========================================

renderer.setAnimationLoop(() => {

    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);

});

// ========================================
// Initialization complete
// ========================================

console.log('Three.js scene initialized!');
console.log('Three.js version:', THREE.REVISION);
console.log('GSAP version:', gsap.version);

// ========================================
// 17. CINEMATIC INTRO ANIMATION
// ========================================

const introOverlay = document.querySelector('#introOverlay');

const enterButton = document.querySelector('#enterBtn');

const mainExperience = document.querySelector('.container');

// Check that all intro elements exist

if (introOverlay && enterButton && mainExperience) {

    enterButton.addEventListener('click', () => {

        // Prevent multiple clicks

        enterButton.disabled = true;

        // Create the GSAP timeline

        const introTimeline = gsap.timeline({

            onComplete: () => {

                // Remove intro from the page

                introOverlay.remove();

                console.log('Welcome to the Valentine experience!');

            }

        });

        // STEP 1 — Intro content moves away

        introTimeline.to('.intro-content', {

            y: -35,

            scale: 0.96,

            autoAlpha: 0,

            duration: 0.65,

            ease: 'power2.in'

        });

        // STEP 2 — Fade the fullscreen overlay

        introTimeline.to(introOverlay, {

            autoAlpha: 0,

            duration: 0.8,

            ease: 'power2.inOut'

        }, '-=0.2');

        // STEP 3 — Reveal the main experience

        introTimeline.set(mainExperience, {

            visibility: 'visible'

        });

        introTimeline.to(mainExperience, {

            autoAlpha: 1,

            duration: 1.1,

            ease: 'power2.out'

        });

        // STEP 4 — Cinematic camera movement

        gsap.fromTo(

            camera.position,

            {
                z: 6.8
            },

            {
                z: 6,

                duration: 1.5,

                ease: 'power2.out'

            },

        );

    });

}

// ========================================
// REPLAY EXPERIENCE
// ========================================

const replayButton = document.querySelector('#replayBtn');

if (replayButton) {

    replayButton.addEventListener('click', () => {

        window.location.reload();

    });

}

// ========================================
// 18. PLAYFUL NO BUTTON
// ========================================

const noButton = document.querySelector('#noBtn');

const yesButtonElement = document.querySelector('#yesBtn');

const noMessages = [
    "Are you sure? 🥺",
    "Think again! ❤️",
    "Pretty please? 💗",
    "Give me a chance! 😭",
    "Wrong button! 😂",
    "You can't escape love! 💕"
];

let messageIndex = 0;

// Save the original button position

const originalNoButtonRect =
    noButton.getBoundingClientRect();

// Move the NO button

function dodgeNoButton() {

    const rect = noButton.getBoundingClientRect();

    const margin = 16;

    const maxLeft = Math.max(
        margin,
        window.innerWidth - rect.width - margin
    );

    const maxTop = Math.max(
        margin,
        window.innerHeight - rect.height - margin
    );

    const yesRect = yesButtonElement.getBoundingClientRect();

    let targetLeft;
    let targetTop;

    // Find a position that doesn't cover the YES button

    for (let attempt = 0; attempt < 20; attempt++) {

        targetLeft = margin +
            Math.random() * (maxLeft - margin);

        targetTop = margin +
            Math.random() * (maxTop - margin);

        const overlapsYesButton =
            targetLeft < yesRect.right + 12 &&
            targetLeft + rect.width > yesRect.left - 12 &&
            targetTop < yesRect.bottom + 12 &&
            targetTop + rect.height > yesRect.top - 12;

        if (!overlapsYesButton) break;

    }

    // Change the button message

    noButton.textContent =
        noMessages[messageIndex % noMessages.length];

    messageIndex++;

    // Move using GSAP

    gsap.to(noButton, {

        x: targetLeft - originalNoButtonRect.left,

        y: targetTop - originalNoButtonRect.top,

        duration: 0.35,

        ease: "back.out(1.7)",

        overwrite: true

    });

}

// Desktop interaction

noButton.addEventListener('pointerenter', (event) => {

    if (event.pointerType === 'mouse') {
        dodgeNoButton();
    }

});

// Mobile interaction

noButton.addEventListener('pointerdown', (event) => {

    if (event.pointerType === 'touch') {

        event.preventDefault();

        dodgeNoButton();

    }

});

// Keyboard interaction

noButton.addEventListener('click', (event) => {

    event.preventDefault();

    dodgeNoButton();

});

console.log('Playful NO button initialized!');

// ========================================
// 19. MUSIC PLAYER
// ========================================

const bgMusic = document.querySelector('#bgMusic');
const musicToggle = document.querySelector('#musicToggle');
const musicStatus = document.querySelector('#musicStatus');
const musicPlayIcon = document.querySelector('#musicPlayIcon');
const musicVolume = document.querySelector('#musicVolume');
const musicProgress = document.querySelector('#musicProgress');
const musicCurrentTime = document.querySelector('#musicCurrentTime');
const musicTimeRemaining = document.querySelector('#musicTimeRemaining');

if (
    bgMusic && musicToggle && musicStatus && musicPlayIcon &&
    musicVolume && musicProgress && musicCurrentTime && musicTimeRemaining
) {
    bgMusic.volume = Number(musicVolume.value);

    function formatMusicTime(seconds) {
        if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return minutes + ':' + String(remainingSeconds).padStart(2, '0');
    }

    function updateMusicUI() {
        const isPlaying = !bgMusic.paused;

        musicStatus.textContent = isPlaying ? 'Pause music' : 'Play music';
        musicPlayIcon.textContent = isPlaying ? 'Ⅱ' : '▶';
        musicToggle.setAttribute('aria-label', isPlaying ? 'Pause music' : 'Play music');
        musicToggle.classList.toggle('is-playing', isPlaying);
        musicToggle.setAttribute('aria-pressed', String(isPlaying));
    }

    function updateMusicProgress() {
        const duration = bgMusic.duration;
        const currentTime = Number.isFinite(bgMusic.currentTime) ? bgMusic.currentTime : 0;

        musicCurrentTime.textContent = formatMusicTime(currentTime);

        if (Number.isFinite(duration) && duration > 0) {
            musicProgress.max = String(duration);
            musicProgress.value = String(Math.min(currentTime, duration));
            musicTimeRemaining.textContent = '−' + formatMusicTime(Math.max(0, duration - currentTime));

            const progress = (currentTime / duration) * 100;
            musicProgress.style.setProperty('--progress', progress + '%');
        } else {
            musicProgress.max = '1';
            musicProgress.value = '0';
            musicTimeRemaining.textContent = '−0:00';
            musicProgress.style.setProperty('--progress', '0%');
        }
    }

    musicToggle.addEventListener('click', async () => {
        if (bgMusic.paused) {
            try {
                await bgMusic.play();
                updateMusicUI();
            } catch (error) {
                console.warn('Music playback failed:', error);
                musicStatus.textContent = 'Audio unavailable';
            }
        } else {
            bgMusic.pause();
            updateMusicUI();
        }
    });

    musicVolume.addEventListener('input', () => {
        bgMusic.volume = Number(musicVolume.value);
    });

    musicProgress.addEventListener('input', () => {
        if (Number.isFinite(bgMusic.duration) && bgMusic.duration > 0) {
            bgMusic.currentTime = Number(musicProgress.value);
            updateMusicProgress();
        }
    });

    bgMusic.addEventListener('play', updateMusicUI);
    bgMusic.addEventListener('pause', updateMusicUI);
    bgMusic.addEventListener('ended', updateMusicUI);
    bgMusic.addEventListener('loadedmetadata', updateMusicProgress);
    bgMusic.addEventListener('durationchange', updateMusicProgress);
    bgMusic.addEventListener('timeupdate', updateMusicProgress);
    bgMusic.addEventListener('error', () => {
        musicStatus.textContent = 'Audio unavailable';
    });

    updateMusicUI();
    updateMusicProgress();
    console.log('Music player initialized!');
}
