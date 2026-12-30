import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { HealthModule } from "./health/health.module";
import { validateEnvironment } from "./config/env.validation";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validate: validateEnvironment,
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.getOrThrow<string>("MONGODB_URI"),
        dbName: configService.getOrThrow<string>("MONGODB_DB_NAME"),
        maxPoolSize: configService.getOrThrow<number>(
          "MONGODB_MAX_POOL_SIZE",
        ),
        serverSelectionTimeoutMS: 5000,
        retryAttempts: 5,
        retryDelay: 3000,
        autoIndex:
          configService.get<string>("NODE_ENV") !== "production",
        bufferCommands: false,
      }),
    }),
    HealthModule,
  ],
})
export class AppModule {}