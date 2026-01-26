// Dashboard - Estatísticas e Gráficos

// Função para calcular estatísticas por veículo
function calculateVehicleStats(vehicleId) {
  const expenses = appState.expenses.filter(e => e.vehicle_id === vehicleId);
  const maintenances = appState.maintenances.filter(m => m.vehicle_id === vehicleId);

  let totalExpenses = 0;
  let totalMaintenance = 0;
  let fuelExpenses = 0;
  let otherExpenses = 0;

  expenses.forEach(e => {
    totalExpenses += parseFloat(e.amount);
    if (e.type === 'Combustível') {
      fuelExpenses += parseFloat(e.amount);
    } else {
      otherExpenses += parseFloat(e.amount);
    }
  });

  maintenances.forEach(m => {
    totalMaintenance += parseFloat(m.cost);
  });

  return {
    totalExpenses,
    totalMaintenance,
    fuelExpenses,
    otherExpenses,
    total: totalExpenses + totalMaintenance,
    expenseCount: expenses.length,
    maintenanceCount: maintenances.length
  };
}

// Função para calcular gastos por mês
function calculateMonthlyExpenses() {
  const monthly = {};

  appState.expenses.forEach(e => {
    const month = e.expense_date.substring(0, 7);
    monthly[month] = (monthly[month] || 0) + parseFloat(e.amount);
  });

  return monthly;
}

// Função para calcular gastos por tipo
function calculateExpensesByType() {
  const byType = {};

  appState.expenses.forEach(e => {
    byType[e.type] = (byType[e.type] || 0) + parseFloat(e.amount);
  });

  return byType;
}

// Função para obter alertas por status
function getAlertsByStatus() {
  const unread = appState.alerts.filter(a => !a.is_read).length;
  const read = appState.alerts.filter(a => a.is_read).length;

  return { unread, read };
}

// Função para calcular próximas manutenções
function getUpcomingMaintenances() {
  const upcoming = [];
  const today = new Date();

  appState.maintenances.forEach(m => {
    if (m.next_maintenance_date) {
      const nextDate = new Date(m.next_maintenance_date);
      const daysUntil = Math.ceil((nextDate - today) / (1000 * 60 * 60 * 24));
      
      if (daysUntil >= 0 && daysUntil <= 30) {
        upcoming.push({
          ...m,
          daysUntil,
          vehicle: appState.vehicles.find(v => v.id === m.vehicle_id)
        });
      }
    }
  });

  return upcoming.sort((a, b) => a.daysUntil - b.daysUntil);
}

// Função para calcular consumo de combustível
function calculateFuelConsumption() {
  const consumption = {};

  appState.vehicles.forEach(vehicle => {
    const expenses = appState.expenses.filter(e => e.vehicle_id === vehicle.id && e.type === 'Combustível');
    const maintenances = appState.maintenances.filter(m => m.vehicle_id === vehicle.id);

    let totalFuel = 0;
    let totalKm = 0;

    expenses.forEach(e => {
      totalFuel += parseFloat(e.amount);
    });

    if (maintenances.length > 0) {
      const lastMaintenance = maintenances[maintenances.length - 1];
      totalKm = vehicle.current_km - lastMaintenance.km_at_maintenance;
    }

    consumption[vehicle.id] = {
      vehicle: vehicle.name,
      totalFuel,
      totalKm,
      avgCost: totalKm > 0 ? (totalFuel / totalKm).toFixed(2) : 0
    };
  });

  return consumption;
}

// Função para gerar relatório de gastos
function generateExpenseReport() {
  const report = {
    period: new Date().toLocaleDateString('pt-BR'),
    totalVehicles: appState.vehicles.length,
    totalExpenses: 0,
    totalMaintenance: 0,
    expenseCount: appState.expenses.length,
    maintenanceCount: appState.maintenances.length,
    byVehicle: {}
  };

  appState.vehicles.forEach(vehicle => {
    const stats = calculateVehicleStats(vehicle.id);
    report.byVehicle[vehicle.name] = stats;
    report.totalExpenses += stats.totalExpenses;
    report.totalMaintenance += stats.totalMaintenance;
  });

  return report;
}

// Função para exportar relatório como CSV
function exportReportAsCSV() {
  const report = generateExpenseReport();
  
  let csv = 'Relatório de Gastos Veiculares\n';
  csv += `Período: ${report.period}\n\n`;
  csv += `Total de Veículos: ${report.totalVehicles}\n`;
  csv += `Total de Gastos: R$ ${report.totalExpenses.toFixed(2)}\n`;
  csv += `Total de Manutenções: R$ ${report.totalMaintenance.toFixed(2)}\n`;
  csv += `Total Geral: R$ ${(report.totalExpenses + report.totalMaintenance).toFixed(2)}\n\n`;
  
  csv += 'Detalhes por Veículo\n';
  csv += 'Veículo,Gastos,Manutenções,Total\n';

  Object.entries(report.byVehicle).forEach(([vehicle, stats]) => {
    csv += `${vehicle},R$ ${stats.totalExpenses.toFixed(2)},R$ ${stats.totalMaintenance.toFixed(2)},R$ ${stats.total.toFixed(2)}\n`;
  });

  // Criar blob e download
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `relatorio-gastos-${new Date().getTime()}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Função para obter resumo rápido
function getQuickSummary() {
  const expenses = appState.expenses;
  const maintenances = appState.maintenances;
  const alerts = appState.alerts;
  const vehicles = appState.vehicles;

  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  
  const thisMonthExpenses = expenses
    .filter(e => e.expense_date.startsWith(currentMonth))
    .reduce((sum, e) => sum + parseFloat(e.amount), 0);

  const thisMonthMaintenance = maintenances
    .filter(m => m.maintenance_date.startsWith(currentMonth))
    .reduce((sum, m) => sum + parseFloat(m.cost), 0);

  return {
    totalVehicles: vehicles.length,
    totalExpenses: expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0),
    totalMaintenance: maintenances.reduce((sum, m) => sum + parseFloat(m.cost), 0),
    thisMonthExpenses,
    thisMonthMaintenance,
    unreadAlerts: alerts.filter(a => !a.is_read).length,
    totalAlerts: alerts.length
  };
}

// Função para comparar gastos entre períodos
function compareExpensesPeriods(month1, month2) {
  const expenses1 = appState.expenses
    .filter(e => e.expense_date.startsWith(month1))
    .reduce((sum, e) => sum + parseFloat(e.amount), 0);

  const expenses2 = appState.expenses
    .filter(e => e.expense_date.startsWith(month2))
    .reduce((sum, e) => sum + parseFloat(e.amount), 0);

  const difference = expenses2 - expenses1;
  const percentChange = expenses1 > 0 ? ((difference / expenses1) * 100).toFixed(2) : 0;

  return {
    month1,
    expenses1,
    month2,
    expenses2,
    difference,
    percentChange,
    increased: difference > 0
  };
}

// Função para identificar veículo com mais gastos
function getTopSpendingVehicle() {
  let topVehicle = null;
  let topAmount = 0;

  appState.vehicles.forEach(vehicle => {
    const stats = calculateVehicleStats(vehicle.id);
    if (stats.total > topAmount) {
      topAmount = stats.total;
      topVehicle = {
        ...vehicle,
        ...stats
      };
    }
  });

  return topVehicle;
}

// Função para identificar tipo de gasto mais comum
function getMostCommonExpenseType() {
  const types = {};

  appState.expenses.forEach(e => {
    types[e.type] = (types[e.type] || 0) + 1;
  });

  let mostCommon = null;
  let maxCount = 0;

  Object.entries(types).forEach(([type, count]) => {
    if (count > maxCount) {
      maxCount = count;
      mostCommon = type;
    }
  });

  return { type: mostCommon, count: maxCount };
}

// Função para calcular economia potencial
function calculatePotentialSavings() {
  const fuelExpenses = appState.expenses
    .filter(e => e.type === 'Combustível')
    .reduce((sum, e) => sum + parseFloat(e.amount), 0);

  const totalExpenses = appState.expenses
    .reduce((sum, e) => sum + parseFloat(e.amount), 0);

  const fuelPercentage = totalExpenses > 0 ? ((fuelExpenses / totalExpenses) * 100).toFixed(2) : 0;

  // Estimativa de economia com 10% de redução
  const potentialSavings = (fuelExpenses * 0.1).toFixed(2);

  return {
    fuelExpenses,
    fuelPercentage,
    potentialSavings,
    recommendation: fuelPercentage > 40 ? 'Considere otimizar o consumo de combustível' : 'Consumo de combustível dentro do esperado'
  };
}
