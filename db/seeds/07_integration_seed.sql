BEGIN;

INSERT INTO "ImportJob" (id, source_type, file_name, status, total_rows, success_rows, failed_rows, started_at, finished_at)
VALUES
  ('00000000-0000-0000-0000-000000006101', 'CSV', 'catalog_import_20260405.csv', 'COMPLETED', 1200, 1190, 10, NOW() - INTERVAL '12 hours', NOW() - INTERVAL '11 hours')
ON CONFLICT (id) DO NOTHING;

INSERT INTO "IntegrationJob" (id, target_system, event_type, status, started_at, finished_at)
VALUES
  ('00000000-0000-0000-0000-000000006201', 'ERP', 'ORDER_CONFIRMED', 'FAILED', NOW() - INTERVAL '6 hours', NOW() - INTERVAL '5 hours'),
  ('00000000-0000-0000-0000-000000006202', 'CRM', 'CUSTOMER_CREATED', 'COMPLETED', NOW() - INTERVAL '3 hours', NOW() - INTERVAL '2 hours')
ON CONFLICT (id) DO NOTHING;

INSERT INTO "IntegrationError" (id, integration_job_id, error_code, error_message, created_at)
VALUES
  ('00000000-0000-0000-0000-000000006301', '00000000-0000-0000-0000-000000006201', 'ERP_TIMEOUT', 'ERP endpoint timeout after 30s', NOW() - INTERVAL '5 hours')
ON CONFLICT (id) DO NOTHING;

INSERT INTO "OutboxEvent" (id, event_type, payload, status, created_at, processed_at)
VALUES
  ('00000000-0000-0000-0000-000000006401', 'ORDER_CREATED', '{"orderId":"ORD-1001"}'::jsonb, 'PENDING', NOW() - INTERVAL '1 hour', NULL),
  ('00000000-0000-0000-0000-000000006402', 'PRICE_CHANGED', '{"skuId":"SKU-NB-001-8-256","newPrice":5600}'::jsonb, 'PROCESSED', NOW() - INTERVAL '4 hours', NOW() - INTERVAL '3 hours'),
  ('00000000-0000-0000-0000-000000006403', 'CUSTOMER_APPROVED', '{"companyId":"company-1"}'::jsonb, 'FAILED', NOW() - INTERVAL '2 hours', NULL)
ON CONFLICT (id) DO NOTHING;

COMMIT;
