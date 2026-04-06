import { describe, expect, it } from "vitest";
import { ShipmentTrackingSimulator } from "../src/application/services/shipment-tracking-simulator";

describe("order smoke", () => {
  it("simulates route", () => {
    const sim = new ShipmentTrackingSimulator();
    const points = sim.generateRoute({ lat: 0, lng: 0 }, { lat: 1, lng: 1 }, 3);
    expect(points).toHaveLength(3);
  });
});
