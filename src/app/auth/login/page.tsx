'use client'

import { login, StateAction } from "@/action/auth";
import { AuthContext } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { startTransition, useActionState, useContext, useEffect, useRef } from "react";
import { Bounce, toast } from "react-toastify";

export default function LoginPage() {

    const [state, formAction, pending] = useActionState<StateAction, FormData>(login, { error: '', success: '' })
    const formRef = useRef<HTMLFormElement>(null)
    const router = useRouter()
    const { loginContext } = useContext(AuthContext)


    useEffect(() => {
        if (state.success && state.user) {
            toast.success(state.success, {
                position: "top-right",
                autoClose: 4000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Bounce,
            });
            loginContext(state.user)
            router.push("/");
            formRef.current?.reset();
        } else if (state.error) {
            toast.error(state.error, {
                position: "top-right",
                autoClose: 4000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Bounce,
            });
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state, router ])

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        startTransition(() => {
            formAction(formData)
        })
    }

    return (
        <div className="container">
            <div className="row justify-content-center mt-5">
                <div className="col-md-4">
                    <form ref={formRef} onSubmit={(e) => handleSubmit(e)}>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email address</label>
                            <input name="email" type="email" className="form-control" id="email" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">Password</label>
                            <input name="password" type="password" className="form-control" id="password" />
                        </div>
                        <button disabled={pending} type="submit" className="btn btn-primary">
                            {pending && <div className="spinner-border spinner-border-sm ms-2"></div>}
                            Login
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}