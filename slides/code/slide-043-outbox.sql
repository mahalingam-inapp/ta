-- Outbox table: same transaction as business write
CREATE TABLE outbox (
    event_id   UUID PRIMARY KEY,
    topic      VARCHAR(255) NOT NULL,
    payload    JSONB NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    status     VARCHAR(20) NOT NULL DEFAULT 'pending'  -- pending | published
);

-- Example: in same transaction as inserting an order
-- BEGIN;
--   INSERT INTO orders (id, customer_id, total, status) VALUES (...);
--   INSERT INTO outbox (event_id, topic, payload, created_at, status)
--   VALUES (gen_random_uuid(), 'order/events', '{"type":"OrderPlaced","orderId":"..."}', now(), 'pending');
-- COMMIT;

-- Relay process (separate) polls outbox, publishes to broker, marks status = 'published'.
