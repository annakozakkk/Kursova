import nodemailer from "nodemailer";
import { NotificationRepository } from "../repositories/NotificationRepository";

export class NotificationService {
  private transporter: nodemailer.Transporter;
  private notificationRepository: NotificationRepository;

  constructor(notificationRepository: NotificationRepository) {
    this.notificationRepository = notificationRepository;

    // Initialize Nodemailer transporter
    // TODO: Replace with actual SMTP credentials from environment variables
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER || "your-email@gmail.com",
        pass: process.env.SMTP_PASS || "your-password",
      },
    });
  }

  async sendExpirationNotification(
    clientEmail: string,
    clientName: string,
    daysLeft: number,
    clientId: number,
    membershipId: number
  ): Promise<boolean> {
    const subject = "Нагадування про закінчення абонемента";
    const message = `Шановний(а) ${clientName}, ваш абонемент закінчується через ${daysLeft} днів. Будь ласка, подовжте його, щоб продовжити тренування.`;

    try {
      // 1. Send Email
      if (process.env.NODE_ENV === "development" && !process.env.SMTP_USER) {
        console.log(`[SIMULATION] Email to ${clientEmail}: ${message}`);
      } else {
        await this.transporter.sendMail({
          from: '"Fitness Club" <no-reply@fitness.com>',
          to: clientEmail,
          subject: subject,
          text: message,
          html: `<p>${message}</p>`,
        });
        console.log(`[EMAIL SENT] To: ${clientEmail}`);
      }

      // 2. Log to Database
      await this.notificationRepository.create({
        clientId,
        membershipId,
        message,
        notificationType: "expiration_warning",
      });

      return true;
    } catch (error) {
      console.error("Error sending notification:", error);
      return false;
    }
  }
}
