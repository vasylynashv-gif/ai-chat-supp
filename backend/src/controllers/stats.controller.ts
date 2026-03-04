import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AppointmentsService } from '../services/appointments.service';
import { CustomersService } from '../services/customers.service';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

@ApiTags('Statistics')
@Controller('stats')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class StatsController {
  constructor(
    private readonly appointmentsService: AppointmentsService,
    private readonly customersService: CustomersService,
  ) {}

  @Get('overview')
  @ApiOperation({ summary: 'Get dashboard overview statistics' })
  async getOverview() {
    const [totalAppointments, totalCustomers, todayAppointments] = await Promise.all([
      this.appointmentsService.count(),
      this.customersService.count(),
      this.appointmentsService.getTodayAppointments(),
    ]);

    return {
      totalAppointments,
      totalCustomers,
      todayAppointments,
    };
  }

  @Get('graph')
  @ApiOperation({ summary: 'Get graph data for charts' })
  async getGraphData() {
    const monthlyStats = await this.appointmentsService.getMonthlyStats();
    
    const formattedData = monthlyStats.map(stat => ({
      month: `${stat._id.year}-${stat._id.month.toString().padStart(2, '0')}`,
      appointments: stat.count,
    }));

    return { monthlyAppointments: formattedData };
  }
}