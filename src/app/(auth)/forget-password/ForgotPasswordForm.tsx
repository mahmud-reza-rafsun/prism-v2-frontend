"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const forgotPasswordSchema = z.object({
    email: z
        .string()
        .min(1, { message: "Email address is required" })
        .email({ message: "Please enter a valid email address" }),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting, isSubmitSuccessful },
    } = useForm<ForgotPasswordFormData>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {
            email: "",
        },
    });

    const onSubmit = async (data: ForgotPasswordFormData) => {
        console.log("Reset link requested for:", data.email);
        // Add your API call here to send the password reset link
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
                        className="mix-blend-multiply rounded-2xl"
                        src="/logo-white.png"
                        width={300}
                        height={300}
                        alt="Primary Logo"
                    />
                </div>

                {/* Title & Description */}
                <div className="text-center space-y-1.5 mb-6">
                    <h1 className="text-xl font-bold tracking-tight">Reset Password</h1>
                    <p className="text-xs text-muted-foreground">
                        Enter your email address and we will send you a link to reset your password.
                    </p>
                </div>

                {/* Success Message Feedback */}
                {isSubmitSuccessful ? (
                    <div className="space-y-4 text-center">
                        <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                            A password reset link has been sent to your email address.
                        </div>
                        <Link
                            href="/login"
                            className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-foreground hover:underline pt-2"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Back to login
                        </Link>
                    </div>
                ) : (
                    /* Main Form */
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

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full h-11 cursor-pointer rounded-lg bg-[#0F2A5F] text-white font-medium transition-colors hover:bg-[#0C234F] disabled:opacity-70"
                        >
                            {isSubmitting ? "Sending link..." : "Send Reset Link"}
                        </Button>

                        {/* Back to Login Link */}
                        <div className="flex items-center justify-center pt-2">
                            <Link
                                href="/login"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:underline"
                            >
                                <ArrowLeft className="h-3.5 w-3.5" />
                                Back to login
                            </Link>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}