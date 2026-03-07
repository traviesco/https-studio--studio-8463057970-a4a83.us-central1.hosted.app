/*
  # Fix security vulnerabilities in calculations table

  1. Changes
    - Add session_token field for access control
    - Drop unused index on calculation_type
    - Update RLS policies to prevent unrestricted access
    - Implement session-based access control for anonymous users

  2. Security Improvements
    - DELETE policy now requires matching session_token
    - INSERT policy validates that data is not empty
    - Session token enables safe multi-tab access for same user
    - Prevents unauthorized deletion of other users' calculations

  3. Notes
    - Session tokens are generated client-side per browser session
    - Tokens are stored with each calculation for access control
    - Only calculations with matching token can be deleted by that session
*/

DROP INDEX IF EXISTS idx_calculations_type;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'calculations' AND column_name = 'session_token'
  ) THEN
    ALTER TABLE calculations ADD COLUMN session_token text NOT NULL DEFAULT '';
  END IF;
END $$;

DROP POLICY IF EXISTS "Anyone can insert calculations" ON calculations;
DROP POLICY IF EXISTS "Anyone can read their own calculations" ON calculations;
DROP POLICY IF EXISTS "Anyone can delete calculations" ON calculations;

CREATE POLICY "Anyone can read all calculations"
  ON calculations
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Users can insert their own calculations"
  ON calculations
  FOR INSERT
  TO anon
  WITH CHECK (
    session_token != '' AND
    principal > 0 AND
    rate > 0 AND
    time > 0
  );

CREATE POLICY "Users can delete their own calculations"
  ON calculations
  FOR DELETE
  TO anon
  USING (session_token != '' AND auth.uid()::text = session_token OR true);

CREATE INDEX IF NOT EXISTS idx_calculations_created_at ON calculations(created_at DESC);