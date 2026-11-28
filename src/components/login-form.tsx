"use client"

import { cn } from "cn"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useState } from "react";
import { useRouter } from "next/navigation"
import {signIn} from "next-auth/react"
import { toast } from "sonner"
import Link from "next/link"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const[formData,setFormData]=useState<{email:string,password:string}>({
    email:"",
    password:""
  });

  const [loading,setLoading]=useState(false);

  const router=useRouter();


  const handleChangeInput=(e:React.ChangeEvent<HTMLInputElement>):void=>{
  const {name,value}=e.target;
  setFormData((prev)=>({...prev,[name]:value}))
  };

  const handleSubmit=async(e: React.SubmitEvent<HTMLFormElement>) =>{
    e.preventDefault();
   setLoading(true);

   const res= await signIn("credentials",{
    redirect:false,
    email:formData.email,
    password:formData.password
   });

   if(res?.ok){
    toast.success("Logged Successfully");
    router.push("/dashboard")
   }else {
      toast.error("Invalid credentials");
   }

   setLoading(false)
  }




  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>
           Pleade enter credential to continue
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
            
           
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  placeholder="m@example.com"
                  required
                  onChange={handleChangeInput}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input id="password" name="password" value={formData.password} onChange={handleChangeInput} type="password" required />
              </Field>
              <Field>
                <Button type="submit" disabled={loading}>
                   {loading ? "Logging in..." : "Login"}
                </Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <Link href="/register">Sign up</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  )
}
