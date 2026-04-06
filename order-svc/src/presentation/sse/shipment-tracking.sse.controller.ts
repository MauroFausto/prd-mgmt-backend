import { Controller, Param, Sse, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "@product-mgmt/shared";
import { interval, map, Observable } from "rxjs";
import { ShipmentTrackingSimulator } from "../../application/services/shipment-tracking-simulator";

@Controller("api/orders")
@UseGuards(JwtAuthGuard)
export class ShipmentTrackingSseController {
  constructor(private readonly simulator: ShipmentTrackingSimulator) {}

  @Sse(":id/shipment/live")
  live(@Param("id") id: string): Observable<{ data: unknown }> {
    const points = this.simulator.generateRoute(
      { lat: -23.5505, lng: -46.6333 },
      { lat: -23.5614, lng: -46.6565 },
      10
    );
    return interval(1000).pipe(
      map((tick) => ({
        data: {
          orderId: id,
          point: points[tick % points.length],
          capturedAt: new Date().toISOString()
        }
      }))
    );
  }
}
