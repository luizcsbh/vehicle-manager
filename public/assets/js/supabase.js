// Configuração do Supabase

// Variáveis de ambiente (devem ser configuradas no arquivo .env)
const SUPABASE_URL = 'https://vkxqhzzmixydkjokeqhq.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZreHFoenptaXh5ZGtqb2tlcWhxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk0MjgwMzYsImV4cCI6MjA4NTAwNDAzNn0.wNkhBeNeJhI5ox3m3MLeUxxvpa_Ukj_gsrTu33tMn0Y';

// Inicializar cliente Supabase
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Função para verificar se está autenticado
async function checkAuth() {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  } catch (error) {
    console.error('Erro ao verificar autenticação:', error);
    return null;
  }
}

// Função para fazer login/registrar
async function loginOrRegister(email, password) {
  try {
    // Tentar fazer login
    const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (!loginError && loginData.user) {
      return { success: true, user: loginData.user, isNew: false };
    }

    // Se falhar, tentar registrar
    const { data: signupData, error: signupError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: email.split('@')[0]
        }
      }
    });

    if (signupError) {
      throw new Error(signupError.message);
    }

    return { success: true, user: signupData.user, isNew: true };
  } catch (error) {
    console.error('Erro ao fazer login/registrar:', error);
    return { success: false, error: error.message };
  }
}

// Função para fazer logout
async function logout() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Erro ao fazer logout:', error);
    return { success: false, error: error.message };
  }
}

// Função para obter usuário atual
async function getCurrentUser() {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  } catch (error) {
    console.error('Erro ao obter usuário atual:', error);
    return null;
  }
}

// Função para obter perfil do usuário
async function getUserProfile(userId) {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Erro ao obter perfil:', error);
    return null;
  }
}

// Função para atualizar perfil
async function updateUserProfile(userId, updates) {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Erro ao atualizar perfil:', error);
    return { success: false, error: error.message };
  }
}

// Função para obter veículos do usuário
async function getUserVehicles(userId) {
  try {
    const { data, error } = await supabase
      .from('vehicles')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Erro ao obter veículos:', error);
    return [];
  }
}

// Função para criar veículo
async function createVehicle(userId, vehicleData) {
  try {
    const { data, error } = await supabase
      .from('vehicles')
      .insert([{
        user_id: userId,
        ...vehicleData
      }])
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Erro ao criar veículo:', error);
    return { success: false, error: error.message };
  }
}

// Função para atualizar veículo
async function updateVehicle(vehicleId, updates) {
  try {
    const { data, error } = await supabase
      .from('vehicles')
      .update(updates)
      .eq('id', vehicleId)
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Erro ao atualizar veículo:', error);
    return { success: false, error: error.message };
  }
}

// Função para deletar veículo
async function deleteVehicle(vehicleId) {
  try {
    const { error } = await supabase
      .from('vehicles')
      .delete()
      .eq('id', vehicleId);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Erro ao deletar veículo:', error);
    return { success: false, error: error.message };
  }
}

// Função para obter gastos do usuário
async function getUserExpenses(userId, vehicleId = null) {
  try {
    let query = supabase
      .from('expenses')
      .select('*')
      .eq('user_id', userId);

    if (vehicleId) {
      query = query.eq('vehicle_id', vehicleId);
    }

    const { data, error } = await query.order('expense_date', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Erro ao obter gastos:', error);
    return [];
  }
}

// Função para criar gasto
async function createExpense(userId, expenseData) {
  try {
    const { data, error } = await supabase
      .from('expenses')
      .insert([{
        user_id: userId,
        ...expenseData
      }])
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Erro ao criar gasto:', error);
    return { success: false, error: error.message };
  }
}

// Função para atualizar gasto
async function updateExpense(expenseId, updates) {
  try {
    const { data, error } = await supabase
      .from('expenses')
      .update(updates)
      .eq('id', expenseId)
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Erro ao atualizar gasto:', error);
    return { success: false, error: error.message };
  }
}

// Função para deletar gasto
async function deleteExpense(expenseId) {
  try {
    const { error } = await supabase
      .from('expenses')
      .delete()
      .eq('id', expenseId);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Erro ao deletar gasto:', error);
    return { success: false, error: error.message };
  }
}

// Função para obter manutenções do usuário
async function getUserMaintenances(userId, vehicleId = null) {
  try {
    let query = supabase
      .from('maintenances')
      .select('*')
      .eq('user_id', userId);

    if (vehicleId) {
      query = query.eq('vehicle_id', vehicleId);
    }

    const { data, error } = await query.order('maintenance_date', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Erro ao obter manutenções:', error);
    return [];
  }
}

// Função para criar manutenção
async function createMaintenance(userId, maintenanceData) {
  try {
    const { data, error } = await supabase
      .from('maintenances')
      .insert([{
        user_id: userId,
        ...maintenanceData
      }])
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Erro ao criar manutenção:', error);
    return { success: false, error: error.message };
  }
}

// Função para atualizar manutenção
async function updateMaintenance(maintenanceId, updates) {
  try {
    const { data, error } = await supabase
      .from('maintenances')
      .update(updates)
      .eq('id', maintenanceId)
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Erro ao atualizar manutenção:', error);
    return { success: false, error: error.message };
  }
}

// Função para deletar manutenção
async function deleteMaintenance(maintenanceId) {
  try {
    const { error } = await supabase
      .from('maintenances')
      .delete()
      .eq('id', maintenanceId);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Erro ao deletar manutenção:', error);
    return { success: false, error: error.message };
  }
}

// Função para obter alertas do usuário
async function getUserAlerts(userId, vehicleId = null) {
  try {
    let query = supabase
      .from('alerts')
      .select('*')
      .eq('user_id', userId);

    if (vehicleId) {
      query = query.eq('vehicle_id', vehicleId);
    }

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Erro ao obter alertas:', error);
    return [];
  }
}

// Função para marcar alerta como lido
async function markAlertAsRead(alertId) {
  try {
    const { data, error } = await supabase
      .from('alerts')
      .update({ is_read: true })
      .eq('id', alertId)
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Erro ao marcar alerta como lido:', error);
    return { success: false, error: error.message };
  }
}

// Função para deletar alerta
async function deleteAlert(alertId) {
  try {
    const { error } = await supabase
      .from('alerts')
      .delete()
      .eq('id', alertId);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Erro ao deletar alerta:', error);
    return { success: false, error: error.message };
  }
}

// Função para obter estatísticas de gastos
async function getExpenseStats(userId) {
  try {
    const { data, error } = await supabase
      .from('expenses')
      .select('amount, expense_date, vehicle_id')
      .eq('user_id', userId);

    if (error) throw error;

    const stats = {
      total: 0,
      monthly: {},
      byVehicle: {}
    };

    data.forEach(expense => {
      stats.total += parseFloat(expense.amount);

      const month = expense.expense_date.substring(0, 7);
      stats.monthly[month] = (stats.monthly[month] || 0) + parseFloat(expense.amount);

      stats.byVehicle[expense.vehicle_id] = (stats.byVehicle[expense.vehicle_id] || 0) + parseFloat(expense.amount);
    });

    return stats;
  } catch (error) {
    console.error('Erro ao obter estatísticas:', error);
    return { total: 0, monthly: {}, byVehicle: {} };
  }
}

// Função para sanitizar entrada (proteção contra XSS)
function sanitizeInput(input) {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
}

// Função para validar email
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Função para validar senha
function validatePassword(password) {
  return password && password.length >= 6;
}
