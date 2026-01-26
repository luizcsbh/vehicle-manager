// Gerenciamento de Veículos

let editingVehicleId = null;

// Abrir modal de novo veículo
function openVehicleModal() {
  editingVehicleId = null;
  showVehicleModal();
}

// Editar veículo
async function editVehicle(vehicleId) {
  editingVehicleId = vehicleId;
  const vehicle = appState.vehicles.find(v => v.id === vehicleId);
  
  if (vehicle) {
    showVehicleModal(vehicle);
  }
}

// Mostrar modal de veículo
function showVehicleModal(vehicle = null) {
  const modalOverlay = document.createElement('div');
  modalOverlay.className = 'modal-overlay active';
  modalOverlay.id = 'vehicleModal';

  const isEdit = vehicle !== null;

  modalOverlay.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title">${isEdit ? 'Editar Veículo' : 'Novo Veículo'}</h2>
        <button class="modal-close" onclick="closeVehicleModal()">×</button>
      </div>

      <form id="vehicleForm" class="modal-body">
        <div class="form-group">
          <label class="form-label" for="vehicleName">Nome do Veículo</label>
          <input 
            type="text" 
            id="vehicleName" 
            class="form-control" 
            placeholder="Ex: Meu Carro" 
            value="${vehicle ? sanitizeInput(vehicle.name) : ''}"
            required
          >
          <div class="form-error" id="vehicleNameError"></div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div class="form-group">
            <label class="form-label" for="vehicleBrand">Marca</label>
            <input 
              type="text" 
              id="vehicleBrand" 
              class="form-control" 
              placeholder="Ex: Toyota" 
              value="${vehicle ? sanitizeInput(vehicle.brand) : ''}"
              required
            >
            <div class="form-error" id="vehicleBrandError"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="vehicleModel">Modelo</label>
            <input 
              type="text" 
              id="vehicleModel" 
              class="form-control" 
              placeholder="Ex: Corolla" 
              value="${vehicle ? sanitizeInput(vehicle.model) : ''}"
              required
            >
            <div class="form-error" id="vehicleModelError"></div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div class="form-group">
            <label class="form-label" for="vehicleYear">Ano</label>
            <input 
              type="number" 
              id="vehicleYear" 
              class="form-control" 
              placeholder="2024" 
              value="${vehicle ? vehicle.year : ''}"
              required
            >
            <div class="form-error" id="vehicleYearError"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="vehiclePlate">Placa</label>
            <input 
              type="text" 
              id="vehiclePlate" 
              class="form-control" 
              placeholder="ABC-1234" 
              value="${vehicle ? sanitizeInput(vehicle.plate) : ''}"
              required
            >
            <div class="form-error" id="vehiclePlateError"></div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div class="form-group">
            <label class="form-label" for="vehicleKm">KM Atual</label>
            <input 
              type="number" 
              id="vehicleKm" 
              class="form-control" 
              placeholder="0" 
              value="${vehicle ? vehicle.current_km : '0'}"
              required
            >
            <div class="form-error" id="vehicleKmError"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="vehicleFuel">Combustível</label>
            <select id="vehicleFuel" class="form-control" required>
              <option value="">Selecione...</option>
              <option value="Gasolina" ${vehicle && vehicle.fuel_type === 'Gasolina' ? 'selected' : ''}>Gasolina</option>
              <option value="Diesel" ${vehicle && vehicle.fuel_type === 'Diesel' ? 'selected' : ''}>Diesel</option>
              <option value="Álcool" ${vehicle && vehicle.fuel_type === 'Álcool' ? 'selected' : ''}>Álcool</option>
              <option value="Híbrido" ${vehicle && vehicle.fuel_type === 'Híbrido' ? 'selected' : ''}>Híbrido</option>
              <option value="Elétrico" ${vehicle && vehicle.fuel_type === 'Elétrico' ? 'selected' : ''}>Elétrico</option>
            </select>
            <div class="form-error" id="vehicleFuelError"></div>
          </div>
        </div>

        <div id="vehicleMessage" class="alert hidden"></div>
      </form>

      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeVehicleModal()">Cancelar</button>
        <button class="btn btn-primary" onclick="saveVehicle()">
          ${isEdit ? 'Atualizar' : 'Criar'} Veículo
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(modalOverlay);

  // Event listener para fechar ao clicar fora
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeVehicleModal();
    }
  });
}

// Fechar modal de veículo
function closeVehicleModal() {
  const modal = document.getElementById('vehicleModal');
  if (modal) {
    modal.remove();
  }
  editingVehicleId = null;
}

// Salvar veículo
async function saveVehicle() {
  const name = document.getElementById('vehicleName').value.trim();
  const brand = document.getElementById('vehicleBrand').value.trim();
  const model = document.getElementById('vehicleModel').value.trim();
  const year = parseInt(document.getElementById('vehicleYear').value);
  const plate = document.getElementById('vehiclePlate').value.trim();
  const currentKm = parseInt(document.getElementById('vehicleKm').value) || 0;
  const fuelType = document.getElementById('vehicleFuel').value;

  // Limpar erros
  document.querySelectorAll('.form-error').forEach(el => el.textContent = '');

  // Validações
  if (!name) {
    document.getElementById('vehicleNameError').textContent = 'Nome é obrigatório';
    return;
  }
  if (!brand) {
    document.getElementById('vehicleBrandError').textContent = 'Marca é obrigatória';
    return;
  }
  if (!model) {
    document.getElementById('vehicleModelError').textContent = 'Modelo é obrigatório';
    return;
  }
  if (!year || year < 1900 || year > new Date().getFullYear() + 1) {
    document.getElementById('vehicleYearError').textContent = 'Ano inválido';
    return;
  }
  if (!plate) {
    document.getElementById('vehiclePlateError').textContent = 'Placa é obrigatória';
    return;
  }
  if (!fuelType) {
    document.getElementById('vehicleFuelError').textContent = 'Combustível é obrigatório';
    return;
  }

  const messageDiv = document.getElementById('vehicleMessage');

  try {
    let result;

    if (editingVehicleId) {
      result = await updateVehicle(editingVehicleId, {
        name,
        brand,
        model,
        year,
        plate,
        current_km: currentKm,
        fuel_type: fuelType
      });
    } else {
      result = await createVehicle(currentUser.id, {
        name,
        brand,
        model,
        year,
        plate,
        current_km: currentKm,
        fuel_type: fuelType
      });
    }

    if (result.success) {
      messageDiv.className = 'alert alert-success';
      messageDiv.innerHTML = `<i class="bi bi-check-circle"></i> <span>Veículo ${editingVehicleId ? 'atualizado' : 'criado'} com sucesso!</span>`;
      messageDiv.classList.remove('hidden');

      setTimeout(() => {
        closeVehicleModal();
        loadVehicles();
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
