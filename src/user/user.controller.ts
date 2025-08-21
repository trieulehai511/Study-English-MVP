import { Body, ClassSerializerInterceptor, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards, UseInterceptors } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDTO } from './dto/createUser.dto';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { UpdateUserDto } from './dto/update-user.dto';


@Controller('user')
@UseInterceptors(ClassSerializerInterceptor)
export class UserController {
    constructor(private userService: UserService) {

    }

    @Post()
    createUser(@Body() requestBody: CreateUserDTO) {
        return this.userService.create(requestBody);
    }

    @Get()
    getAllUsers() {
        return this.userService.findAll();
    }

    @Get('/:id')
    getUser(@Param('id') id: number) {
        return this.userService.findById(id);
    }

    @Put(':id')
    @UseGuards(JwtAuthGuard) 
    updateUser(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateUserDto: UpdateUserDto,
    ) {
        return this.userService.update(id, updateUserDto);
    }

    @Delete('/:id')
    deleteUser(@Param('id') id: number) {
        return this.userService.delete(id);
    }

}
