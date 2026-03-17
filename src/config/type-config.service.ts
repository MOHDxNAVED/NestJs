import { ConfigService } from "@nestjs/config";
import { ConfigType } from "./app.config.type";

export class TypeConfigService extends ConfigService<ConfigType>{}