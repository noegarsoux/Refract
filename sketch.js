let textInput, fontSizeSlider, numBandsSlider, offsetSlider, squeezeSlider, angleSlider, posXSlider, posYSlider, interpolationSlider, textColorPicker, backgroundColorPicker;
let modeSelect, svgInput;
let currentMode = "text";
let currentSvg = null;
let currentText = "3";
let currentFontSize = 200;
let currentNumBands = 20;
let currentOffset = 100;
let currentSqueeze = 0;
let currentAngle = 0;
let currentPosX = 0;
let currentPosY = 0;
let currentInterpolation = 50;
let currentTextColor = "#000000";
let currentBackgroundColor = "#ffffff";

// Variables pour stocker les images des instances
let instance1Graphics;
let instance2Graphics;
let finalGraphics;

function setup() {
    // Récupérer la taille du conteneur
    const container = select('#canvas-container');
    const w = container.elt.clientWidth;
    const h = container.elt.clientHeight;
    
    const canvas = createCanvas(w, h);
    canvas.parent('canvas-container');
    
    // Initialiser les éléments de contrôle
    modeSelect = select('#modeSelect');
    textInput = select('#textInput');
    svgInput = select('#svgInput');
    fontSizeSlider = select('#fontSize');
    numBandsSlider = select('#numBands');
    offsetSlider = select('#offset');
    squeezeSlider = select('#squeeze');
    angleSlider = select('#angle');
    posXSlider = select('#posX');
    posYSlider = select('#posY');
    interpolationSlider = select('#interpolation');
    textColorPicker = select('#textColor');
    backgroundColorPicker = select('#backgroundColor');
    
    // Ajouter les event listeners
    modeSelect.changed(() => updateMode());
    textInput.input(() => updateText());
    svgInput.elt.addEventListener('change', handleSvgUpload);
    fontSizeSlider.input(() => updateFontSize());
    numBandsSlider.input(() => updateNumBands());
    offsetSlider.input(() => updateOffset());
    squeezeSlider.input(() => updateSqueeze());
    if (angleSlider) angleSlider.input(() => updateAngle());
    if (posXSlider) posXSlider.input(() => updatePosX());
    if (posYSlider) posYSlider.input(() => updatePosY());
    interpolationSlider.input(() => updateInterpolation());
    if (textColorPicker) textColorPicker.input(() => updateTextColor());
    if (backgroundColorPicker) backgroundColorPicker.input(() => updateBackgroundColor());
    
    // Mettre à jour les valeurs affichées
    updateDisplayValues();
    
    // Créer les graphiques pour chaque instance
    initBuffers(w, h);
    
    // Générer l'effet initial
    generateEffect();
}

function initBuffers(w, h) {
    // Nettoyer si existent déjà
    if (instance1Graphics) instance1Graphics.remove();
    if (instance2Graphics) instance2Graphics.remove();
    if (finalGraphics) finalGraphics.remove();
    
    instance1Graphics = createGraphics(w, h);
    instance2Graphics = createGraphics(w, h);
    finalGraphics = createGraphics(w, h);
}

function windowResized() {
    // Redimensionner le canvas si la fenêtre change
    const container = select('#canvas-container');
    const w = container.elt.clientWidth;
    const h = container.elt.clientHeight;
    
    resizeCanvas(w, h);
    initBuffers(w, h);
    generateEffect();
}

function draw() {
    background(currentBackgroundColor);
    image(finalGraphics, 0, 0);
}

function updateMode() {
    currentMode = modeSelect.value();
    if (currentMode === 'text') {
        select('#textControls').style('display', 'block');
        select('#svgControls').style('display', 'none');
    } else {
        select('#textControls').style('display', 'none');
        select('#svgControls').style('display', 'block');
    }
    generateEffect();
}

function handleSvgUpload(event) {
    const file = event.target.files[0];
    if (file && file.type === "image/svg+xml") {
        const url = URL.createObjectURL(file);
        loadImage(url, (img) => {
            currentSvg = img;
            generateEffect();
        });
    }
}

function updateText() {
    currentText = textInput.value();
    generateEffect();
}

function updateFontSize() {
    currentFontSize = parseInt(fontSizeSlider.value());
    select('#fontSizeValue').html(currentFontSize);
    generateEffect();
}

function updateNumBands() {
    currentNumBands = parseInt(numBandsSlider.value());
    select('#numBandsValue').html(currentNumBands);
    generateEffect();
}

function updateOffset() {
    currentOffset = parseInt(offsetSlider.value());
    select('#offsetValue').html(currentOffset);
    generateEffect();
}

function updateSqueeze() {
    currentSqueeze = parseInt(squeezeSlider.value());
    select('#squeezeValue').html(currentSqueeze);
    generateEffect();
}

function updateAngle() {
    currentAngle = parseInt(angleSlider.value());
    select('#angleValue').html(currentAngle);
    generateEffect();
}

function updatePosX() {
    currentPosX = parseInt(posXSlider.value());
    select('#posXValue').html(currentPosX);
    generateEffect();
}

function updatePosY() {
    currentPosY = parseInt(posYSlider.value());
    select('#posYValue').html(currentPosY);
    generateEffect();
}

function updateInterpolation() {
    currentInterpolation = parseInt(interpolationSlider.value());
    select('#interpolationValue').html(currentInterpolation);
    generateEffect();
}

function updateTextColor() {
    currentTextColor = textColorPicker.value();
    generateEffect();
}

function updateBackgroundColor() {
    currentBackgroundColor = backgroundColorPicker.value();
    generateEffect();
}

function updateDisplayValues() {
    select('#fontSizeValue').html(currentFontSize);
    select('#numBandsValue').html(currentNumBands);
    select('#offsetValue').html(currentOffset);
    select('#squeezeValue').html(currentSqueeze);
    if (select('#angleValue')) select('#angleValue').html(currentAngle);
    if (select('#posXValue')) select('#posXValue').html(currentPosX);
    if (select('#posYValue')) select('#posYValue').html(currentPosY);
    select('#interpolationValue').html(currentInterpolation);
}

function generateEffect() {
    renderRefractEffect(finalGraphics, instance1Graphics, instance2Graphics, width, height, 1);
}

function renderRefractEffect(finalG, inst1G, inst2G, w, h, scaleFactor) {
    // Nettoyer les graphiques
    inst1G.clear();
    inst2G.clear();
    finalG.clear();
    
    // Configuration
    inst1G.background(currentBackgroundColor);
    inst2G.background(currentBackgroundColor);
    finalG.background(currentBackgroundColor);
    
    inst1G.textAlign(CENTER, CENTER);
    inst2G.textAlign(CENTER, CENTER);
    
    // Couleur du texte
    inst1G.fill(currentTextColor);
    inst2G.fill(currentTextColor);
    
    // Position du texte / SVG (centré)
    const centerX = w / 2;
    const scaledOffset = currentOffset * scaleFactor;
    const y1 = h / 2 - scaledOffset / 2;
    const y2 = h / 2 + scaledOffset / 2;
    
    if (currentMode === 'text') {
        // Ajuster la taille de police selon l'échelle
        let scaledFontSize = currentFontSize * scaleFactor;
        inst1G.textSize(scaledFontSize);
        inst2G.textSize(scaledFontSize);

        // Dessiner le texte complet pour chaque instance
        inst1G.text(currentText, centerX, y1);
        inst2G.text(currentText, centerX, y2);
    } else if (currentMode === 'svg' && currentSvg) {
        // Pour le SVG, currentFontSize agit comme un scale (ex: 200 -> 1.0, ou une taille en pixels)
        // Disons que currentFontSize définit la hauteur cible du SVG
        
        // Ratio d'aspect
        const aspect = currentSvg.width / currentSvg.height;
        
        // Taille cible (basée sur le slider de taille, ajusté par scaleFactor pour HD)
        const targetHeight = currentFontSize * scaleFactor; 
        const targetWidth = targetHeight * aspect;
        
        inst1G.imageMode(CENTER);
        inst2G.imageMode(CENTER);
        
        inst1G.image(currentSvg, centerX, y1, targetWidth, targetHeight);
        inst2G.image(currentSvg, centerX, y2, targetWidth, targetHeight);
    }
    
    // Calculer la largeur d'une bande (basé sur la largeur actuelle)
    const bandWidth = w / currentNumBands;
    const halfBandWidth = bandWidth / 2;
    
    finalG.push();
    finalG.noStroke();
    
    // Appliquer la compression (Squeeze) du résultat global
    const squeezeFactor = map(currentSqueeze, 0, 100, 1.0, 0.5);
    
    // Centre du canvas
    // On translate pour centrer, puis on applique le décalage PosX/PosY
    // Attention : le scaleFactor doit aussi s'appliquer aux déplacements pour la HD
    const scaledPosX = currentPosX * scaleFactor;
    const scaledPosY = currentPosY * scaleFactor;
    
    finalG.translate(w / 2 + scaledPosX, scaledPosY);
    // Scaling
    finalG.scale(squeezeFactor, 1);
    // Recaler le centre de la composition
    finalG.translate(-w, 0);
    
    // Calculer le décalage dû à l'angle (inclinaison)
    // offset = (h/2) * tan(angle)
    const tiltOffset = (h / 2) * Math.tan(radians(currentAngle));
    
    for (let i = 0; i < currentNumBands; i++) {
        // --- Bande de l'Instance 1 ---
        const sourceX1 = i * bandWidth;
        
        // --- Bande de l'Instance 2 ---
        const sourceX2 = i * bandWidth + halfBandWidth;
        
        // Positions x dans l'image finale
        const destX1 = i * 2 * bandWidth;
        const destX2 = destX1 + bandWidth;
        
        // Dessin Bande Instance 1
        finalG.push();
        finalG.drawingContext.save();
        
        finalG.drawingContext.beginPath();
        // Masque incliné (Trapèze / Parallélogramme)
        finalG.drawingContext.moveTo(destX1 + tiltOffset, 0);
        finalG.drawingContext.lineTo(destX1 + bandWidth + tiltOffset, 0);
        finalG.drawingContext.lineTo(destX1 + bandWidth - tiltOffset, h);
        finalG.drawingContext.lineTo(destX1 - tiltOffset, h);
        finalG.drawingContext.closePath();
        finalG.drawingContext.clip();
        
        // On dessine l'image source décalée
        finalG.image(inst1G, destX1 - sourceX1, 0);
        
        finalG.drawingContext.restore();
        finalG.pop();
        
        // Dessin Bande Instance 2
        finalG.push();
        finalG.drawingContext.save();
        
        finalG.drawingContext.beginPath();
        // Masque incliné pour la 2ème bande
        finalG.drawingContext.moveTo(destX2 + tiltOffset, 0);
        finalG.drawingContext.lineTo(destX2 + bandWidth + tiltOffset, 0);
        finalG.drawingContext.lineTo(destX2 + bandWidth - tiltOffset, h);
        finalG.drawingContext.lineTo(destX2 - tiltOffset, h);
        finalG.drawingContext.closePath();
        finalG.drawingContext.clip();
        
        // On dessine l'image source décalée
        finalG.image(inst2G, destX2 - sourceX2, 0);
        
        finalG.drawingContext.restore();
        finalG.pop();
    }
    
    finalG.pop();
}

// Fonction pour régénérer l'effet
window.refractApp = {
    regenerate: function() {
        generateEffect();
    },
    
    download: function() {
        saveCanvas('refract-effect', 'png');
    },
    
    downloadHD: function() {
        // Facteur d'échelle pour la HD (4x la résolution actuelle)
        // 800x600 -> 3200x2400
        const scaleFactor = 4;
        const hdW = width * scaleFactor;
        const hdH = height * scaleFactor;
        
        // Créer des graphiques temporaires HD
        let hdFinal = createGraphics(hdW, hdH);
        let hdInst1 = createGraphics(hdW, hdH);
        let hdInst2 = createGraphics(hdW, hdH);
        
        // Générer l'effet en HD
        renderRefractEffect(hdFinal, hdInst1, hdInst2, hdW, hdH, scaleFactor);
        
        // Sauvegarder
        save(hdFinal, 'refract-effect-hd.png');
        
        // Nettoyer la mémoire
        hdFinal.remove();
        hdInst1.remove();
        hdInst2.remove();
    }
};
