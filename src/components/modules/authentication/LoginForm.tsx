"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { loginSchema } from "@/zod/login.zod";
import { LoginAction } from "./Actions/LoginAction";

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [isPending, startTransition] = useTransition();
    const router = useRouter();

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const handleFillAdminCredentials = () => {
        setValue("email", "rafsun16.it@gmail.com", { shouldValidate: true });
        setValue("password", "12345678", { shouldValidate: true });
        toast.info("Admin credentials auto-filled!");
    };

    const onSubmit = (data: LoginFormData) => {
        startTransition(async () => {
            const res = await LoginAction(data.email, data.password);

            if (!res.success) {
                toast.error(res.error || "Failed to sign in. Please check your credentials.");
                return;
            }

            toast.success("Login successful! Redirecting...");
            router.push("/dashboard");
            router.refresh();
        });
    };

    return (
        <div className="relative flex min-h-screen w-full items-center justify-center bg-background p-4 text-foreground overflow-hidden">
            <div className="relative z-10 w-full max-w-[420px] rounded-2xl border border-border/40 bg-card p-8 backdrop-blur-md">
                <div className="flex items-center justify-center gap-2 mb-6">
                    <Image
                        className="rounded-2xl w-auto h-auto"
                        src={"/logo-white.png"}
                        width={300}
                        height={300}
                        alt="Primary Logo"
                        priority
                    />
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-xs font-semibold">
                            Email address<span className="text-destructive">*</span>
                        </Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="Enter your email address"
                            className="h-11 rounded-lg border-border/60 bg-background/50 px-3 text-sm focus-visible:ring-1"
                            {...register("email")}
                        />
                        {errors.email && (
                            <p className="text-xs text-destructive">{errors.email.message}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password" className="text-xs font-semibold">
                            Password<span className="text-destructive">*</span>
                        </Label>
                        <div className="relative">
                            <Input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••••••"
                                className="h-11 rounded-lg border-border/60 bg-background/50 px-3 pr-10 text-sm focus-visible:ring-1"
                                {...register("password")}
                            />
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon-sm"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                        </div>
                        {errors.password && (
                            <p className="text-xs text-destructive">{errors.password.message}</p>
                        )}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                        <Link
                            href="/forget-password"
                            className="text-xs font-semibold text-foreground hover:underline"
                        >
                            Forgot Password?
                        </Link>
                    </div>

                    <Button
                        type="submit"
                        disabled={isPending}
                        className="w-full h-11 cursor-pointer rounded-lg bg-[#0F2A5F] text-white font-medium transition-colors hover:bg-[#0C234F]"
                    >
                        {isPending ? "Signing in..." : "Sign in to Prism"}
                    </Button>

                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleFillAdminCredentials}
                        className="w-full h-10 gap-2 text-xs font-medium border-border/60 hover:bg-accent"
                    >
                        <ShieldCheck className="h-4 w-4 text-primary" />
                        Fill Admin Credentials
                    </Button>
                </form>
            </div>
        </div>
    );
}
