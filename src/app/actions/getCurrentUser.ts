import { authOptions } from "@/pages/api/auth/[...nextauth]";
import { getServerSession } from "next-auth";

export async function getSession() {
    return await getServerSession(authOptions);
}

export default async function getCurrentUser(){
    try {
        const session = await getSession();

        // 이메일이 없으면 null 반환
        if(!session?.user?.email){
            return null;
        }

        //prisma를 이용해 유저 찾기
        const currentUser = await prisma?.user.findUnique({
            where: {
                //세션유저 이메일이랑 같은 유저 찾기
                email: session.user.email
            }
        })
        if(!currentUser){
            return null;
        }
        return {currentUser};

    }catch (error){
        return null;
    }
}