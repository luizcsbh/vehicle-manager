// Autenticação - Login Automático

let currentUser = null;

// Inicializar autenticação
async function initAuth() {
  const session = await checkAuth();
  
  if (session && session.user) {
    currentUser = session.user;
    renderApp();
  } else {
    renderLoginPage();
  }

  // Monitorar mudanças de autenticação
  supabase.auth.onAuthStateChange((event, session) => {
    if (session && session.user) {
      currentUser = session.user;
      renderApp();
    } else {
      currentUser = null;
      renderLoginPage();
    }
  });
}

// Renderizar página de login
function renderLoginPage() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <i class="bi bi-car-front-fill"></i>
          <h1>Gerenciador de Gastos Veiculares</h1>
          <p>Controle seus gastos e manutenções</p>
        </div>
        
        <form id="loginForm" class="login-form">
          <div class="form-group">
            <label class="form-label" for="email">Email</label>
            <input 
              type="email" 
              id="email" 
              class="form-control" 
              placeholder="seu@email.com" 
              required
            >
            <div class="form-error" id="emailError"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="password">Senha</label>
            <input 
              type="password" 
              id="password" 
              class="form-control" 
              placeholder="Mínimo 6 caracteres" 
              required
            >
            <div class="form-error" id="passwordError"></div>
          </div>

          <div id="loginMessage" class="alert hidden"></div>

          <button type="submit" class="btn btn-primary w-100" id="loginBtn">
            <i class="bi bi-box-arrow-in-right"></i>
            Entrar
          </button>

          <p class="login-info">
            <i class="bi bi-info-circle"></i>
            Se você não tem conta, uma será criada automaticamente.
          </p>
        </form>

        <div class="login-footer">
          <p>Aplicação segura com Supabase</p>
        </div>
      </div>
    </div>
  `;

  // Adicionar estilos de login
  addLoginStyles();

  // Event listener do formulário
  document.getElementById('loginForm').addEventListener('submit', handleLogin);
}

// Manipular login
async function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const loginBtn = document.getElementById('loginBtn');
  const messageDiv = document.getElementById('loginMessage');

  // Limpar erros
  document.getElementById('emailError').textContent = '';
  document.getElementById('passwordError').textContent = '';
  messageDiv.classList.add('hidden');

  // Validar email
  if (!validateEmail(email)) {
    document.getElementById('emailError').textContent = 'Email inválido';
    return;
  }

  // Validar senha
  if (!validatePassword(password)) {
    document.getElementById('passwordError').textContent = 'Senha deve ter no mínimo 6 caracteres';
    return;
  }

  // Desabilitar botão
  loginBtn.disabled = true;
  loginBtn.innerHTML = '<span class="spinner"></span> Entrando...';

  try {
    const result = await loginOrRegister(email, password);

    if (result.success) {
      messageDiv.className = 'alert alert-success';
      messageDiv.innerHTML = `
        <i class="bi bi-check-circle"></i>
        <span>${result.isNew ? 'Conta criada com sucesso!' : 'Login realizado com sucesso!'}</span>
      `;
      messageDiv.classList.remove('hidden');

      // Aguardar um pouco e renderizar app
      setTimeout(() => {
        currentUser = result.user;
        renderApp();
      }, 500);
    } else {
      messageDiv.className = 'alert alert-danger';
      messageDiv.innerHTML = `
        <i class="bi bi-exclamation-circle"></i>
        <span>${result.error}</span>
      `;
      messageDiv.classList.remove('hidden');
      loginBtn.disabled = false;
      loginBtn.innerHTML = '<i class="bi bi-box-arrow-in-right"></i> Entrar';
    }
  } catch (error) {
    messageDiv.className = 'alert alert-danger';
    messageDiv.innerHTML = `
      <i class="bi bi-exclamation-circle"></i>
      <span>Erro ao processar login: ${error.message}</span>
    `;
    messageDiv.classList.remove('hidden');
    loginBtn.disabled = false;
    loginBtn.innerHTML = '<i class="bi bi-box-arrow-in-right"></i> Entrar';
  }
}

// Renderizar aplicação principal
async function renderApp() {
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="app-container">
      <aside class="sidebar" id="sidebar">
        <div class="sidebar-header">
          <a href="#" class="sidebar-logo" onclick="navigateTo('dashboard'); return false;">
            <i class="bi bi-car-front-fill"></i>
            <span>Gastos Veiculares</span>
          </a>
        </div>

        <nav class="sidebar-nav">
          <li class="sidebar-nav-item">
            <a href="#" class="sidebar-nav-link active" data-page="dashboard" onclick="navigateTo('dashboard'); return false;">
              <i class="bi bi-speedometer2"></i>
              <span>Dashboard</span>
            </a>
          </li>
          <li class="sidebar-nav-item">
            <a href="#" class="sidebar-nav-link" data-page="vehicles" onclick="navigateTo('vehicles'); return false;">
              <i class="bi bi-car-front"></i>
              <span>Veículos</span>
            </a>
          </li>
          <li class="sidebar-nav-item">
            <a href="#" class="sidebar-nav-link" data-page="expenses" onclick="navigateTo('expenses'); return false;">
              <i class="bi bi-cash-flow"></i>
              <span>Gastos</span>
            </a>
          </li>
          <li class="sidebar-nav-item">
            <a href="#" class="sidebar-nav-link" data-page="maintenances" onclick="navigateTo('maintenances'); return false;">
              <i class="bi bi-tools"></i>
              <span>Manutenções</span>
            </a>
          </li>
          <li class="sidebar-nav-item">
            <a href="#" class="sidebar-nav-link" data-page="alerts" onclick="navigateTo('alerts'); return false;">
              <i class="bi bi-bell"></i>
              <span>Alertas</span>
            </a>
          </li>
        </nav>

        <div class="sidebar-footer">
          <div class="user-info">
            <div class="user-avatar">${currentUser.email.charAt(0).toUpperCase()}</div>
            <div>
              <div class="user-email">${currentUser.email}</div>
            </div>
          </div>
          <button class="btn btn-outline w-100" onclick="handleLogout()">
            <i class="bi bi-box-arrow-right"></i>
            Sair
          </button>
        </div>
      </aside>

      <main class="main-content">
        <div class="navbar">
          <h2 class="navbar-title" id="pageTitle">Dashboard</h2>
          <div class="navbar-actions">
            <button class="btn btn-outline btn-sm" onclick="toggleSidebar()">
              <i class="bi bi-list"></i>
            </button>
            <button class="btn btn-outline btn-sm" onclick="loadAlerts()">
              <i class="bi bi-bell"></i>
              <span id="alertCount" class="badge badge-danger" style="display: none;">0</span>
            </button>
          </div>
        </div>

        <div id="pageContent"></div>
      </main>
    </div>
  `;

  // Carregar página inicial
  navigateTo('dashboard');
}

// Navegar entre páginas
function navigateTo(page) {
  // Atualizar links ativos
  document.querySelectorAll('.sidebar-nav-link').forEach(link => {
    link.classList.remove('active');
  });
  document.querySelector(`[data-page="${page}"]`).classList.add('active');

  // Carregar página
  switch(page) {
    case 'dashboard':
      loadDashboard();
      break;
    case 'vehicles':
      loadVehicles();
      break;
    case 'expenses':
      loadExpenses();
      break;
    case 'maintenances':
      loadMaintenances();
      break;
    case 'alerts':
      loadAlerts();
      break;
  }
}

// Fazer logout
async function handleLogout() {
  if (confirm('Tem certeza que deseja sair?')) {
    const result = await logout();
    if (result.success) {
      currentUser = null;
      renderLoginPage();
    } else {
      alert('Erro ao fazer logout: ' + result.error);
    }
  }
}

// Toggle sidebar em mobile
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('hidden');
}

// Adicionar estilos de login
function addLoginStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .login-container {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
    }

    .login-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
      padding: 40px;
      max-width: 400px;
      width: 100%;
      animation: slideUp 0.5s ease;
    }

    .login-header {
      text-align: center;
      margin-bottom: 30px;
    }

    .login-header i {
      font-size: 48px;
      color: #0d6efd;
      margin-bottom: 15px;
    }

    .login-header h1 {
      font-size: 24px;
      font-weight: 700;
      color: #212529;
      margin: 0 0 5px 0;
    }

    .login-header p {
      font-size: 14px;
      color: #6c757d;
      margin: 0;
    }

    .login-form {
      margin-bottom: 20px;
    }

    .login-info {
      background-color: #e7f1ff;
      border-left: 4px solid #0d6efd;
      padding: 12px;
      border-radius: 4px;
      font-size: 12px;
      color: #0d6efd;
      margin-top: 15px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .login-footer {
      text-align: center;
      padding-top: 20px;
      border-top: 1px solid #dee2e6;
      font-size: 12px;
      color: #6c757d;
    }

    @media (max-width: 480px) {
      .login-card {
        padding: 25px;
      }

      .login-header i {
        font-size: 36px;
      }

      .login-header h1 {
        font-size: 20px;
      }
    }
  `;
  document.head.appendChild(style);
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', initAuth);
