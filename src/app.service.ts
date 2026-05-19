import { Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
  health() {
    return {
      ok: true,
      service: "shop-backend",
      timestamp: new Date().toISOString(),
    };
  }
}
