document.addEventListener('DOMContentLoaded', async () => {
    const occasionSelect = document.getElementById('occasionSelect');
    const templateList = document.getElementById('templateList');
    const preview = document.getElementById('cardPreview');
    const form = document.getElementById('generatorForm');
    const senderInput = document.getElementById('senderName');
    const receiverInput = document.getElementById('receiverName');
    const messageInput = document.getElementById('message');
    let currentTemplate = null;

    // Load Occasions
    try {
        const response = await fetch('/api/occasions');
        const occasions = await response.json();
        occasionSelect.innerHTML = '<option value="">Select an Occasion</option>';
        occasions.forEach(occ => {
            const option = document.createElement('option');
            option.value = occ.id;
            option.textContent = occ.name;
            occasionSelect.appendChild(option);
        });
    } catch (err) {
        console.error('Failed to load occasions', err);
    }

    // Load Templates on Occasion Change
    occasionSelect.addEventListener('change', async (e) => {
        const occasionId = e.target.value;
        if (!occasionId) {
            templateList.innerHTML = '<p>Select an occasion first</p>';
            return;
        }

        try {
            const response = await fetch(`/api/occasions/${occasionId}/templates`);
            const templates = await response.json();

            templateList.innerHTML = '';
            if (templates.length === 0) {
                templateList.innerHTML = '<p>No templates found for this occasion.</p>';
                return;
            }

            templates.forEach(template => {
                const div = document.createElement('div');
                div.className = 'template-option';
                div.innerHTML = `<div>${template.name}</div>`; // In real app, show image
                div.onclick = () => selectTemplate(template, div);
                templateList.appendChild(div);
            });
        } catch (err) {
            console.error('Failed to load templates', err);
        }
    });

    function selectTemplate(template, element) {
        // Highlight selection
        document.querySelectorAll('.template-option').forEach(el => el.classList.remove('selected'));
        element.classList.add('selected');
        document.getElementById('selectedTemplateId').value = template.id;
        currentTemplate = template;
        updatePreview();
    }

    // Live Preview Update
    function updatePreview() {
        if (!currentTemplate) return;

        // Apply styles
        preview.style = currentTemplate.css_styles;

        // Inject content
        let html = currentTemplate.html_structure;
        html = html.replace(/{{sender_name}}/g, senderInput.value || '[Sender]');
        html = html.replace(/{{receiver_name}}/g, receiverInput.value || '[Receiver]');
        html = html.replace(/{{message}}/g, messageInput.value || '[Message]');

        preview.innerHTML = html;
    }

    [senderInput, receiverInput, messageInput].forEach(input => {
        input.addEventListener('input', updatePreview);
    });

    // Handle Form Submit (Save)
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        data.user_id = 1; // TODO: Get specific logged-in user ID
        data.date = new Date().toISOString().split('T')[0];

        try {
            const res = await fetch('/api/cards/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await res.json();
            if (res.ok) {
                alert('Card saved successfully!');
            } else {
                alert('Error: ' + result.error);
            }
        } catch (err) {
            console.error(err);
        }
    });

    // Handle Download
    document.getElementById('downloadBtn').addEventListener('click', () => {
        if (!currentTemplate) return alert('Please select a template first');

        html2canvas(preview).then(canvas => {
            const link = document.createElement('a');
            link.download = 'greeting-card.png';
            link.href = canvas.toDataURL();
            link.click();
        });
    });
});
