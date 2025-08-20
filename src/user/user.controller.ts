import { Body, ClassSerializerInterceptor, Controller, Delete, Get, Param, Post, Put, UseInterceptors } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDTO } from './dto/createUser.dto';


@Controller('user')
@UseInterceptors(ClassSerializerInterceptor)
export class UserController {
    constructor(private userService: UserService) {
        
    }

    @Post()
    createUser(@Body() requestBody: CreateUserDTO){
        return this.userService.create(requestBody);
    }

    @Get()
    getAllUsers(){
        return this.userService.findAll();
    }

    @Get('/:id')
    getUser(@Param('id') id : number){
        return this.userService.findById(id);
    }

    @Put('/:id')
    updateUser(@Param('id') id: number,@Body() requestBody: any){
        return this.userService.update(id,requestBody);
    }

    @Delete('/:id')
    deleteUser(@Param('id') id: number){
        return this.userService.delete(id);
    }

}
