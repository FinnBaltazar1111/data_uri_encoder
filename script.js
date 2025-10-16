const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('fileInput');
const outputSection = document.getElementById('output-section');
const output = document.getElementById('output');
const copyBtn = document.getElementById('copyBtn');
const resetBtn = document.getElementById('resetBtn');
const fileName = document.getElementById('fileName');
const mimeType = document.getElementById('mimeType');
const fileSize = document.getElementById('fileSize');

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function processFile(file) {
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const dataUri = e.target.result;
        output.value = dataUri;
        
        fileName.textContent = file.name;
        mimeType.textContent = file.type || 'application/octet-stream';
        fileSize.textContent = formatFileSize(file.size);
        
        dropzone.style.display = 'none';
        outputSection.classList.add('active');
    };
    
    reader.readAsDataURL(file);
}

dropzone.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        processFile(file);
    }
});

dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
});

dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('dragover');
});

dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    
    const file = e.dataTransfer.files[0];
    if (file) {
        processFile(file);
    }
});

copyBtn.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(output.value);
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        copyBtn.classList.add('copied');
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.classList.remove('copied');
        }, 2000);
    } catch (err) {
        alert('Failed to copy to clipboard');
    }
});

resetBtn.addEventListener('click', () => {
    fileInput.value = '';
    output.value = '';
    fileName.textContent = '-';
    mimeType.textContent = '-';
    fileSize.textContent = '-';
    
    dropzone.style.display = 'flex';
    outputSection.classList.remove('active');
});
