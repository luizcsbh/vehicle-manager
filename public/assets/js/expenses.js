// Gerenciamento de Gastos

let editingExpenseId = null;

// Abrir modal de novo gasto
function openExpenseModal() {
  editingExpenseId = null;
  showExpenseModal();
}

// Editar gasto
async function editExpense(expenseId) {
  editingExpenseId = expenseId;
  const expense = appState.expenses.find(e => e.id === expenseId);
  
  if (expense) {
    showExpenseModal(expense);
  }
}

// Mostrar modal de gasto
function showExpenseModal(expense = null) {
  const modalOverlay = document.createElement('div');
  modalOverlay.className = 'modal-overlay active';
  modalOverlay.id = 'expenseModal';

  const isEdit = expense !== null;

  modalOverlay.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title">${isEdit ? 'Editar Gasto' : 'Novo Gasto'}</h2>
        <button class="modal-close" onclick="closeExpenseModal()">×</button>
      </div>

      <form id="expenseForm" class="modal-body">
        <div class="form-group">
          <label class="form-label" for="expenseVehicle">Veículo</label>
          <select id="expenseVehicle" class="form-control" required>
            <option value="">Selecione um veículo...</option>
            ${appState.vehicles.map(v => `
              <option value="${v.id}" ${expense && expense.vehicle_id === v.id ? 'selected' : ''}>
                ${sanitizeInput(v.name)} - ${v.brand} ${v.model}
              </option>
            `).join('')}
          </select>
          <div class="form-error" id="expenseVehicleError"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="expenseType">Tipo de Gasto</label>
          <select id="expenseType" class="form-control" required>
            <option value="">Selecione...</option>
            <option value="Combustível" ${expense && expense.type === 'Combustível' ? 'selected' : ''}>Combustível</option>
            <option value="Manutenção" ${expense && expense.type === 'Manutenção' ? 'selected' : ''}>Manutenção</option>
            <option value="Seguro" ${expense && expense.type === 'Seguro' ? 'selected' : ''}>Seguro</option>
            <option value="IPVA" ${expense && expense.type === 'IPVA' ? 'selected' : ''}>IPVA</option>
            <option value="Licenciamento" ${expense && expense.type === 'Licenciamento' ? 'selected' : ''}>Licenciamento</option>
            <option value="Reparo" ${expense && expense.type === 'Reparo' ? 'selected' : ''}>Reparo</option>
            <option value="Limpeza" ${expense && expense.type === 'Limpeza' ? 'selected' : ''}>Limpeza</option>
            <option value="Estacionamento" ${expense && expense.type === 'Estacionamento' ? 'selected' : ''}>Estacionamento</option>
            <option value="Pedágio" ${expense && expense.type === 'Pedágio' ? 'selected' : ''}>Pedágio</option>
            <option value="Outro" ${expense && expense.type === 'Outro' ? 'selected' : ''}>Outro</option>
          </select>
          <div class="form-error" id="expenseTypeError"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="expenseDescription">Descrição</label>
          <input 
            type="text" 
            id="expenseDescription" 
            class="form-control" 
            placeholder="Ex: Troca de óleo" 
            value="${expense ? sanitizeInput(expense.description) : ''}"
            required
          >
          <div class="form-error" id="expenseDescriptionError"></div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div class="form-group">
            <label class="form-label" for="expenseAmount">Valor (R$)</label>
            <input 
              type="number" 
              id="expenseAmount" 
              class="form-control" 
              placeholder="0.00" 
              step="0.01"
              value="${expense ? expense.amount : ''}"
              required
            >
            <div class="form-error" id="expenseAmountError"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="expenseDate">Data</label>
            <input 
              type="date" 
              id="expenseDate" 
              class="form-control" 
              value="${expense ? expense.expense_date : new Date().toISOString().split('T')[0]}"
              required
            >
            <div class="form-error" id="expenseDateError"></div>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="expenseKm">KM do Veículo (opcional)</label>
          <input 
            type="number" 
            id="expenseKm" 
            class="form-control" 
            placeholder="0" 
            value="${expense && expense.km_at_expense ? expense.km_at_expense : ''}"
          >
          <div class="form-error" id="expenseKmError"></div>
        </div>

        <div id="expenseMessage" class="alert hidden"></div>
      </form>

      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeExpenseModal()">Cancelar</button>
        <button class="btn btn-primary" onclick="saveExpense()">
          ${isEdit ? 'Atualizar' : 'Criar'} Gasto
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(modalOverlay);

  // Event listener para fechar ao clicar fora
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeExpenseModal();
    }
  });
}

// Fechar modal de gasto
function closeExpenseModal() {
  const modal = document.getElementById('expenseModal');
  if (modal) {
    modal.remove();
  }
  editingExpenseId = null;
}

// Salvar gasto
async function saveExpense() {
  const vehicleId = document.getElementById('expenseVehicle').value;
  const type = document.getElementById('expenseType').value;
  const description = document.getElementById('expenseDescription').value.trim();
  const amount = parseFloat(document.getElementById('expenseAmount').value);
  const date = document.getElementById('expenseDate').value;
  const km = document.getElementById('expenseKm').value ? parseInt(document.getElementById('expenseKm').value) : null;

  // Limpar erros
  document.querySelectorAll('.form-error').forEach(el => el.textContent = '');

  // Validações
  if (!vehicleId) {
    document.getElementById('expenseVehicleError').textContent = 'Veículo é obrigatório';
    return;
  }
  if (!type) {
    document.getElementById('expenseTypeError').textContent = 'Tipo de gasto é obrigatório';
    return;
  }
  if (!description) {
    document.getElementById('expenseDescriptionError').textContent = 'Descrição é obrigatória';
    return;
  }
  if (!amount || amount <= 0) {
    document.getElementById('expenseAmountError').textContent = 'Valor deve ser maior que zero';
    return;
  }
  if (!date) {
    document.getElementById('expenseDateError').textContent = 'Data é obrigatória';
    return;
  }

  const messageDiv = document.getElementById('expenseMessage');

  try {
    let result;

    if (editingExpenseId) {
      result = await updateExpense(editingExpenseId, {
        vehicle_id: vehicleId,
        type,
        description,
        amount,
        expense_date: date,
        km_at_expense: km
      });
    } else {
      result = await createExpense(currentUser.id, {
        vehicle_id: vehicleId,
        type,
        description,
        amount,
        expense_date: date,
        km_at_expense: km
      });
    }

    if (result.success) {
      messageDiv.className = 'alert alert-success';
      messageDiv.innerHTML = `<i class="bi bi-check-circle"></i> <span>Gasto ${editingExpenseId ? 'atualizado' : 'criado'} com sucesso!</span>`;
      messageDiv.classList.remove('hidden');

      setTimeout(() => {
        closeExpenseModal();
        loadExpenses();
      }, 1000);
    } else {
      messageDiv.className = 'alert alert-danger';
      messageDiv.innerHTML = `<i class="bi bi-exclamation-circle"></i> <span>${result.error}</span>`;
      messageDiv.classList.remove('hidden');
    }
  } catch (error) {
    messageDiv.className = 'alert alert-danger';
    messageDiv.innerHTML = `<i class="bi bi-exclamation-circle"></i> <span>Erro: ${error.message}</span>`;
    messageDiv.classList.remove('hidden');
  }
}
