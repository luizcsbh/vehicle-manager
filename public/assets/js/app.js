// Aplicação Principal - Gerenciador de Gastos Veiculares

// Estado global
let appState = {
  vehicles: [],
  expenses: [],
  maintenances: [],
  alerts: [],
  selectedVehicle: null
};

// Carregar dashboard
async function loadDashboard() {
  document.getElementById('pageTitle').textContent = 'Dashboard';
  
  const pageContent = document.getElementById('pageContent');
  pageContent.innerHTML = '<div class="spinner"></div> Carregando...';

  try {
    const vehicles = await getUserVehicles(currentUser.id);
    const expenses = await getUserExpenses(currentUser.id);
    const maintenances = await getUserMaintenances(currentUser.id);
    const alerts = await getUserAlerts(currentUser.id);
    const stats = await getExpenseStats(currentUser.id);

    appState.vehicles = vehicles;
    appState.expenses = expenses;
    appState.maintenances = maintenances;
    appState.alerts = alerts;

    const unreadAlerts = alerts.filter(a => !a.is_read).length;

    pageContent.innerHTML = `
      <div class="dashboard-grid">
        <div class="stat-card">
          <div class="stat-label">Total de Gastos</div>
          <div class="stat-value">R$ ${stats.total.toFixed(2)}</div>
          <div class="stat-change">${vehicles.length} veículos</div>
        </div>

        <div class="stat-card">
          <div class="stat-label">Gastos Este Mês</div>
          <div class="stat-value">R$ ${getCurrentMonthExpenses(stats.monthly).toFixed(2)}</div>
          <div class="stat-change">${expenses.length} registros</div>
        </div>

        <div class="stat-card">
          <div class="stat-label">Alertas Pendentes</div>
          <div class="stat-value">${unreadAlerts}</div>
          <div class="stat-change">${alerts.length} total</div>
        </div>

        <div class="stat-card">
          <div class="stat-label">Manutenções Registradas</div>
          <div class="stat-value">${maintenances.length}</div>
          <div class="stat-change">Histórico completo</div>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Veículos Cadastrados</h3>
            <button class="btn btn-primary btn-sm" onclick="openVehicleModal()">
              <i class="bi bi-plus"></i> Novo
            </button>
          </div>
          <div class="card-body">
            ${vehicles.length === 0 ? 
              '<p class="text-muted">Nenhum veículo cadastrado</p>' :
              `<ul class="list-group">
                ${vehicles.map(v => `
                  <li class="list-group-item">
                    <div>
                      <div class="list-group-item-title">${sanitizeInput(v.name)}</div>
                      <div class="list-group-item-text">${v.brand} ${v.model} (${v.year})</div>
                      <div class="list-group-item-text">KM: ${v.current_km}</div>
                    </div>
                  </li>
                `).join('')}
              </ul>`
            }
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Últimos Gastos</h3>
            <button class="btn btn-primary btn-sm" onclick="openExpenseModal()">
              <i class="bi bi-plus"></i> Novo
            </button>
          </div>
          <div class="card-body">
            ${expenses.length === 0 ? 
              '<p class="text-muted">Nenhum gasto registrado</p>' :
              `<ul class="list-group">
                ${expenses.slice(0, 5).map(e => `
                  <li class="list-group-item">
                    <div>
                      <div class="list-group-item-title">${sanitizeInput(e.type)}</div>
                      <div class="list-group-item-text">${new Date(e.expense_date).toLocaleDateString('pt-BR')}</div>
                    </div>
                    <div class="text-primary" style="font-weight: 600;">R$ ${e.amount}</div>
                  </li>
                `).join('')}
              </ul>`
            }
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Alertas Recentes</h3>
          </div>
          <div class="card-body">
            ${alerts.length === 0 ? 
              '<p class="text-muted">Nenhum alerta</p>' :
              `<ul class="list-group">
                ${alerts.slice(0, 5).map(a => `
                  <li class="list-group-item" style="opacity: ${a.is_read ? 0.6 : 1};">
                    <div>
                      <div class="list-group-item-title">${sanitizeInput(a.title)}</div>
                      <div class="list-group-item-text">${sanitizeInput(a.description)}</div>
                    </div>
                    <span class="badge ${a.is_read ? 'badge-secondary' : 'badge-warning'}">
                      ${a.is_read ? 'Lido' : 'Novo'}
                    </span>
                  </li>
                `).join('')}
              </ul>`
            }
          </div>
        </div>
      </div>
    `;

    // Atualizar contador de alertas
    if (unreadAlerts > 0) {
      document.getElementById('alertCount').textContent = unreadAlerts;
      document.getElementById('alertCount').style.display = 'inline-block';
    } else {
      document.getElementById('alertCount').style.display = 'none';
    }
  } catch (error) {
    pageContent.innerHTML = `<div class="alert alert-danger"><i class="bi bi-exclamation-circle"></i> Erro ao carregar dashboard: ${error.message}</div>`;
  }
}

// Carregar página de veículos
async function loadVehicles() {
  document.getElementById('pageTitle').textContent = 'Veículos';
  
  const pageContent = document.getElementById('pageContent');
  pageContent.innerHTML = '<div class="spinner"></div> Carregando...';

  try {
    const vehicles = await getUserVehicles(currentUser.id);
    appState.vehicles = vehicles;

    pageContent.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Meus Veículos</h3>
          <button class="btn btn-primary" onclick="openVehicleModal()">
            <i class="bi bi-plus"></i> Novo Veículo
          </button>
        </div>
        <div class="card-body">
          ${vehicles.length === 0 ? 
            '<p class="text-muted">Nenhum veículo cadastrado. Adicione um novo veículo para começar.</p>' :
            `<table class="table table-striped">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Marca/Modelo</th>
                  <th>Placa</th>
                  <th>KM Atual</th>
                  <th>Combustível</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                ${vehicles.map(v => `
                  <tr>
                    <td>${sanitizeInput(v.name)}</td>
                    <td>${v.brand} ${v.model} (${v.year})</td>
                    <td>${v.plate}</td>
                    <td>${v.current_km}</td>
                    <td>${v.fuel_type}</td>
                    <td>
                      <button class="btn btn-primary btn-sm" onclick="editVehicle('${v.id}')">
                        <i class="bi bi-pencil"></i>
                      </button>
                      <button class="btn btn-danger btn-sm" onclick="deleteVehicleConfirm('${v.id}')">
                        <i class="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>`
          }
        </div>
      </div>
    `;
  } catch (error) {
    pageContent.innerHTML = `<div class="alert alert-danger"><i class="bi bi-exclamation-circle"></i> Erro ao carregar veículos: ${error.message}</div>`;
  }
}

// Carregar página de gastos
async function loadExpenses() {
  document.getElementById('pageTitle').textContent = 'Gastos';
  
  const pageContent = document.getElementById('pageContent');
  pageContent.innerHTML = '<div class="spinner"></div> Carregando...';

  try {
    const expenses = await getUserExpenses(currentUser.id);
    appState.expenses = expenses;

    pageContent.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Registro de Gastos</h3>
          <button class="btn btn-primary" onclick="openExpenseModal()">
            <i class="bi bi-plus"></i> Novo Gasto
          </button>
        </div>
        <div class="card-body">
          ${expenses.length === 0 ? 
            '<p class="text-muted">Nenhum gasto registrado.</p>' :
            `<table class="table table-striped">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Tipo</th>
                  <th>Descrição</th>
                  <th>Valor</th>
                  <th>KM</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                ${expenses.map(e => `
                  <tr>
                    <td>${new Date(e.expense_date).toLocaleDateString('pt-BR')}</td>
                    <td>${sanitizeInput(e.type)}</td>
                    <td>${sanitizeInput(e.description)}</td>
                    <td class="text-primary" style="font-weight: 600;">R$ ${e.amount}</td>
                    <td>${e.km_at_expense || '-'}</td>
                    <td>
                      <button class="btn btn-primary btn-sm" onclick="editExpense('${e.id}')">
                        <i class="bi bi-pencil"></i>
                      </button>
                      <button class="btn btn-danger btn-sm" onclick="deleteExpenseConfirm('${e.id}')">
                        <i class="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>`
          }
        </div>
      </div>
    `;
  } catch (error) {
    pageContent.innerHTML = `<div class="alert alert-danger"><i class="bi bi-exclamation-circle"></i> Erro ao carregar gastos: ${error.message}</div>`;
  }
}

// Carregar página de manutenções
async function loadMaintenances() {
  document.getElementById('pageTitle').textContent = 'Manutenções';
  
  const pageContent = document.getElementById('pageContent');
  pageContent.innerHTML = '<div class="spinner"></div> Carregando...';

  try {
    const maintenances = await getUserMaintenances(currentUser.id);
    appState.maintenances = maintenances;

    pageContent.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Registro de Manutenções</h3>
          <button class="btn btn-primary" onclick="openMaintenanceModal()">
            <i class="bi bi-plus"></i> Nova Manutenção
          </button>
        </div>
        <div class="card-body">
          ${maintenances.length === 0 ? 
            '<p class="text-muted">Nenhuma manutenção registrada.</p>' :
            `<table class="table table-striped">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Tipo</th>
                  <th>Descrição</th>
                  <th>Custo</th>
                  <th>KM</th>
                  <th>Próxima (KM)</th>
                  <th>Próxima (Data)</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                ${maintenances.map(m => `
                  <tr>
                    <td>${new Date(m.maintenance_date).toLocaleDateString('pt-BR')}</td>
                    <td>${sanitizeInput(m.type)}</td>
                    <td>${sanitizeInput(m.description)}</td>
                    <td class="text-primary" style="font-weight: 600;">R$ ${m.cost}</td>
                    <td>${m.km_at_maintenance}</td>
                    <td>${m.next_maintenance_km || '-'}</td>
                    <td>${m.next_maintenance_date ? new Date(m.next_maintenance_date).toLocaleDateString('pt-BR') : '-'}</td>
                    <td>
                      <button class="btn btn-primary btn-sm" onclick="editMaintenance('${m.id}')">
                        <i class="bi bi-pencil"></i>
                      </button>
                      <button class="btn btn-danger btn-sm" onclick="deleteMaintenanceConfirm('${m.id}')">
                        <i class="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>`
          }
        </div>
      </div>
    `;
  } catch (error) {
    pageContent.innerHTML = `<div class="alert alert-danger"><i class="bi bi-exclamation-circle"></i> Erro ao carregar manutenções: ${error.message}</div>`;
  }
}

// Carregar página de alertas
async function loadAlerts() {
  document.getElementById('pageTitle').textContent = 'Alertas';
  
  const pageContent = document.getElementById('pageContent');
  pageContent.innerHTML = '<div class="spinner"></div> Carregando...';

  try {
    const alerts = await getUserAlerts(currentUser.id);
    appState.alerts = alerts;

    const unreadAlerts = alerts.filter(a => !a.is_read);
    const readAlerts = alerts.filter(a => a.is_read);

    pageContent.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Alertas do Sistema</h3>
          <span class="badge badge-primary">${unreadAlerts.length} novos</span>
        </div>
        <div class="card-body">
          ${alerts.length === 0 ? 
            '<p class="text-muted">Nenhum alerta.</p>' :
            `
              ${unreadAlerts.length > 0 ? `
                <h4 style="margin-bottom: 15px; font-weight: 600;">Novos Alertas</h4>
                <ul class="list-group" style="margin-bottom: 20px;">
                  ${unreadAlerts.map(a => `
                    <li class="list-group-item">
                      <div>
                        <div class="list-group-item-title">${sanitizeInput(a.title)}</div>
                        <div class="list-group-item-text">${sanitizeInput(a.description)}</div>
                        <div class="list-group-item-text">
                          ${a.due_date ? 'Vencimento: ' + new Date(a.due_date).toLocaleDateString('pt-BR') : ''}
                          ${a.due_km ? ' | KM: ' + a.due_km : ''}
                        </div>
                      </div>
                      <div style="display: flex; gap: 10px;">
                        <button class="btn btn-success btn-sm" onclick="markAlertRead('${a.id}')">
                          <i class="bi bi-check"></i> Marcar como lido
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="deleteAlertConfirm('${a.id}')">
                          <i class="bi bi-trash"></i>
                        </button>
                      </div>
                    </li>
                  `).join('')}
                </ul>
              ` : ''}

              ${readAlerts.length > 0 ? `
                <h4 style="margin-bottom: 15px; font-weight: 600;">Alertas Lidos</h4>
                <ul class="list-group">
                  ${readAlerts.map(a => `
                    <li class="list-group-item" style="opacity: 0.6;">
                      <div>
                        <div class="list-group-item-title">${sanitizeInput(a.title)}</div>
                        <div class="list-group-item-text">${sanitizeInput(a.description)}</div>
                      </div>
                      <button class="btn btn-danger btn-sm" onclick="deleteAlertConfirm('${a.id}')">
                        <i class="bi bi-trash"></i>
                      </button>
                    </li>
                  `).join('')}
                </ul>
              ` : ''}
            `
          }
        </div>
      </div>
    `;

    // Atualizar contador
    const unreadCount = unreadAlerts.length;
    if (unreadCount > 0) {
      document.getElementById('alertCount').textContent = unreadCount;
      document.getElementById('alertCount').style.display = 'inline-block';
    } else {
      document.getElementById('alertCount').style.display = 'none';
    }
  } catch (error) {
    pageContent.innerHTML = `<div class="alert alert-danger"><i class="bi bi-exclamation-circle"></i> Erro ao carregar alertas: ${error.message}</div>`;
  }
}

// Funções auxiliares
function getCurrentMonthExpenses(monthlyStats) {
  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  return monthlyStats[currentMonth] || 0;
}

function showMessage(message, type = 'success') {
  const messageDiv = document.createElement('div');
  messageDiv.className = `alert alert-${type}`;
  messageDiv.innerHTML = `
    <i class="bi bi-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
    <span>${message}</span>
  `;
  
  const pageContent = document.getElementById('pageContent');
  pageContent.insertBefore(messageDiv, pageContent.firstChild);
  
  setTimeout(() => messageDiv.remove(), 3000);
}

// Confirmações de exclusão
async function deleteVehicleConfirm(vehicleId) {
  if (confirm('Tem certeza que deseja deletar este veículo?')) {
    const result = await deleteVehicle(vehicleId);
    if (result.success) {
      showMessage('Veículo deletado com sucesso!');
      loadVehicles();
    } else {
      showMessage('Erro ao deletar veículo: ' + result.error, 'danger');
    }
  }
}

async function deleteExpenseConfirm(expenseId) {
  if (confirm('Tem certeza que deseja deletar este gasto?')) {
    const result = await deleteExpense(expenseId);
    if (result.success) {
      showMessage('Gasto deletado com sucesso!');
      loadExpenses();
    } else {
      showMessage('Erro ao deletar gasto: ' + result.error, 'danger');
    }
  }
}

async function deleteMaintenanceConfirm(maintenanceId) {
  if (confirm('Tem certeza que deseja deletar esta manutenção?')) {
    const result = await deleteMaintenance(maintenanceId);
    if (result.success) {
      showMessage('Manutenção deletada com sucesso!');
      loadMaintenances();
    } else {
      showMessage('Erro ao deletar manutenção: ' + result.error, 'danger');
    }
  }
}

async function deleteAlertConfirm(alertId) {
  if (confirm('Tem certeza que deseja deletar este alerta?')) {
    const result = await deleteAlert(alertId);
    if (result.success) {
      showMessage('Alerta deletado com sucesso!');
      loadAlerts();
    } else {
      showMessage('Erro ao deletar alerta: ' + result.error, 'danger');
    }
  }
}

async function markAlertRead(alertId) {
  const result = await markAlertAsRead(alertId);
  if (result.success) {
    loadAlerts();
  } else {
    showMessage('Erro ao marcar alerta como lido: ' + result.error, 'danger');
  }
}
