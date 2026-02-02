import { Injectable } from "@nestjs/common";
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from "typeorm";
import { Users } from "../entities/users.Entity";

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(Users)
    private readonly userRepository: Repository<Users>,
  ) {}
  async createUser(name:string,email:string,password:string):Promise<Users>{
    const user= this.userRepository.create({name,email,password});
    return await this.userRepository.save(user);
  }
  async findById(userid:string):Promise<Users|null>{
    return await this.userRepository.findOne({where:{id:userid}});
  }
async findByEmail(email:string):Promise<Users|null>{
    return await this.userRepository.findOne({where:{email}});
}
async findByName(name:string):Promise<Users[]>{
    return await this.userRepository.find({where:{name}});
}
async removeById(userid:string):Promise<void>{
     await this.userRepository.delete(userid);
}
async save(user: Users): Promise<Users> {
  return await this.userRepository.save(user);
}

}