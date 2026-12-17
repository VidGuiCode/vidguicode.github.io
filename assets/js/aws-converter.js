(() => {
    const byId = id => document.getElementById(id);
    const quality = byId('quality');
    const picker = byId('local-image');
    const original = byId('original-preview');
    const preview = byId('webp-preview');
    const save = byId('save-webp');
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const size = blob => (blob.size / 1024).toFixed(1) + ' KiB';
    let selection = 0;
    let revision = 0;
    let timer;

    // Draw a local sample so the demo needs no external files or AWS credentials.
    function sample() {
        const art = document.createElement('canvas');
        art.width = 1800;
        art.height = 1200;
        const pen = art.getContext('2d');
        const sky = pen.createLinearGradient(0, 0, 0, 1000);
        sky.addColorStop(0, '#ac463e');
        sky.addColorStop(.52, '#ff934d');
        sky.addColorStop(1, '#ffe49a');
        pen.fillStyle = sky;
        pen.fillRect(0, 0, art.width, art.height);
        pen.fillStyle = '#fff1b6';
        pen.beginPath();
        pen.arc(1160, 480, 290, 0, Math.PI * 2);
        pen.fill();
        for (const [layer, color] of ['#ce5941', '#9d3542', '#52243d', '#241c32'].entries()) {
            pen.fillStyle = color;
            pen.beginPath();
            pen.moveTo(0, art.height);
            for (let x = 0; x <= art.width; x += 3) {
                const t = x / 210 + layer * 3;
                pen.lineTo(x, 615 + layer * 130 + 95 * Math.sin(t) + 35 * Math.cos(t * 3) + 7 * Math.sin(t * 28));
            }
            pen.lineTo(art.width, art.height);
            pen.fill();
        }
        return new Promise(resolve => art.toBlob(resolve, 'image/jpeg', .96));
    }

    function convert() {
        const current = ++revision;
        save.removeAttribute('href');
        clearTimeout(timer);
        timer = setTimeout(() => {
            canvas.toBlob(blob => {
                if (current !== revision) return;
                if (preview.src) URL.revokeObjectURL(preview.src);
                if (blob?.type !== 'image/webp') {
                    save.hidden = true;
                    byId('webp-error').hidden = false;
                    document.querySelector('.image-pair').hidden = true;
                    document.querySelector('.converter-controls').hidden = true;
                    return;
                }
                preview.src = URL.createObjectURL(blob);
                byId('webp-size').textContent = size(blob);
                save.href = preview.src;
                save.hidden = false;
            }, 'image/webp', quality.valueAsNumber / 100);
        }, 80);
    }

    async function selectImage(file) {
        const current = ++selection;
        const blob = file || await sample();
        if (current !== selection) return;
        const image = new Image();
        try {
            if (!blob || !['image/jpeg', 'image/png'].includes(blob.type)) throw new Error();
            image.src = URL.createObjectURL(blob);
            await image.decode();
            if (current !== selection) return;
            const scale = Math.min(1, 1280 / image.width, 4096 / image.height);
            canvas.width = Math.max(1, Math.round(image.width * scale));
            canvas.height = Math.max(1, Math.round(image.height * scale));
            ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
            if (original.src) URL.revokeObjectURL(original.src);
            original.src = image.src;
            byId('original-size').textContent = size(blob);
            byId('reset-image').hidden = !file;
            byId('image-error').hidden = true;
            convert();
        } catch {
            if (current === selection) byId('image-error').hidden = false;
        } finally {
            if (image.src && image.src !== original.src) URL.revokeObjectURL(image.src);
        }
    }

    byId('choose-image').onclick = () => picker.click();
    picker.onchange = () => {
        if (picker.files.length) selectImage(picker.files[0]);
        picker.value = '';
    };
    byId('reset-image').onclick = () => selectImage();
    quality.oninput = () => {
        document.querySelector('output[for="quality"]').value = quality.value;
        if (original.src) convert();
    };
    selectImage();
})();
