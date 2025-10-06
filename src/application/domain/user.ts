import { Address } from "./address";
import { Company } from "./company";

export class User {
    constructor(
        public readonly id: number,
        public readonly name: string,
        public username: string,
        public email: string,
        public isActive: boolean,
        public phone: string | null,
        public website: string | null,
        public address: Address | null,
        public company: Company | null
    ) { }

    deactivate() {
        this.isActive = false;
    }
}