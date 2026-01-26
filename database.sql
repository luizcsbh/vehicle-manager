-- Gerenciador Inteligente de Gastos Veiculares
-- Script SQL para Supabase

-- ============================================
-- 1. TABELA: profiles (Usuários)
-- ============================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Índices
CREATE INDEX idx_profiles_email ON profiles(email);

-- RLS: profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- ============================================
-- 2. TABELA: vehicles (Veículos)
-- ============================================
CREATE TABLE IF NOT EXISTS vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL,
  plate TEXT NOT NULL,
  current_km INTEGER NOT NULL DEFAULT 0,
  fuel_type TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Índices
CREATE INDEX idx_vehicles_user_id ON vehicles(user_id);
CREATE INDEX idx_vehicles_plate ON vehicles(plate);

-- RLS: vehicles
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own vehicles"
  ON vehicles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own vehicles"
  ON vehicles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own vehicles"
  ON vehicles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own vehicles"
  ON vehicles FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- 3. TABELA: expenses (Gastos)
-- ============================================
CREATE TABLE IF NOT EXISTS expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  description TEXT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  expense_date DATE NOT NULL,
  km_at_expense INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Índices
CREATE INDEX idx_expenses_user_id ON expenses(user_id);
CREATE INDEX idx_expenses_vehicle_id ON expenses(vehicle_id);
CREATE INDEX idx_expenses_date ON expenses(expense_date);

-- RLS: expenses
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own expenses"
  ON expenses FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own expenses"
  ON expenses FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own expenses"
  ON expenses FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own expenses"
  ON expenses FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- 4. TABELA: maintenances (Manutenções)
-- ============================================
CREATE TABLE IF NOT EXISTS maintenances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  description TEXT NOT NULL,
  cost DECIMAL(10, 2) NOT NULL,
  maintenance_date DATE NOT NULL,
  km_at_maintenance INTEGER NOT NULL,
  next_maintenance_km INTEGER,
  next_maintenance_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Índices
CREATE INDEX idx_maintenances_user_id ON maintenances(user_id);
CREATE INDEX idx_maintenances_vehicle_id ON maintenances(vehicle_id);
CREATE INDEX idx_maintenances_date ON maintenances(maintenance_date);

-- RLS: maintenances
ALTER TABLE maintenances ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own maintenances"
  ON maintenances FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own maintenances"
  ON maintenances FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own maintenances"
  ON maintenances FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own maintenances"
  ON maintenances FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- 5. TABELA: alerts (Alertas)
-- ============================================
CREATE TABLE IF NOT EXISTS alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
  alert_type TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  due_date DATE,
  due_km INTEGER,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Índices
CREATE INDEX idx_alerts_user_id ON alerts(user_id);
CREATE INDEX idx_alerts_vehicle_id ON alerts(vehicle_id);
CREATE INDEX idx_alerts_is_read ON alerts(is_read);

-- RLS: alerts
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own alerts"
  ON alerts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own alerts"
  ON alerts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own alerts"
  ON alerts FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own alerts"
  ON alerts FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- 6. TRIGGER: Atualizar updated_at em profiles
-- ============================================
CREATE OR REPLACE FUNCTION update_profiles_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_profiles_updated_at
BEFORE UPDATE ON profiles
FOR EACH ROW
EXECUTE FUNCTION update_profiles_updated_at();

-- ============================================
-- 7. TRIGGER: Atualizar updated_at em vehicles
-- ============================================
CREATE OR REPLACE FUNCTION update_vehicles_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_vehicles_updated_at
BEFORE UPDATE ON vehicles
FOR EACH ROW
EXECUTE FUNCTION update_vehicles_updated_at();

-- ============================================
-- 8. TRIGGER: Atualizar updated_at em expenses
-- ============================================
CREATE OR REPLACE FUNCTION update_expenses_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_expenses_updated_at
BEFORE UPDATE ON expenses
FOR EACH ROW
EXECUTE FUNCTION update_expenses_updated_at();

-- ============================================
-- 9. TRIGGER: Atualizar updated_at em maintenances
-- ============================================
CREATE OR REPLACE FUNCTION update_maintenances_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_maintenances_updated_at
BEFORE UPDATE ON maintenances
FOR EACH ROW
EXECUTE FUNCTION update_maintenances_updated_at();

-- ============================================
-- 10. TRIGGER: Atualizar updated_at em alerts
-- ============================================
CREATE OR REPLACE FUNCTION update_alerts_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_alerts_updated_at
BEFORE UPDATE ON alerts
FOR EACH ROW
EXECUTE FUNCTION update_alerts_updated_at();

-- ============================================
-- 11. TRIGGER: Atualizar km do veículo ao registrar despesa
-- ============================================
CREATE OR REPLACE FUNCTION update_vehicle_km_from_expense()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.km_at_expense IS NOT NULL THEN
    UPDATE vehicles
    SET current_km = GREATEST(current_km, NEW.km_at_expense)
    WHERE id = NEW.vehicle_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_vehicle_km_expense
AFTER INSERT ON expenses
FOR EACH ROW
EXECUTE FUNCTION update_vehicle_km_from_expense();

-- ============================================
-- 12. TRIGGER: Atualizar km do veículo ao registrar manutenção
-- ============================================
CREATE OR REPLACE FUNCTION update_vehicle_km_from_maintenance()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE vehicles
  SET current_km = GREATEST(current_km, NEW.km_at_maintenance)
  WHERE id = NEW.vehicle_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_vehicle_km_maintenance
AFTER INSERT ON maintenances
FOR EACH ROW
EXECUTE FUNCTION update_vehicle_km_from_maintenance();

-- ============================================
-- 13. TRIGGER: Gerar alertas automáticos para manutenção
-- ============================================
CREATE OR REPLACE FUNCTION generate_maintenance_alerts()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.next_maintenance_km IS NOT NULL THEN
    INSERT INTO alerts (user_id, vehicle_id, alert_type, title, description, due_km)
    VALUES (
      NEW.user_id,
      NEW.vehicle_id,
      'maintenance_km',
      'Manutenção próxima por km',
      'Próxima manutenção de ' || NEW.type || ' em ' || NEW.next_maintenance_km || ' km',
      NEW.next_maintenance_km
    );
  END IF;

  IF NEW.next_maintenance_date IS NOT NULL THEN
    INSERT INTO alerts (user_id, vehicle_id, alert_type, title, description, due_date)
    VALUES (
      NEW.user_id,
      NEW.vehicle_id,
      'maintenance_date',
      'Manutenção próxima por data',
      'Próxima manutenção de ' || NEW.type || ' em ' || NEW.next_maintenance_date::TEXT,
      NEW.next_maintenance_date
    );
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_generate_maintenance_alerts
AFTER INSERT ON maintenances
FOR EACH ROW
EXECUTE FUNCTION generate_maintenance_alerts();

-- ============================================
-- 14. FUNÇÃO: Criar perfil de usuário automaticamente
-- ============================================
CREATE OR REPLACE FUNCTION create_user_profile()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email))
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para criar perfil quando usuário se registra
CREATE TRIGGER trigger_create_user_profile
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION create_user_profile();
