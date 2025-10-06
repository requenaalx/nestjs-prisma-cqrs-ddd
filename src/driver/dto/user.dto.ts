import { IsString, IsEmail, IsNumber, IsOptional } from 'class-validator';

export class AddressDto {
    constructor(
        street: string,
        suite: string,
        city: string,
        zipcode: string
    ) {
        this.street = street;
        this.suite = suite;
        this.city = city;
        this.zipcode = zipcode;
    }

    @IsString()
    street: string;

    @IsString()
    suite: string;

    @IsString()
    city: string;

    @IsString()
    zipcode: string;
}

export class CompanyDto {
    constructor(
        name: string,
        catchPhrase?: string,
        bs?: string
    ) {
        this.name = name;
        this.catchPhrase = catchPhrase;
        this.bs = bs;
    }

    @IsString()
    name: string;

    @IsOptional()
    @IsString()
    catchPhrase?: string;

    @IsOptional()
    @IsString()
    bs?: string;
}

export class UserDto {
    constructor(
        id: number,
        name: string,
        username: string,
        email: string,
        phone?: string,
        website?: string,
        address?: AddressDto,
        company?: CompanyDto
    ) {
        this.id = id;
        this.name = name;
        this.username = username;
        this.email = email;
        this.phone = phone;
        this.website = website;
        this.address = address;
        this.company = company;
    }

    @IsNumber()
    id: number;

    @IsString()
    name: string;

    @IsString()
    username: string;

    @IsEmail()
    email: string;

    @IsOptional()
    @IsString()
    phone?: string;

    @IsOptional()
    @IsString()
    website?: string;

    @IsOptional()
    address?: AddressDto;

    @IsOptional()
    company?: CompanyDto;
}
