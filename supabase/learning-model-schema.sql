-- ============================================
-- KORE SKIN ESSENTIALS LEARNING MODEL SCHEMA
-- Personalized Skincare AI System
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. USER CYCLE & HORMONE DATA
-- ============================================

CREATE TABLE IF NOT EXISTS user_cycles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  cycle_start_date DATE NOT NULL,
  cycle_end_date DATE,
  cycle_length INTEGER,
  follicular_length INTEGER DEFAULT 14,
  luteal_length INTEGER DEFAULT 14,
  ovulation_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS hormone_estimates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  date DATE NOT NULL,
  cycle_day INTEGER NOT NULL,
  phase VARCHAR(50) NOT NULL, -- 'menstrual', 'follicular', 'ovulatory', 'luteal'
  estrogen_level NUMERIC(5,2), -- 0-100 relative scale
  progesterone_level NUMERIC(5,2), -- 0-100 relative scale
  androgen_level NUMERIC(5,2), -- 0-100 relative scale
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- ============================================
-- 2. SKIN CONDITION TRACKING
-- ============================================

CREATE TABLE IF NOT EXISTS skin_observations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  date DATE NOT NULL,
  cycle_day INTEGER,
  phase VARCHAR(50),

  -- Skin metrics (0-10 scale)
  dryness_level INTEGER CHECK (dryness_level BETWEEN 0 AND 10),
  oiliness_level INTEGER CHECK (oiliness_level BETWEEN 0 AND 10),
  sensitivity_level INTEGER CHECK (sensitivity_level BETWEEN 0 AND 10),
  inflammation_level INTEGER CHECK (inflammation_level BETWEEN 0 AND 10),
  breakout_severity INTEGER CHECK (breakout_severity BETWEEN 0 AND 10),
  moisture_retention INTEGER CHECK (moisture_retention BETWEEN 0 AND 10),
  elasticity INTEGER CHECK (elasticity BETWEEN 0 AND 10),
  radiance INTEGER CHECK (radiance BETWEEN 0 AND 10),

  -- Symptom flags
  has_cystic_acne BOOLEAN DEFAULT FALSE,
  has_redness BOOLEAN DEFAULT FALSE,
  has_irritation BOOLEAN DEFAULT FALSE,
  has_sensitivity BOOLEAN DEFAULT FALSE,

  -- User notes
  notes TEXT,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- ============================================
-- 3. ENVIRONMENTAL DATA
-- ============================================

CREATE TABLE IF NOT EXISTS environmental_factors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  date DATE NOT NULL,
  humidity NUMERIC(5,2), -- percentage
  uv_index NUMERIC(4,2),
  temperature NUMERIC(5,2), -- celsius
  pollution_aqi INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- ============================================
-- 4. INGREDIENT & PRODUCT USAGE
-- ============================================

CREATE TABLE IF NOT EXISTS ingredient_library (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ingredient_name VARCHAR(255) NOT NULL UNIQUE,
  category VARCHAR(100), -- 'retinoid', 'aha', 'bha', 'vitamin_c', etc.

  -- Phase-specific weights (-10 to +10 scale)
  menstrual_weight NUMERIC(4,2) DEFAULT 0,
  follicular_weight NUMERIC(4,2) DEFAULT 0,
  ovulatory_weight NUMERIC(4,2) DEFAULT 0,
  luteal_weight NUMERIC(4,2) DEFAULT 0,

  -- Properties
  is_active BOOLEAN DEFAULT TRUE,
  is_exfoliant BOOLEAN DEFAULT FALSE,
  is_moisturizer BOOLEAN DEFAULT FALSE,
  is_treatment BOOLEAN DEFAULT FALSE,

  -- Safety flags
  contraindications TEXT[],
  conflict_ingredients TEXT[],
  max_concentration NUMERIC(5,2),

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS product_usage_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  product_id UUID NOT NULL,
  date DATE NOT NULL,
  time_of_day VARCHAR(20), -- 'morning', 'evening'
  ingredients_used TEXT[], -- Array of ingredient names
  concentration JSONB, -- {ingredient: concentration}
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 5. PHASE-DERMATOLOGY MATRIX
-- ============================================

CREATE TABLE IF NOT EXISTS phase_skin_patterns (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  phase VARCHAR(50) NOT NULL,

  -- Average skin metrics per phase
  avg_dryness NUMERIC(5,2),
  avg_oiliness NUMERIC(5,2),
  avg_sensitivity NUMERIC(5,2),
  avg_inflammation NUMERIC(5,2),
  avg_breakouts NUMERIC(5,2),
  avg_moisture NUMERIC(5,2),
  avg_elasticity NUMERIC(5,2),
  avg_radiance NUMERIC(5,2),

  -- Pattern confidence
  observation_count INTEGER DEFAULT 0,
  confidence_score NUMERIC(5,2), -- 0-100

  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, phase)
);

-- ============================================
-- 6. MACHINE LEARNING MODEL DATA
-- ============================================

CREATE TABLE IF NOT EXISTS ml_model_weights (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  model_version INTEGER DEFAULT 1,

  -- Model parameters
  weights JSONB NOT NULL, -- Serialized model weights
  feature_importance JSONB,

  -- Performance metrics
  accuracy NUMERIC(5,2),
  precision_score NUMERIC(5,2),
  recall_score NUMERIC(5,2),

  training_cycles INTEGER DEFAULT 0,
  last_trained TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS predictions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  prediction_date DATE NOT NULL,
  target_date DATE NOT NULL, -- Date being predicted

  -- Predicted skin state
  predicted_dryness NUMERIC(5,2),
  predicted_oiliness NUMERIC(5,2),
  predicted_sensitivity NUMERIC(5,2),
  predicted_inflammation NUMERIC(5,2),
  predicted_breakout_risk NUMERIC(5,2),

  -- Actual outcome (filled in later)
  actual_dryness NUMERIC(5,2),
  actual_oiliness NUMERIC(5,2),
  actual_sensitivity NUMERIC(5,2),
  actual_inflammation NUMERIC(5,2),
  actual_breakout_severity NUMERIC(5,2),

  -- Prediction accuracy
  prediction_error NUMERIC(5,2),

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, target_date)
);

-- ============================================
-- 7. RECOMMENDATIONS & ROUTINES
-- ============================================

CREATE TABLE IF NOT EXISTS routine_recommendations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  date DATE NOT NULL,
  cycle_day INTEGER,
  phase VARCHAR(50),

  -- Morning routine
  morning_routine JSONB, -- Array of {product, ingredients, order, frequency}
  morning_warnings TEXT[],

  -- Evening routine
  evening_routine JSONB,
  evening_warnings TEXT[],

  -- Phase-specific adjustments
  intensity_adjustment VARCHAR(50), -- 'increase', 'maintain', 'reduce'
  frequency_changes JSONB,

  -- AI reasoning
  reasoning TEXT,
  confidence_score NUMERIC(5,2),

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- ============================================
-- 8. REINFORCEMENT LEARNING DATA
-- ============================================

CREATE TABLE IF NOT EXISTS user_feedback (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  recommendation_id UUID REFERENCES routine_recommendations(id),
  date DATE NOT NULL,

  -- User's rating
  effectiveness_rating INTEGER CHECK (effectiveness_rating BETWEEN 1 AND 5),
  satisfaction_rating INTEGER CHECK (satisfaction_rating BETWEEN 1 AND 5),

  -- Outcome comparison
  expected_outcome TEXT,
  actual_outcome TEXT,
  deviation_score NUMERIC(5,2), -- How far off was the prediction

  -- Adjustment signals
  reward_signal NUMERIC(5,2), -- Positive or negative reward for RL

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS model_adjustments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  adjustment_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  -- What was adjusted
  adjustment_type VARCHAR(100), -- 'ingredient_weight', 'phase_pattern', 'frequency_rule'
  parameter_name VARCHAR(255),
  old_value NUMERIC(10,4),
  new_value NUMERIC(10,4),

  -- Why it was adjusted
  trigger_feedback_id UUID REFERENCES user_feedback(id),
  reason TEXT,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 9. SAFETY & CONTRAINDICATIONS
-- ============================================

CREATE TABLE IF NOT EXISTS contraindication_rules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  rule_name VARCHAR(255) NOT NULL,
  ingredient VARCHAR(255),
  phase VARCHAR(50),

  -- Conditions
  conditions JSONB, -- {sensitivity_level: ">7", inflammation: ">5"}

  -- Action
  action VARCHAR(50), -- 'pause', 'reduce_frequency', 'reduce_concentration', 'avoid'
  severity VARCHAR(20), -- 'low', 'medium', 'high'
  warning_message TEXT,

  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS safety_warnings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL,
  date DATE NOT NULL,

  warning_type VARCHAR(100), -- 'ingredient_conflict', 'phase_contraindication', 'over_exfoliation'
  severity VARCHAR(20),
  message TEXT,

  -- Associated data
  ingredients_involved TEXT[],
  recommended_action TEXT,

  acknowledged BOOLEAN DEFAULT FALSE,
  acknowledged_at TIMESTAMP WITH TIME ZONE,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 10. INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_user_cycles_user_id ON user_cycles(user_id);
CREATE INDEX idx_hormone_estimates_user_date ON hormone_estimates(user_id, date);
CREATE INDEX idx_skin_observations_user_date ON skin_observations(user_id, date);
CREATE INDEX idx_product_usage_user_date ON product_usage_log(user_id, date);
CREATE INDEX idx_predictions_user_target ON predictions(user_id, target_date);
CREATE INDEX idx_recommendations_user_date ON routine_recommendations(user_id, date);
CREATE INDEX idx_feedback_user_date ON user_feedback(user_id, date);

-- ============================================
-- 11. ROW LEVEL SECURITY
-- ============================================

ALTER TABLE user_cycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE hormone_estimates ENABLE ROW LEVEL SECURITY;
ALTER TABLE skin_observations ENABLE ROW LEVEL SECURITY;
ALTER TABLE environmental_factors ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_usage_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE phase_skin_patterns ENABLE ROW LEVEL SECURITY;
ALTER TABLE ml_model_weights ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE routine_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE safety_warnings ENABLE ROW LEVEL SECURITY;

-- Users can only access their own data
CREATE POLICY "Users can view own cycle data" ON user_cycles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own cycle data" ON user_cycles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own cycle data" ON user_cycles FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own hormone data" ON hormone_estimates FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own hormone data" ON hormone_estimates FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own skin data" ON skin_observations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own skin data" ON skin_observations FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own environmental data" ON environmental_factors FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own environmental data" ON environmental_factors FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own product usage" ON product_usage_log FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own product usage" ON product_usage_log FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own patterns" ON phase_skin_patterns FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view own model weights" ON ml_model_weights FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view own predictions" ON predictions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view own recommendations" ON routine_recommendations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view own feedback" ON user_feedback FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own feedback" ON user_feedback FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view own warnings" ON safety_warnings FOR SELECT USING (auth.uid() = user_id);

-- Public read access to ingredient library and contraindication rules
CREATE POLICY "Public can view ingredients" ON ingredient_library FOR SELECT USING (true);
CREATE POLICY "Public can view contraindication rules" ON contraindication_rules FOR SELECT USING (true);

-- ============================================
-- 12. FUNCTIONS & TRIGGERS
-- ============================================

-- Function to calculate hormone estimates based on cycle day
CREATE OR REPLACE FUNCTION calculate_hormone_levels(
  p_cycle_day INTEGER,
  p_cycle_length INTEGER
) RETURNS TABLE(estrogen NUMERIC, progesterone NUMERIC, androgen NUMERIC) AS $$
BEGIN
  -- Menstrual phase (days 1-5): Low everything
  IF p_cycle_day BETWEEN 1 AND 5 THEN
    RETURN QUERY SELECT 20.0::NUMERIC, 10.0::NUMERIC, 30.0::NUMERIC;

  -- Follicular phase (days 6-13): Rising estrogen
  ELSIF p_cycle_day BETWEEN 6 AND 13 THEN
    RETURN QUERY SELECT (30.0 + (p_cycle_day - 5) * 7)::NUMERIC, 15.0::NUMERIC, 35.0::NUMERIC;

  -- Ovulatory phase (day 14-16): Peak estrogen
  ELSIF p_cycle_day BETWEEN 14 AND 16 THEN
    RETURN QUERY SELECT 95.0::NUMERIC, 40.0::NUMERIC, 40.0::NUMERIC;

  -- Early luteal (days 17-21): Rising progesterone
  ELSIF p_cycle_day BETWEEN 17 AND 21 THEN
    RETURN QUERY SELECT 60.0::NUMERIC, (40.0 + (p_cycle_day - 16) * 10)::NUMERIC, 50.0::NUMERIC;

  -- Late luteal (days 22-28): High progesterone & androgens
  ELSE
    RETURN QUERY SELECT 40.0::NUMERIC, 80.0::NUMERIC, 70.0::NUMERIC;
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update phase_skin_patterns when new observations are added
CREATE OR REPLACE FUNCTION update_phase_patterns()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO phase_skin_patterns (
    user_id, phase,
    avg_dryness, avg_oiliness, avg_sensitivity, avg_inflammation,
    avg_breakouts, avg_moisture, avg_elasticity, avg_radiance,
    observation_count, confidence_score
  )
  SELECT
    NEW.user_id,
    NEW.phase,
    AVG(dryness_level),
    AVG(oiliness_level),
    AVG(sensitivity_level),
    AVG(inflammation_level),
    AVG(breakout_severity),
    AVG(moisture_retention),
    AVG(elasticity),
    AVG(radiance),
    COUNT(*),
    LEAST(100, COUNT(*) * 5)::NUMERIC -- Confidence increases with more data
  FROM skin_observations
  WHERE user_id = NEW.user_id AND phase = NEW.phase
  GROUP BY user_id, phase
  ON CONFLICT (user_id, phase)
  DO UPDATE SET
    avg_dryness = EXCLUDED.avg_dryness,
    avg_oiliness = EXCLUDED.avg_oiliness,
    avg_sensitivity = EXCLUDED.avg_sensitivity,
    avg_inflammation = EXCLUDED.avg_inflammation,
    avg_breakouts = EXCLUDED.avg_breakouts,
    avg_moisture = EXCLUDED.avg_moisture,
    avg_elasticity = EXCLUDED.avg_elasticity,
    avg_radiance = EXCLUDED.avg_radiance,
    observation_count = EXCLUDED.observation_count,
    confidence_score = EXCLUDED.confidence_score,
    last_updated = NOW();

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_phase_patterns
AFTER INSERT ON skin_observations
FOR EACH ROW
EXECUTE FUNCTION update_phase_patterns();

-- ============================================
-- 13. SEED DATA - INGREDIENT LIBRARY
-- ============================================

INSERT INTO ingredient_library (ingredient_name, category, menstrual_weight, follicular_weight, ovulatory_weight, luteal_weight, is_exfoliant, contraindications, conflict_ingredients) VALUES
-- Retinoids
('Retinol', 'retinoid', 1, 8, 7, 6, FALSE, ARRAY['high_sensitivity', 'menstrual_phase'], ARRAY['aha', 'bha', 'benzoyl_peroxide']),
('Tretinoin', 'retinoid', 0, 9, 8, 7, FALSE, ARRAY['high_sensitivity', 'menstrual_phase'], ARRAY['aha', 'bha', 'benzoyl_peroxide']),
('Adapalene', 'retinoid', 1, 8, 7, 6, FALSE, ARRAY['high_sensitivity', 'menstrual_phase'], ARRAY['aha', 'bha']),

-- AHAs
('Glycolic Acid', 'aha', 0, 9, 8, 5, TRUE, ARRAY['high_sensitivity', 'menstrual_phase'], ARRAY['retinoid', 'bha']),
('Lactic Acid', 'aha', 2, 8, 7, 5, TRUE, ARRAY['high_sensitivity'], ARRAY['retinoid']),
('Mandelic Acid', 'aha', 3, 7, 6, 6, TRUE, ARRAY['high_sensitivity'], ARRAY['retinoid']),

-- BHAs
('Salicylic Acid', 'bha', 2, 6, 7, 9, TRUE, ARRAY['high_sensitivity'], ARRAY['retinoid']),

-- Antioxidants
('Vitamin C', 'antioxidant', 5, 8, 10, 7, FALSE, ARRAY[], ARRAY['niacinamide']),
('Niacinamide', 'antioxidant', 7, 8, 9, 10, FALSE, ARRAY[], ARRAY['vitamin_c']),
('Azelaic Acid', 'antioxidant', 5, 7, 8, 9, FALSE, ARRAY[], ARRAY[]),

-- Moisturizers
('Hyaluronic Acid', 'moisturizer', 10, 8, 7, 6, FALSE, ARRAY[], ARRAY[]),
('Ceramides', 'moisturizer', 10, 7, 6, 7, FALSE, ARRAY[], ARRAY[]),
('Squalane', 'moisturizer', 9, 7, 7, 5, FALSE, ARRAY[], ARRAY[]),
('Peptides', 'moisturizer', 7, 9, 10, 8, FALSE, ARRAY[], ARRAY[]),

-- Treatment
('Benzoyl Peroxide', 'treatment', 3, 6, 7, 9, FALSE, ARRAY['high_sensitivity'], ARRAY['retinoid']);

-- ============================================
-- END OF SCHEMA
-- ============================================
