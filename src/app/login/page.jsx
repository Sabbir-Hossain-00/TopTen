"use client"
import Link from "next/link";
import {signIn} from "next-auth/react"
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";


const Login = () => {
    const router = useRouter()
    const handleSignIn = async(e)=>{
        e.preventDefault();
        const form = e.target ;
        const email = form.email.value ;
        const password = form.password.value;
        const response = await signIn("credentials",{email , password, callbackUrl:"/",redirect:false});

        if(response.ok){
            toast.success("Login successfull")
            router.push("/all-products");
            form.reset()
        }else{
            toast.error("Invalid Credentials")
        }
    }
  return (
    <section className=" pt-20">
      <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl ">
        <div className="card-body">
          <form onSubmit={handleSignIn} className="fieldset">
            <label className="label">Email</label>
            <input name="email" type="email" className="input" placeholder="Email" />
            <label className="label">Password</label>
            <input name="password" type="password" className="input" placeholder="Password" />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
            <p className=" mt-5">Don't have an Account ? <Link className="text-amber-500" href="/register" >Register</Link></p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Login;
