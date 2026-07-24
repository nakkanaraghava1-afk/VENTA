/*
# VENTA Admin Panel — audit log + broadcast messages

1. Purpose
- Track admin actions (product create/update/delete, order status changes, review approvals) in an audit log.
- Store broadcast messages sent from the admin panel (e.g. customer outreach notes).

2. New Tables
- `admin_audit_log` — records admin actions with actor, action type, target, and timestamp.
- `admin_messages` — broadcast / direct messages composed in the admin panel.

3. Security
- RLS enabled. Single-tenant (no auth) so `TO anon, authenticated` with open policies.
*/

CREATE TABLE IF NOT EXISTS admin_audit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  action text NOT NULL,
  entity text,
  entity_id text,
  detail text,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE admin_audit_log ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_audit_created ON admin_audit_log(created_at DESC);

DROP POLICY IF EXISTS "anon_read_audit" ON admin_audit_log;
CREATE POLICY "anon_read_audit" ON admin_audit_log FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_audit" ON admin_audit_log;
CREATE POLICY "anon_insert_audit" ON admin_audit_log FOR INSERT
  TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_audit" ON admin_audit_log;
CREATE POLICY "anon_delete_audit" ON admin_audit_log FOR DELETE
  TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS admin_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient text NOT NULL,
  subject text,
  body text NOT NULL,
  channel text NOT NULL DEFAULT 'whatsapp' CHECK (channel IN ('whatsapp','email','sms','internal')),
  status text NOT NULL DEFAULT 'sent' CHECK (status IN ('draft','sent','failed')),
  created_at timestamptz DEFAULT now()
);
ALTER TABLE admin_messages ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_messages_created ON admin_messages(created_at DESC);

DROP POLICY IF EXISTS "anon_read_messages" ON admin_messages;
CREATE POLICY "anon_read_messages" ON admin_messages FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_messages" ON admin_messages;
CREATE POLICY "anon_insert_messages" ON admin_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_messages" ON admin_messages;
CREATE POLICY "anon_delete_messages" ON admin_messages FOR DELETE
  TO anon, authenticated USING (true);