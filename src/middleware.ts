import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export {default} from "next-auth/middleware"

//로그인이 된 사람만 이 경로들에 접근 가능하게
//admin으로 시작하는 경로는 다 로그인해야지 들어올수있도록 설정
//export const config = {matcher: ["/admin/:path*","/user"]}

export async function middleware(req: NextRequest){
    const session = await getToken({ req, secret: process.env.JWT_SECRET });
    console. log('session',session);
    console.log('req.nextUrl.pathname',req.nextUrl.pathname);

    const pathname = req.nextUrl.pathname;

    //로그인된 유저만 접근 가능 
    if(pathname.startsWith('/user') && !session){
        return NextResponse.redirect(new URL("/auth/login",req.url))
    }

    //어드민 유저만 접근 가능
    if(pathname.startsWith('/admin') && (session?.role !== 'Admin')){
        return NextResponse.redirect(new URL('/',req.url))
    }

    //로그인된 유저는 로그인, 회원가입 페이지에 접근 X (세션이 있으면 로그인 된거라 session)
    if(pathname.startsWith('/auth') && session){
        return NextResponse.redirect(new URL('/',req.url));
    }

    //다 아닐 경우 통과시킴 
    return NextResponse.next();
}

