"use client"
import Link from "next/link";
import { registerUser } from "../actions/auth/registerUser";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
const Register = () => {
  const router = useRouter()
    const handleSignUp = async(e)=>{
        e.preventDefault();
        const form = e.target ;
        const name = form.name.value ;
        const email = form.email.value ;
        const password = form.password.value ;
        const data = await registerUser({name , email , password}) ;
        if(data === null){
          return toast.error("This email already existed")
        }
        if(data.insertedId){
          router.push("/login")
        }
    }
  return (
    <section className="pt-20">
      <div className="card bg-base-100 mx-auto w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <form onSubmit={handleSignUp} className="fieldset">
            <label className="label">Full Name</label>
            <input name="name" type="text" className="input" placeholder="Email" />
            <label className="label">Full Name</label>
            <input name="email" type="email" className="input" placeholder="Email" />
            <label className="label">Password</label>
            <input name="password" type="password" className="input" placeholder="Password" />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Register</button>
            <p className="mt-5">Already have an Account ? <Link className="text-amber-500" href="/login" >Login</Link></p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Register;
