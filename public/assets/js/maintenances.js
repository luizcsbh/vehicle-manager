// Gerenciamento de Manutenções

let editingMaintenanceId = null;

// Abrir modal de nova manutenção
function openMaintenanceModal() {
  editingMaintenanceId = null;
  showMaintenanceModal();
}

// Editar manutenção
async function editMaintenance(maintenanceId) {
  editingMaintenanceId = maintenanceId;
  const maintenance = appState.maintenances.find(m => m.id === maintenanceId);
  
  if (maintenance) {
    showMaintenanceModal(maintenance);
  }
}

// Mostrar modal de manutenção
function showMaintenanceModal(maintenance = null) {
  const modalOverlay = document.createElement('div');
  modalOverlay.className = 'modal-overlay active';
  modalOverlay.id = 'maintenanceModal';

  const isEdit = maintenance !== null;

  modalOverlay.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title">${isEdit ? 'Editar Manutenção' : 'Nova Manutenção'}</h2>
        <button class="modal-close" onclick="closeMaintenanceModal()">×</button>
      </div>

      <form id="maintenanceForm" class="modal-body">
        <div class="form-group">
          <label class="form-label" for="maintenanceVehicle">Veículo</label>
          <select id="maintenanceVehicle" class="form-control" required>
            <option value="">Selecione um veículo...</option>
            ${appState.vehicles.map(v => `
              <option value="${v.id}" ${maintenance && maintenance.vehicle_id === v.id ? 'selected' : ''}>
                ${sanitizeInput(v.name)} - ${v.brand} ${v.model}
              </option>
            `).join('')}
          </select>
          <div class="form-error" id="maintenanceVehicleError"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="maintenanceType">Tipo de Manutenção</label>
          <select id="maintenanceType" class="form-control" required>
            <option value="">Selecione...</option>
            <option value="Troca de Óleo" ${maintenance && maintenance.type === 'Troca de Óleo' ? 'selected' : ''}>Troca de Óleo</option>
            <option value="Filtro de Ar" ${maintenance && maintenance.type === 'Filtro de Ar' ? 'selected' : ''}>Filtro de Ar</option>
            <option value="Filtro de Combustível" ${maintenance && maintenance.type === 'Filtro de Combustível' ? 'selected' : ''}>Filtro de Combustível</option>
            <option value="Velas" ${maintenance && maintenance.type === 'Velas' ? 'selected' : ''}>Velas</option>
            <option value="Freios" ${maintenance && maintenance.type === 'Freios' ? 'selected' : ''}>Freios</option>
            <option value="Pneus" ${maintenance && maintenance.type === 'Pneus' ? 'selected' : ''}>Pneus</option>
            <option value="Alinhamento" ${maintenance && maintenance.type === 'Alinhamento' ? 'selected' : ''}>Alinhamento</option>
            <option value="Balanceamento" ${maintenance && maintenance.type === 'Balanceamento' ? 'selected' : ''}>Balanceamento</option>
            <option value="Bateria" ${maintenance && maintenance.type === 'Bateria' ? 'selected' : ''}>Bateria</option>
            <option value="Correia" ${maintenance && maintenance.type === 'Correia' ? 'selected' : ''}>Correia</option>
            <option value="Revisão Completa" ${maintenance && maintenance.type === 'Revisão Completa' ? 'selected' : ''}>Revisão Completa</option>
            <option value="Outro" ${maintenance && maintenance.type === 'Outro' ? 'selected' : ''}>Outro</option>
          </select>
          <div class="form-error" id="maintenanceTypeError"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="maintenanceDescription">Descrição</label>
          <input 
            type="text" 
            id="maintenanceDescription" 
            class="form-control" 
            placeholder="Detalhes da manutenção" 
            value="${maintenance ? sanitizeInput(maintenance.description) : ''}"
            required
          >
          <div class="form-error" id="maintenanceDescriptionError"></div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div class="form-group">
            <label class="form-label" for="maintenanceCost">Custo (R$)</label>
            <input 
              type="number" 
              id="maintenanceCost" 
              class="form-control" 
              placeholder="0.00" 
              step="0.01"
              value="${maintenance ? maintenance.cost : ''}"
              required
            >
            <div class="form-error" id="maintenanceCostError"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="maintenanceDate">Data</label>
            <input 
              type="date" 
              id="maintenanceDate" 
              class="form-control" 
              value="${maintenance ? maintenance.maintenance_date : new Date().toISOString().split('T')[0]}"
              required
            >
            <div class="form-error" id="maintenanceDateError"></div>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="maintenanceKm">KM do Veículo</label>
          <input 
            type="number" 
            id="maintenanceKm" 
            class="form-control" 
            placeholder="0" 
            value="${maintenance ? maintenance.km_at_maintenance : ''}"
            required
          >
          <div class="form-error" id="maintenanceKmError"></div>
        </div>

        <hr style="margin: 20px 0; border: none; border-top: 1px solid #dee2e6;">

        <h4 style="margin-bottom: 15px; font-weight: 600;">Próxima Manutenção (Opcional)</h4>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div class="form-group">
            <label class="form-label" for="nextMaintenanceKm">Próxima em KM</label>
            <input 
              type="number" 
              id="nextMaintenanceKm" 
              class="form-control" 
              placeholder="0" 
              value="${maintenance && maintenance.next_maintenance_km ? maintenance.next_maintenance_km : ''}"
            >
          </div>

          <div class="form-group">
            <label class="form-label" for="nextMaintenanceDate">Próxima em Data</label>
            <input 
              type="date" 
              id="nextMaintenanceDate" 
              class="form-control" 
              value="${maintenance && maintenance.next_maintenance_date ? maintenance.next_maintenance_date : ''}"
            >
          </div>
        </div>

        <div id="maintenanceMessage" class="alert hidden"></div>
      </form>

      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeMaintenanceModal()">Cancelar</button>
        <button class="btn btn-primary" onclick="saveMaintenance()">
          ${isEdit ? 'Atualizar' : 'Criar'} Manutenção
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(modalOverlay);

  // Event listener para fechar ao clicar fora
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeMaintenanceModal();
    }
  });
}

// Fechar modal de manutenção
function closeMaintenanceModal() {
  const modal = document.getElementById('maintenanceModal');
  if (modal) {
    modal.remove();
  }
  editingMaintenanceId = null;
}

// Salvar manutenção
async function saveMaintenance() {
  const vehicleId = document.getElementById('maintenanceVehicle').value;
  const type = document.getElementById('maintenanceType').value;
  const description = document.getElementById('maintenanceDescription').value.trim();
  const cost = parseFloat(document.getElementById('maintenanceCost').value);
  const date = document.getElementById('maintenanceDate').value;
  const km = parseInt(document.getElementById('maintenanceKm').value);
  const nextKm = document.getElementById('nextMaintenanceKm').value ? parseInt(document.getElementById('nextMaintenanceKm').value) : null;
  const nextDate = document.getElementById('nextMaintenanceDate').value || null;

  // Limpar erros
  document.querySelectorAll('.form-error').forEach(el => el.textContent = '');

  // Validações
  if (!vehicleId) {
    document.getElementById('maintenanceVehicleError').textContent = 'Veículo é obrigatório';
    return;
  }
  if (!type) {
    document.getElementById('maintenanceTypeError').textContent = 'Tipo de manutenção é obrigatório';
    return;
  }
  if (!description) {
    document.getElementById('maintenanceDescriptionError').textContent = 'Descrição é obrigatória';
    return;
  }
  if (!cost || cost <= 0) {
    document.getElementById('maintenanceCostError').textContent = 'Custo deve ser maior que zero';
    return;
  }
  if (!date) {
    document.getElementById('maintenanceDateError').textContent = 'Data é obrigatória';
    return;
  }
  if (!km || km < 0) {
    document.getElementById('maintenanceKmError').textContent = 'KM é obrigatório';
    return;
  }

  const messageDiv = document.getElementById('maintenanceMessage');

  try {
    let result;

    if (editingMaintenanceId) {
      result = await updateMaintenance(editingMaintenanceId, {
        vehicle_id: vehicleId,
        type,
        description,
        cost,
        maintenance_date: date,
        km_at_maintenance: km,
        next_maintenance_km: nextKm,
        next_maintenance_date: nextDate
      });
    } else {
      result = await createMaintenance(currentUser.id, {
        vehicle_id: vehicleId,
        type,
        description,
        cost,
        maintenance_date: date,
        km_at_maintenance: km,
        next_maintenance_km: nextKm,
        next_maintenance_date: nextDate
      });
    }

    if (result.success) {
      messageDiv.className = 'alert alert-success';
      messageDiv.innerHTML = `<i class="bi bi-check-circle"></i> <span>Manutenção ${editingMaintenanceId ? 'atualizada' : 'criada'} com sucesso!</span>`;
      messageDiv.classList.remove('hidden');

      setTimeout(() => {
        closeMaintenanceModal();
        loadMaintenances();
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
