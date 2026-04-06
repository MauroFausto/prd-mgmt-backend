BEGIN;

INSERT INTO "Order" (
  id, order_number, company_id, created_by_user_id, delivery_address_id, status, payment_status, total_amount, currency_code, requested_at
)
VALUES
  ('00000000-0000-0000-0000-000000004101', 'ORD-1001', 'company-1', 'user-1', 'addr-1', 'PENDENTE', 'PENDING', 420, 'BRL', NOW() - INTERVAL '2 days'),
  ('00000000-0000-0000-0000-000000004102', 'ORD-1002', 'company-1', 'user-2', 'addr-1', 'CONCLUIDO', 'PAID', 5500, 'BRL', NOW() - INTERVAL '5 days'),
  ('00000000-0000-0000-0000-000000004103', 'ORD-1003', 'company-2', 'user-3', 'addr-2', 'CANCELADO', 'REFUNDED', 120, 'BRL', NOW() - INTERVAL '1 day')
ON CONFLICT (id) DO NOTHING;

INSERT INTO "OrderItem" (
  id, order_id, sku_id, sku_code, product_name, quantity, unit_price_snapshot, total_price, item_status
)
VALUES
  ('00000000-0000-0000-0000-000000004201', '00000000-0000-0000-0000-000000004101', 'SKU-MS-001-BLK', 'MS-001-BLK', 'Mouse Wireless', 2, 120, 240, 'ALLOCATED'),
  ('00000000-0000-0000-0000-000000004202', '00000000-0000-0000-0000-000000004101', 'SKU-KB-001-BLK', 'KB-001-BLK', 'Keyboard', 1, 180, 180, 'ALLOCATED'),
  ('00000000-0000-0000-0000-000000004203', '00000000-0000-0000-0000-000000004102', 'SKU-NB-001-8-256', 'NB-001-8-256', 'Notebook Pro 14', 1, 5500, 5500, 'SHIPPED')
ON CONFLICT (id) DO NOTHING;

INSERT INTO "OrderStatusHistory" (id, order_id, from_status, to_status, changed_by_user_id, notes, changed_at)
VALUES
  ('00000000-0000-0000-0000-000000004301', '00000000-0000-0000-0000-000000004101', NULL, 'PENDENTE', 'user-1', 'Created', NOW() - INTERVAL '2 days'),
  ('00000000-0000-0000-0000-000000004302', '00000000-0000-0000-0000-000000004102', 'PENDENTE', 'CONCLUIDO', 'user-2', 'Completed', NOW() - INTERVAL '4 days'),
  ('00000000-0000-0000-0000-000000004303', '00000000-0000-0000-0000-000000004103', 'PENDENTE', 'CANCELADO', 'user-3', 'Cancelled by customer', NOW() - INTERVAL '12 hours')
ON CONFLICT (id) DO NOTHING;

INSERT INTO "Shipment" (
  id, order_id, carrier_name, tracking_code, status, origin_latitude, origin_longitude, destination_latitude, destination_longitude, shipped_at
)
VALUES
  ('00000000-0000-0000-0000-000000004401', '00000000-0000-0000-0000-000000004102', 'FastShip', 'TRK-1002', 'IN_TRANSIT', -23.5505, -46.6333, -22.9068, -43.1729, NOW() - INTERVAL '3 days')
ON CONFLICT (id) DO NOTHING;

INSERT INTO "ShipmentTrackingPoint" (
  id, shipment_id, latitude, longitude, altitude, speed, heading, accuracy, status_description, captured_at
)
VALUES
  ('00000000-0000-0000-0000-000000004501', '00000000-0000-0000-0000-000000004401', -23.55, -46.63, 760, 65, 90, 8, 'Departed hub', NOW() - INTERVAL '2 days'),
  ('00000000-0000-0000-0000-000000004502', '00000000-0000-0000-0000-000000004401', -23.10, -45.90, 720, 72, 88, 9, 'On route', NOW() - INTERVAL '1 day')
ON CONFLICT (id) DO NOTHING;

COMMIT;
