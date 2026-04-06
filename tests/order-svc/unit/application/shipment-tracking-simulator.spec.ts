import { describe, expect, it } from "vitest";
import { ShipmentTrackingSimulator } from "../../../../order-svc/src/application/services/shipment-tracking-simulator";

describe("ShipmentTrackingSimulator", () => {
  it("generates tracking points between origin and destination", () => {
    const simulator = new ShipmentTrackingSimulator();
    const points = simulator.generateRoute(
      { lat: -23.5505, lng: -46.6333 },
      { lat: -23.5614, lng: -46.6565 },
      5
    );
    expect(points.length).toBe(5);
  });
});
