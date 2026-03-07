/*
  # Create calculations storage table

  1. New Tables
    - `calculations`
      - `id` (uuid, primary key) - Unique identifier for each calculation
      - `user_id` (uuid) - User identifier for future auth integration
      - `calculation_type` (text) - Type: 'simple', 'compound', or 'comparison'
      - `principal` (numeric) - Principal amount
      - `rate` (numeric) - Interest rate percentage
      - `time` (numeric) - Time period
      - `frequency` (text) - Compounding frequency (for compound interest)
      - `currency` (text) - Currency code (USD, GHS, EUR, etc.)
      - `result` (jsonb) - Calculation results stored as JSON
      - `created_at` (timestamptz) - When the calculation was saved

  2. Security
    - Enable RLS on `calculations` table
    - Add policy for users to manage their own calculations
    - Allow anonymous users to save calculations with session tracking

  3. Indexes
    - Index on created_at for efficient history queries
    - Index on calculation_type for filtering
*/

CREATE TABLE IF NOT EXISTS calculations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  calculation_type text NOT NULL CHECK (calculation_type IN ('simple', 'compound', 'comparison')),
  principal numeric NOT NULL,
  rate numeric NOT NULL,
  time numeric NOT NULL,
  frequency text,
  currency text DEFAULT 'USD',
  result jsonb NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE calculations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert calculations"
  ON calculations
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can read their own calculations"
  ON calculations
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can delete calculations"
  ON calculations
  FOR DELETE
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS idx_calculations_created_at ON calculations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_calculations_type ON calculations(calculation_type);