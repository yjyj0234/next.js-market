import NextAuth, { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaAdapter } from "@next-auth/prisma-adapter"
import prisma from '@/helpers/prismadb';
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
adapter: PrismaAdapter(prisma),
providers: [
    GoogleProvider({
    //! 를 넣어줘서 undefined 가 아닌걸로 바꾸기
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            }),
CredentialsProvider({
// The name to display on the sign in form (e.g. "Sign in with ... ")
    name: "Credentials111",

// 'credentials' is used to generate a form on the sign in page.
// You can specify which fields should be submitted, by adding keys to the 'credentials' object.
// e.g. domain, username, password, 2FA token, etc.
// You can pass any HTML attribute to the <input> tag through the object.
credentials: {
    email: { label: "Email", type: "text"},
    password: { label: "Password", type: "password" }
},
async authorize(credentials, req) {
// Add logic here to look up the user from the credentials supplied
        if(!credentials?.email || !credentials?.password){
            throw new Error('Invalid credentials');
        }

        const user = await prisma.user.findUnique({
            where: {
                email: credentials.email
            }
        })

        if (!user || !user?.hashedPassword) {
            throw new Error('Invalid credentials');
        } 
// If you return null then an error will be displayed advising the user to check their details.x
        const isCorrectPassword = await bcrypt.compare(
            credentials.password,
            user.hashedPassword
        )

        if(!isCorrectPassword){
            throw new Error('Invalid credentials');
        }
        return user;

            }
        })
    ],
    session: {
        strategy: 'jwt',
    },
    jwt: {
        secret: process.env.JWT_SECRET,  //여기 secret 랑 middleware 쪽 secret랑 맞춰야함
        maxAge: 30*24*60*60 //30일
    },
    pages: {
        signIn: '/auth/login'
    },
    callbacks: {
        async jwt({ token, user }) {
            // console.log('token',token);
            // console.log('user',user);
            return {...token, ...user}  //여기 데이터가 아래 token 으로 감
        },
        async session({ session, token }){
            // console.log('@',session,token);
            session.user = token;
            return session;
        }
    }
};
export default NextAuth(authOptions);
