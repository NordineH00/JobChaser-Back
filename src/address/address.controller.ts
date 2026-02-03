import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, UnauthorizedException } from '@nestjs/common';
import { AccessTokenGuard } from 'src/auth/guard/access-token.guard';
import { AddressService } from './address.service';
import { CreateAddressDto } from './dto/create-adress.dto';
import { UpdateAddressDto } from './dto/update-adress.dto';


@Controller('address')
@UseGuards(AccessTokenGuard)
export class AddressController {
    constructor(private readonly addressService: AddressService) { }

    @Post()
    create(@Body() createAddressDto: CreateAddressDto, @Req() req: any) {
        return this.addressService.create(createAddressDto);
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        if (!id) {
            throw new UnauthorizedException('No userId on request');
        }
        const res = await this.addressService.findOne(id);
        return res;
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateAddressDto: UpdateAddressDto) {
        return this.addressService.update(id, updateAddressDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.addressService.remove(id);
    }
}
