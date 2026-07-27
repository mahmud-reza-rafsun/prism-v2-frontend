"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const loginSchema = z.object({
    email: z
        .string()
        .min(1, { message: "Email address is required" })
        .email({ message: "Please enter a valid email address" }),
    password: z
        .string()
        .min(1, { message: "Password is required" })
        .min(6, { message: "Password must be at least 6 characters long" }),
    role: z.enum(["user", "admin"]),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginForm() {
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
            role: "user",
        },
    });

    const currentRole = watch("role");

    const onSubmit = async (data: LoginFormData) => {
        console.log("Validated Form Data:", data);
    };

    return (
        <div className="relative flex min-h-screen w-full items-center justify-center bg-background p-4 text-foreground overflow-hidden">
            {/* Background Concentric Dashed Circles */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                <div className="w-[520px] h-[520px] rounded-full border border-dashed border-foreground/30 flex items-center justify-center">
                    <div className="w-[380px] h-[380px] rounded-full border border-dashed border-foreground/30" />
                </div>
            </div>

            {/* Card Container */}
            <div className="relative z-10 w-full max-w-[420px] rounded-2xl border border-border/40 bg-card p-8 backdrop-blur-md">
                {/* Logo & Brand Header */}
                <div className="flex items-center justify-center gap-2 mb-6">
                    <Image
                        className="rounded-2xl"
                        src={"/logo-white.png"}
                        width={300}
                        height={300}
                        alt="Primary Logo"
                        priority />
                </div>

                {/* Role Selection Buttons */}
                <div className="space-y-3 mb-6">
                    <div className="grid grid-cols-2 gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            className={`w-full rounded-lg text-sm font-medium transition-all ${currentRole === "user"
                                ? "bg-secondary text-secondary-foreground border-transparent"
                                : "border-border/60 text-muted-foreground hover:text-foreground"
                                }`}
                            onClick={() => setValue("role", "user")}
                        >
                            Login as User
                        </Button>

                        <Button
                            type="button"
                            variant="outline"
                            className={`w-full rounded-lg text-sm font-medium transition-all ${currentRole === "admin"
                                ? "bg-secondary text-secondary-foreground border-transparent"
                                : "border-border/60 text-muted-foreground hover:text-foreground"
                                }`}
                            onClick={() => setValue("role", "admin")}
                        >
                            Login as Admin
                        </Button>
                    </div>
                </div>

                {/* Main Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                    {/* Email Field */}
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

                    {/* Password Field */}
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
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {showPassword ? (
                                    <EyeOff className="h-4 w-4" />
                                ) : (
                                    <Eye className="h-4 w-4" />
                                )}
                            </button>
                        </div>
                        {errors.password && (
                            <p className="text-xs text-destructive">{errors.password.message}</p>
                        )}
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between pt-1">
                        <Link
                            href="/forget-password"
                            className="text-xs font-semibold text-foreground hover:underline"
                        >
                            Forgot Password?
                        </Link>
                    </div>

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-11 cursor-pointer rounded-lg bg-[#0F2A5F] text-white font-medium transition-colors hover:bg-[#0C234F]"
                    >
                        Sign in to Prism
                    </Button>
                </form>
            </div>
        </div>
    );
}