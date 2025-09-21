import connectDb from "@/lib/db";

export async function GET(){
    try {
     await connectDb();  
     return new Response(JSON.stringify({status:"connected"})) 
    } catch (error) {
        return new Response (JSON.stringify({status:"Failed"}))
    }
}