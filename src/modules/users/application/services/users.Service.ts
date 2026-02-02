import { ConflictException, Injectable,NotFoundException } from '@nestjs/common';
import { Users } from '../../domain/entities/users.Entity';
import { UserRepository } from '../../domain/repositories/users.Repositories';
import { CreateUserDto } from '../dtos/create-Users.dto';

@Injectable()
export class UsersService{
    constructor(private readonly usersrepo:UserRepository){}
    async registeruser(dto:CreateUserDto):Promise<Users>{
       const {name,email,password}=dto;
        const existingEmail=await this.usersrepo.findByEmail(email)
        if(existingEmail){
            throw new ConflictException('email already exists')
        }
        return await this.usersrepo.createUser(name ,email,password)
    }
    async getUserById(userid:string):Promise<Users|null>{
        return await this.usersrepo.findById(userid);
    }
     async getUserByEmail(email:string):Promise<Users|null>{
        return await this.usersrepo.findByEmail(email);
    }
     async getUserByName(name:string):Promise<Users[]>{
        return await this.usersrepo.findByName(name);
    }
     async deleteUserById(userid:string):Promise<void>{
        await this.usersrepo.removeById(userid);
    }
 async updateUser(
  userId: string,
  updateData: Partial<Users>, 
): Promise<Users> {
  const user = await this.usersrepo.findById(userId);
  if (!user) {
    throw new NotFoundException('User not found');
  }
  Object.assign(user, updateData);
  return this.usersrepo.save(user);
}
}
