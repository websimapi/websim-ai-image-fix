import websim from 'websim';

let currentImageData = null;
let currentImageUrl = null;

const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const workArea = document.getElementById('workArea');
const originalImage = document.getElementById('originalImage');
const changeImageBtn = document.getElementById('changeImageBtn');
const instructionInput = document.getElementById('instructionInput');
const fixButton = document.getElementById('fixButton');
const resultSection = document.getElementById('resultSection');
const resultImage = document.getElementById('resultImage');
const downloadButton = document.getElementById('downloadButton');
const tryAnotherButton = document.getElementById('tryAnotherButton');
const loadingOverlay = document.getElementById('loadingOverlay');

// Upload functionality
uploadArea.addEventListener('click', () => fileInput.click());
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.background = 'rgba(255,255,255,1)';
});
uploadArea.addEventListener('dragleave', () => {
    uploadArea.style.background = 'rgba(255,255,255,0.95)';
});
uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        handleImageUpload(file);
    }
});

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        handleImageUpload(file);
    }
});

changeImageBtn.addEventListener('click', () => {
    fileInput.click();
});

async function handleImageUpload(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        currentImageData = e.target.result;
        originalImage.src = currentImageData;
        uploadArea.style.display = 'none';
        workArea.style.display = 'block';
        resultSection.style.display = 'none';
    };
    reader.readAsDataURL(file);
}

fixButton.addEventListener('click', async () => {
    const instruction = instructionInput.value.trim();
    if (!instruction) {
        alert('Please describe what you want to fix');
        return;
    }
    if (!currentImageData) {
        alert('Please upload an image first');
        return;
    }

    loadingOverlay.style.display = 'flex';
    
    try {
        const result = await websim.imageGen({
            prompt: instruction,
            image_inputs: [{ url: currentImageData }],
            aspect_ratio: "16:9"
        });
        
        currentImageUrl = result.url;
        resultImage.src = currentImageUrl;
        resultSection.style.display = 'block';
        
    } catch (error) {
        console.error('Error processing image:', error);
        alert('Error processing image. Please try again.');
    } finally {
        loadingOverlay.style.display = 'none';
    }
});

downloadButton.addEventListener('click', () => {
    if (currentImageUrl) {
        const link = document.createElement('a');
        link.href = currentImageUrl;
        link.download = 'fixed-image.png';
        link.click();
    }
});

tryAnotherButton.addEventListener('click', () => {
    resultSection.style.display = 'none';
    instructionInput.value = '';
    instructionInput.focus();
});

