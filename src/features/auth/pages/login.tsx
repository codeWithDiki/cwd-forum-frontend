import { z } from "zod";
import { useNavigate } from "react-router";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { useLogin } from "../hooks/use-login";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuthStore } from "../stores/auth-store";


import axios from "axios";

const loginSchema = z.object({
    username: z.string().min(1, "Username is required"),
    password: z.string().min(1, "Password is required"),
    rememberMe: z.string().optional()
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginPage() {
    const navigate = useNavigate();
    const form = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            username: "",
            password: "",
            rememberMe: ""
        }
    });

    const setAuth =
    useAuthStore(
      (state) => state.setAuth
    );

    const loginMutation = useLogin();

    const onSubmit = async (data: LoginFormData) => {
        loginMutation.mutate(data, {
            onSuccess: (response) => {
                setAuth(response.token, response.user);
                
                navigate("/")
            },
            onError: (error) => {
                if(axios.isAxiosError(error)) {
                    console.error("Login failed:", error.response?.data || error.message);

                    if (error.response?.status === 401) {
                        form.setError("username", { message: "Invalid username or password" });
                    }

                }
            }
        })
    }

    return (
        <div className="w-full max-w-md space-y-3">
            <Card className="w-full p-4 max-w-md rounded-sm border border-primary-300">
                <div className="space-y-2">
                    <h1 className="text-2xl font-bold text-center">
                        Login
                    </h1>
                    <p className="text-sm text-center text-muted-foreground">
                        Selamat datang kembali! Silakan masuk dengan akun Anda untuk melanjutkan.
                    </p>
                </div>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
                    <Controller control={form.control} name="username" render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="username">Username</FieldLabel>
                            <Input  {...field} id="username" className="rounded-md" type="text" placeholder="Username" />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )} />
                    <Controller control={form.control} name="password" render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="password">Password</FieldLabel>
                            <Input  {...field} id="password" className="rounded-md" type="password" placeholder="password" />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )} />
                    <Button type="submit" className="block w-full">
                        Login
                    </Button>
                    <Controller control={form.control} name="rememberMe" render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid} orientation="horizontal">
                            <Checkbox  {...field} id="rememberMe" />
                            <FieldLabel htmlFor="rememberMe">Ingat Saya ? </FieldLabel>
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )} />
                </form>
            </Card>
        </div>
    );
}