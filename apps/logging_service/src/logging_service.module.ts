import { Module } from '@nestjs/common';
import { LoggingServiceController } from './logging_service.controller';
import { LoggingServiceService } from './logging_service.service';
import { MongooseModule } from '@nestjs/mongoose';
 
@Module({
  imports: [MongooseModule.forRoot('mongodb://localhost:27017/logs_db')],
  controllers: [LoggingServiceController],
  providers: [LoggingServiceService],
})
export class LoggingServiceModule {}
