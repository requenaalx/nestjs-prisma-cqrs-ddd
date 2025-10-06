import { Injectable } from "@nestjs/common";
import { FindById } from "./find-by-id";
import { FindByName } from "./find-by-name";
import { FindAll } from "./find-all";

@Injectable()
export class Queries {
    constructor(
        public readonly findById: FindById,
        public readonly findByName: FindByName,
        public readonly findAll: FindAll,
    ) { }
}
