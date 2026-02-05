import { db } from "../db/index.js";
import {users} from "../models/userSchema.js";
import {eq, gt} from 'drizzle-orm';
import bcrypt, { genSalt } from 'bcryptjs';
import { getAllUsers } from "../controllers/userController.js";
import crypto from 'crypto';
class UserService {
    async createUser(userData) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(userData.password,salt);
        const [newUser] = await db.insert(users)
            .values(
                {
                    name: userData.fullName,
                    email: userData.email,
                    password: hashedPassword,
                    
                }
            )
            .returning();
        const {password, ...userWithoutPassword} = newUser;
        return userWithoutPassword;

        

    }
    async findUserbyEmail(email){
        const [user] = await db.select().from(users).where(eq(users.email,email)).limit(1);
        return user;
    }
    async comparePassword(plainPassword, hashedPassword){
        return bcrypt.compare(plainPassword, hashedPassword);
    }

    async findUserbyID(id){
        const [user] = await db.select().from(users).where(eq(users.id,id)).limit(1);
        return user
    }

    async getAllUsers(){
        const allUsers = await db.select().from(users);
        return allUsers;
    }

    async createPasswordResetToken(user){
        const resetToken = crypto.randomBytes(32).toString('hex');
        const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');
        const expiry = new Date(Date.now() + 10 * 60 * 1000);
        await db.update(users).set({passwordResetToken: hashedToken,passwordResetExpires: expiry}).where(eq(users.id,user.id));
        return resetToken;
    }
    async findUserByResetToken(token){
        const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
        const [user] = await db.select().from(users).where(eq(users.passwordResetToken,hashedToken))
        if (!user || user.passwordResetExpires < new Date()) return null;
        return user;

    }


    async resetUserPassword(userId, newPassword){
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword,salt);
        await db.update(users).set({
            password: hashedPassword,
            passwordResetToken: null,
            passwordResetExpires: null
        })
        .where(eq(users.id,userId))
    }

    async clearResetPassword(userId){
        await db.update(users).set({
            passwordResetToken:null,
            passwordResetExpires: null
        }).where(eq(users.id,userId))
    }
}


export default new UserService();
