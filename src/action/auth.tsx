'use server'

import { cookies } from "next/headers";

interface ErrorTypeProps {
    name?: string[];
    email?: string[];
    password?: string[];
    c_password?: string[];
}


export interface StateAction {
    error?: string;
    success?: string;
    user?: {
        id?: number,
        name?: string,
        email?: string,
    }
}

const handleError = (message: ErrorTypeProps): string => {
    const errors: string[] = [];

    Object.keys(message).forEach((key) => {
        const messages = message[key as keyof ErrorTypeProps];
        if (Array.isArray(messages)) {
            messages.forEach((msg) => {
                errors.push(msg);
            });
        }
    });

    return errors.join(', ');
};

async function register(state: StateAction, formData: FormData) {

    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (name === "" || email === "" || password === "") {
        return { error: "All fields are required" };
    }

    if (password !== confirmPassword) {
        return { error: "Passwords do not match" };
    }

    const response = await fetch("http://localhost:8000/api/register", {
        method: "POST",
        body: JSON.stringify({
            name: name,
            email: email,
            password: password,
            c_password: confirmPassword,
        }),
        headers: {
            "Content-Type": "application/json",
        },
    });

    const data = await response.json();

    if (response.ok) {
        return { success: "Registration successful" };
    } else {
        return { error: handleError(data) };
    }
}



async function login(state: StateAction, formData: FormData) {

    const email = formData.get("email");
    const password = formData.get("password");

    if (email === "" || password === "") {
        return { error: "All fields are required" };
    }


    const response = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        body: JSON.stringify({
            email: email,
            password: password,
        }),
        headers: {
            "Content-Type": "application/json"
        },
    });

    const data = await response.json();

    if (response.ok) {

        (await cookies()).set({ name: 'token', value: data.token, httpOnly: true })
        return { success: "Login successful", user: data.user };
    } else {
        return { error: handleError(data) };
    }
}



async function me() {
    const token = (await cookies()).get("token");

    if (!token) {
        return { error: "Unauthorized" };
    }

    const response = await fetch("http://localhost:8000/api/me", {
        method: "GET",
        headers: {
            'Authorization': `Bearer ${token.value}`,
            'Accept': 'application/json'
        }
    });

    const data = await response.json();

    if (response.ok) {
        return { user: data.user }
    } else {
        return { error: handleError(data) }
    }

}


async function logout() {
    const token = (await cookies()).get("token");

    if (!token) {
        return { error: "Unauthorized" };
    }

    const response = await fetch("http://localhost:8000/api/logout", {
        method: "POST",
        headers: {
            'Authorization': `Bearer ${token.value}`,
            'Accept': 'application/json'
        }
    });

    const data = await response.json();

    if (response.ok) {
        (await cookies()).delete(token)
    } else {
        return { error: handleError(data) }
    }

}

export { register, login, me, logout }