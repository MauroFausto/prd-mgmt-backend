export type GeoPoint = { lat: number; lng: number };

export class ShipmentTrackingSimulator {
  generateRoute(origin: GeoPoint, destination: GeoPoint, points: number): GeoPoint[] {
    if (points <= 1) return [origin];
    const result: GeoPoint[] = [];
    for (let i = 0; i < points; i++) {
      const t = i / (points - 1);
      const lat = origin.lat + (destination.lat - origin.lat) * t;
      const lng = origin.lng + (destination.lng - origin.lng) * t;
      result.push({
        lat: Number((lat + this.jitter()).toFixed(6)),
        lng: Number((lng + this.jitter()).toFixed(6))
      });
    }
    return result;
  }

  private jitter(): number {
    return (Math.random() - 0.5) * 0.0005;
  }
}
