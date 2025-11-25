import {
  TrainingBookingRepository,
  CreateTrainingBookingDto,
  TrainingBookingWithClient,
} from "../repositories/TrainingBookingRepository";
import { TrainingRepository } from "../repositories/TrainingRepository";
import { MembershipRepository } from "../repositories/MembershipRepository";
import { TrainingBooking } from "../repositories/TrainingBookingRepository";

export class TrainingBookingService {
  private bookingRepository: TrainingBookingRepository;
  private trainingRepository: TrainingRepository;
  private membershipRepository: MembershipRepository;

  constructor(
    bookingRepository?: TrainingBookingRepository,
    trainingRepository?: TrainingRepository,
    membershipRepository?: MembershipRepository
  ) {
    this.bookingRepository =
      bookingRepository || new TrainingBookingRepository();
    this.trainingRepository = trainingRepository || new TrainingRepository();
    this.membershipRepository =
      membershipRepository || new MembershipRepository();
  }

  private async validateMembershipForDate(
    clientId: number,
    trainingDate: string
  ): Promise<{ valid: boolean; message?: string }> {
    const activeMembership =
      await this.membershipRepository.findActiveByClientId(clientId);

    if (!activeMembership) {
      return {
        valid: false,
        message: "У клієнта немає активного абонемента",
      };
    }

    const membershipEndDate = new Date(
      activeMembership.membership.endDate.toString()
    );
    const trainingDateObj = new Date(trainingDate);

    membershipEndDate.setHours(0, 0, 0, 0);
    trainingDateObj.setHours(0, 0, 0, 0);

    if (trainingDateObj > membershipEndDate) {
      return {
        valid: false,
        message: `Абонемент діє до ${membershipEndDate.toLocaleDateString(
          "uk-UA"
        )}, а тренування заплановане на ${trainingDateObj.toLocaleDateString(
          "uk-UA"
        )}`,
      };
    }

    return { valid: true };
  }

  async createBooking(
    data: CreateTrainingBookingDto
  ): Promise<TrainingBooking> {
    const training = await this.trainingRepository.findById(data.trainingId);
    if (!training) {
      throw new Error("Тренування не знайдено");
    }

    const trainingDate = new Date(training.trainingDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    trainingDate.setHours(0, 0, 0, 0);

    if (trainingDate < today) {
      throw new Error("Неможливо записатися на минуле тренування");
    }

    const alreadyBooked = await this.bookingRepository.checkClientBooking(
      data.trainingId,
      data.clientId
    );
    if (alreadyBooked) {
      throw new Error("Ви вже записані на це тренування");
    }

    const confirmedCount =
      await this.bookingRepository.countConfirmedByTrainingId(data.trainingId);
    if (confirmedCount >= training.maxParticipants) {
      throw new Error("Немає вільних місць на це тренування");
    }

    const membershipValidation = await this.validateMembershipForDate(
      data.clientId,
      training.trainingDate
    );
    if (!membershipValidation.valid) {
      throw new Error(
        membershipValidation.message || "Помилка перевірки абонемента"
      );
    }

    const booking = await this.bookingRepository.create(data);

    await this.bookingRepository.updateTrainingParticipants(data.trainingId);

    return booking;
  }

  async getBookingsByTrainingId(
    trainingId: number
  ): Promise<TrainingBookingWithClient[]> {
    return await this.bookingRepository.findByTrainingId(trainingId);
  }

  /**
   * Get bookings for a client
   */
  async getBookingsByClientId(clientId: number): Promise<TrainingBooking[]> {
    return await this.bookingRepository.findByClientId(clientId);
  }

  async cancelBooking(bookingId: number): Promise<TrainingBooking | null> {
    const booking = await this.bookingRepository.findById(bookingId);
    if (!booking) {
      throw new Error("Запис не знайдено");
    }

    const updated = await this.bookingRepository.updateStatus(
      bookingId,
      "cancelled"
    );

    await this.bookingRepository.updateTrainingParticipants(booking.trainingId);

    return updated;
  }

  async deleteBooking(bookingId: number): Promise<boolean> {
    const booking = await this.bookingRepository.findById(bookingId);
    if (!booking) {
      throw new Error("Запис не знайдено");
    }

    const deleted = await this.bookingRepository.delete(bookingId);

    if (deleted) {
      await this.bookingRepository.updateTrainingParticipants(
        booking.trainingId
      );
    }

    return deleted;
  }
}
