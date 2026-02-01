import { db } from "../db/index.js";
import {users} from "../models/userSchema.js";
import {eq} from 'drizzle-orm';
import bcrypt from 'bcryptjs';




class UserService {
    async createUser(userData){
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(userData.password,salt);
        const [newUser] = await db.insert(users)
        .values({
            name: userData.fullName,
            email: userData.email,
            password: hashedPassword,

        })
        .returning();
        const {password, ...userWithoutPassword} = newUser;
        return userWithoutPassword;
    }

    async findUserbyEmail(email){
        const [user] = await db.select().from(users).where(eq(users.email,email)).limit(1);
        return user;
    }
    async getAllUsers(){
        return await db.select().from(users);
    }
}

export default new UserService();