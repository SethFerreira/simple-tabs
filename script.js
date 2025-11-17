const tabBtn = document.querySelectorAll('.tab-group li a');
const tabDoc = document.querySelectorAll('.tab-info');

tabBtn.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();

        const log = button.textContent.toLowerCase();

        tabBtn.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        tabDoc.forEach(doc => {
            const docComp = doc.dataset.log;
            if (log === docComp) {
                doc.style.display = 'block';
            } else {
                doc.style.display = 'none';
            }
        });
    });
});
