'use client'

import { startTransition, useActionState, useEffect, useRef } from "react";
import { register, StateAction } from "../../../action/auth";
import { Bounce, toast } from 'react-toastify';
import { useRouter } from "next/navigation";

export default function RegisterPage() {
    const [state, formAction, pending] = useActionState<StateAction, FormData>(register, { error: '', success: '' })
    const formRef = useRef<HTMLFormElement>(null)
    const router = useRouter()

    useEffect(() => {
        if (state.success) {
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
            router.push("/auth/login");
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
    }, [state, router])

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
                            <label htmlFor="name" className="form-label">Name</label>
                            <input name="name" type="text" className="form-control" id="name" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email address</label>
                            <input name="email" type="email" className="form-control" id="email" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">Password</label>
                            <input name="password" type="password" className="form-control" id="password" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                            <input name="confirmPassword" type="password" className="form-control" id="confirmPassword" />
                        </div>
                        <button disabled={pending} type="submit" className="btn btn-primary">
                            {pending && <div className="spinner-border spinner-border-sm ms-2"></div>}
                            Register
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}