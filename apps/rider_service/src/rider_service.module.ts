import { Module } from '@nestjs/common';
import { RiderServiceController } from './rider_service.controller';
import { RiderServiceService } from './rider_service.service';

@Module({
  imports: [],
  controllers: [RiderServiceController],
  providers: [RiderServiceService],
})
export class RiderServiceModule {}
