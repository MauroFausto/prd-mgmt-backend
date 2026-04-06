BEGIN;

INSERT INTO "CustomerCompany" (id, tenant_id, legal_name, trade_name, tax_id, status, approved_at)
VALUES
  ('00000000-0000-0000-0000-000000003101', 'tenant-1', 'ACME Retail LTDA', 'ACME Retail', '12.345.678/0001-90', 'ACTIVE', NOW() - INTERVAL '10 days'),
  ('00000000-0000-0000-0000-000000003102', 'tenant-1', 'Omega Atacado SA', 'Omega', '98.765.432/0001-10', 'PENDING_APPROVAL', NULL),
  ('00000000-0000-0000-0000-000000003103', 'tenant-1', 'Legacy Imports LTDA', 'Legacy Imports', '45.123.987/0001-22', 'INACTIVE', NULL)
ON CONFLICT (id) DO NOTHING;

INSERT INTO "CompanyMembership" (id, company_id, user_id, company_role, is_default, is_active)
VALUES
  ('00000000-0000-0000-0000-000000003201', '00000000-0000-0000-0000-000000003101', 'user-1', 'OWNER', true, true),
  ('00000000-0000-0000-0000-000000003202', '00000000-0000-0000-0000-000000003102', 'user-2', 'BUYER', true, true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO "DeliveryAddress" (
  id, company_id, label, recipient_name, street, city, state, postal_code, country_code, is_default, is_active
)
VALUES
  ('00000000-0000-0000-0000-000000003301', '00000000-0000-0000-0000-000000003101', 'Matriz', 'Alice Admin', 'Av Paulista, 1000', 'Sao Paulo', 'SP', '01310-100', 'BR', true, true),
  ('00000000-0000-0000-0000-000000003302', '00000000-0000-0000-0000-000000003101', 'Filial RJ', 'Bob Buyer', 'Rua do Catete, 50', 'Rio de Janeiro', 'RJ', '22220-000', 'BR', false, true)
ON CONFLICT (id) DO NOTHING;

COMMIT;
