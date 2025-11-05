import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  async sendSms(phoneNumber: string, message: string): Promise<void> {
    this.logger.log(`Sending SMS to ${phoneNumber}: "${message}"`);
    // In a real application, this is where you would integrate with an SMS gateway like Twilio.
    // For this example, we are just logging the message.
    return Promise.resolve();
  }
}
