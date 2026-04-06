BEGIN;

INSERT INTO "ApprovalWorkflow" (id, product_id, workflow_type, status, opened_at, closed_at)
VALUES
  ('00000000-0000-0000-0000-000000005101', 'product-1', 'PRODUCT_APPROVAL', 'OPEN', NOW() - INTERVAL '8 hours', NULL),
  ('00000000-0000-0000-0000-000000005102', 'product-2', 'PRODUCT_APPROVAL', 'CLOSED', NOW() - INTERVAL '5 days', NOW() - INTERVAL '4 days')
ON CONFLICT (id) DO NOTHING;

INSERT INTO "ApprovalStep" (id, workflow_id, step_order, step_name, required_role, status)
VALUES
  ('00000000-0000-0000-0000-000000005201', '00000000-0000-0000-0000-000000005101', 1, 'Quality review', 'QA', 'PENDING'),
  ('00000000-0000-0000-0000-000000005202', '00000000-0000-0000-0000-000000005102', 1, 'Commercial approval', 'MANAGER', 'APPROVED')
ON CONFLICT (id) DO NOTHING;

INSERT INTO "ApprovalDecision" (id, approval_step_id, decided_by_user_id, decision, notes, decided_at)
VALUES
  ('00000000-0000-0000-0000-000000005301', '00000000-0000-0000-0000-000000005202', 'user-approver', 'APPROVED', 'Conforms to policy', NOW() - INTERVAL '4 days')
ON CONFLICT (id) DO NOTHING;

INSERT INTO "DataIssue" (id, product_id, issue_code, severity, source, message, resolution_status, created_at, resolved_at)
VALUES
  ('00000000-0000-0000-0000-000000005401', 'product-1', 'MISSING_IMAGE', 'MEDIUM', 'CATALOG', 'Primary image is missing', 'OPEN', NOW() - INTERVAL '2 days', NULL)
ON CONFLICT (id) DO NOTHING;

COMMIT;
