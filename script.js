const userInput = document.getElementById('userInput');
const dateInput = document.getElementById('dateInput');     // Novo
const locationInput = document.getElementById('locationInput'); // Novo
const addBtn = document.getElementById('addBtn');
const outputList = document.getElementById('outputList');

addBtn.addEventListener('click', addItem);

function addItem() {
    const itemText = userInput.value.trim();
    const itemDate = dateInput.value;                      // Captura a data
    const itemLocation = locationInput.value.trim();       // Captura o local
    
    // 1. Validação: Apenas o nome do evento e a data são obrigatórios
    if (itemText === "" || itemDate === "") {
        alert("Por favor, digite o nome do evento e a data.");
        return;
    }
    
    // 2. Formata a data para exibição (opcional, mas recomendado para melhor visualização)
    let formattedDate = '';
    try {
        const dateObj = new Date(itemDate + 'T00:00:00'); // Adiciona T00:00:00 para evitar problemas de fuso horário
        formattedDate = dateObj.toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch (e) {
        formattedDate = itemDate; // Usa a data original se a formatação falhar
    }

    // 3. Cria o novo elemento HTML para o evento
    const newItem = document.createElement('div');
    newItem.classList.add('item');

    // 4. Constrói o conteúdo, incluindo a data e o local
    // Use strong para o nome, e spans menores para os detalhes
    let contentHTML = `
        <div class="event-details">
            <strong>${itemText}</strong>
            <p class="date-info">📅 ${formattedDate}</p>
    `;
    
    if (itemLocation) {
        contentHTML += `<p class="location-info">📍 ${itemLocation}</p>`;
    }
    contentHTML += `</div>`;
    
    newItem.innerHTML = contentHTML;

    // 5. Cria o botão de Remover (lógica de remoção permanece a mesma)
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remover';
    removeBtn.style.cssText = 'background-color: #dc3545; color: white; border: none; padding: 5px; border-radius: 3px; cursor: pointer; margin-left: auto;';
    
    removeBtn.addEventListener('click', function() {
        outputList.removeChild(newItem);
    });
    
    newItem.appendChild(removeBtn);

    // 6. Adiciona o novo item à lista
    outputList.appendChild(newItem);

    // 7. Limpa os inputs
    userInput.value = '';
    dateInput.value = '';
    locationInput.value = '';
    userInput.focus();
}