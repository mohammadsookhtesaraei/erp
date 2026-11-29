"use client"

import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"





import { CommandIcon} from "lucide-react"
import { LoaderCircle } from "lucide-react";
import { useEffect } from "react"
import { RegisterForm } from "@/components/register-form"

export default function RegisterPage() {
  const {data:session,status}=useSession();
  const router=useRouter();

useEffect(()=>{


    if(status === "authenticated"){
    router.replace("/dashboard");
  }

},[status,router]);


  if(status === "loading") {
   return (
    <div className="flex min-h-svh items-center justify-center">
      <LoaderCircle className="animate-spin" size={24} />
    </div>
  );
  }
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <a href="#" className="flex items-center gap-2 self-center font-medium">
          <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <CommandIcon  className="size-4" />
          </div>
         Smart Invertory & POS
        </a>
        <RegisterForm/>
      </div>
    </div>
  )
}
