import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ImapModule } from './imap/imap.module';
import { EmailModule } from './email/email.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/emailAnalyzer'),
    ImapModule,
    EmailModule,
  ],
})
export class AppModule {}


