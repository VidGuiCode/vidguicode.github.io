(() => {
    const quantity = document.getElementById('poster-count');
    function previewInvoice() {
        const count = quantity.valueAsNumber;
        document.querySelector('output[for="poster-count"]').value = count;
        document.getElementById('line-cost').textContent = count + ' × €40';
        document.getElementById('subtotal').textContent = '€' + count * 40;
        document.getElementById('line-qty').textContent = count;
    }
    quantity.addEventListener('input', previewInvoice);
    previewInvoice();
})();
