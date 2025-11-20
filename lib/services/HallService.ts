import { HallRepository } from "../repositories/HallRepository";
import { HallListData } from "@/types/Hall/Hall";

export class HallService {
  private hallRepository: HallRepository;

  constructor(hallRepository?: HallRepository) {
    this.hallRepository = hallRepository || new HallRepository();
  }

  async getAllHalls(): Promise<HallListData[]> {
    return await this.hallRepository.findAll();
  }
}

