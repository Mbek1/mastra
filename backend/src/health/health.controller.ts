import {
  Controller,
  Get,
  ServiceUnavailableException,
} from "@nestjs/common";
import { InjectConnection } from "@nestjs/mongoose";
import type { Connection } from "mongoose";

@Controller("health")
export class HealthController {
  constructor(
    @InjectConnection() private readonly databaseConnection: Connection,
  ) {}

  @Get()
  getLiveness() {
    return {
      status: "ok",
      service: "mastra-api",
      timestamp: new Date().toISOString(),
    };
  }

  @Get("ready")
  getReadiness() {
    const isDatabaseConnected = this.databaseConnection.readyState === 1;

    const response = {
      status: isDatabaseConnected ? "ready" : "not_ready",
      database: isDatabaseConnected ? "connected" : "disconnected",
      timestamp: new Date().toISOString(),
    };

    if (!isDatabaseConnected) {
      throw new ServiceUnavailableException(response);
    }

    return response;
  }
}