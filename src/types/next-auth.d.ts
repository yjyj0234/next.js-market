import { DefaultSession } from "next-auth";

//next-auth를 위한 선언파일
declare module "next-auth" {
    interface Session {
        user?: {
            id?: string;
            role?: string;
        } & DefaultSession["user"];//원래 있던 유저의 세션에 id,role추가
    }
}