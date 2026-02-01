"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Link, useRouter } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Phone,
  User,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

type RegisterFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  userType: "B2C" | "B2B";
  companyName?: string;
  companyTaxId?: string;
  acceptTerms: boolean;
  acceptMarketing: boolean;
};

export default function RegisterPage() {
  const router = useRouter();
  const t = useTranslations("auth.register");
  const { setUser } = useAuthStore();

  // Dynamic schema with translations
  const registerSchema = z
    .object({
      firstName: z.string().min(2, t("validation.firstNameTooShort")),
      lastName: z.string().min(2, t("validation.lastNameTooShort")),
      email: z.string().email(t("validation.invalidEmail")),
      phone: z.string().min(9, t("validation.invalidPhone")),
      password: z
        .string()
        .min(8, t("validation.passwordMin"))
        .regex(/[A-Z]/, t("validation.passwordUppercase"))
        .regex(/[a-z]/, t("validation.passwordLowercase"))
        .regex(/[0-9]/, t("validation.passwordNumber")),
      confirmPassword: z.string(),
      userType: z.enum(["B2C", "B2B"]),
      companyName: z.string().optional(),
      companyTaxId: z.string().optional(),
      acceptTerms: z
        .boolean()
        .refine((val) => val === true, t("validation.acceptTerms")),
      acceptMarketing: z.boolean().default(false),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("validation.passwordMismatch"),
      path: ["confirmPassword"],
    });

  const passwordRequirements = [
    { regex: /.{8,}/, label: t("validation.passwordMin") },
    { regex: /[A-Z]/, label: t("validation.passwordUppercase") },
    { regex: /[a-z]/, label: t("validation.passwordLowercase") },
    { regex: /[0-9]/, label: t("validation.passwordNumber") },
  ];

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
  } = useForm<RegisterFormData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(registerSchema) as any,
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      userType: "B2C",
      acceptTerms: false,
      acceptMarketing: false,
    },
  });

  const watchPassword = watch("password", "");
  const watchUserType = watch("userType");

  // Registar via API própria
  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          userType: data.userType,
          companyName: data.companyName,
          companyTaxId: data.companyTaxId,
          marketingConsent: data.acceptMarketing,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Erro ao criar conta");
        return;
      }

      if (result.success && result.data) {
        const { user } = result.data;

        // Fazer login automático após registo
        setUser({
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          name: user.fullName,
          phone: user.phone,
          userType: user.userType,
          type: user.userType,
          isActive: user.isActive,
          profile: user.profile,
          createdAt: new Date(user.createdAt),
          updatedAt: new Date(user.updatedAt),
        });

        // Redirecionar para conta
        router.push("/conta");
      }
    } catch {
      setError(t("error"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-red-50 via-white to-green-50 py-8 px-4">
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
      </div>

      <div className="max-w-lg mx-auto relative z-10">
        {/* Logo */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="text-5xl">🍓</span>
            <span className="text-2xl font-bold text-gray-900">
              Gota Vermelha
            </span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="shadow-2xl border-0">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-2xl">{t("title")}</CardTitle>
              <CardDescription>{t("subtitle")}</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm"
                  >
                    {error}
                  </motion.div>
                )}

                {/* User Type Selection */}
                <div className="space-y-3">
                  <Label>{t("userType")}</Label>
                  <RadioGroup
                    defaultValue="B2C"
                    onValueChange={(value: "B2C" | "B2B") =>
                      setValue("userType", value)
                    }
                    className="grid grid-cols-2 gap-4"
                  >
                    <div
                      className={cn(
                        "flex items-center space-x-3 p-4 border rounded-xl cursor-pointer transition-all",
                        watchUserType === "B2C"
                          ? "border-red-600 bg-red-50"
                          : "hover:border-gray-300",
                      )}
                      onClick={() => setValue("userType", "B2C")}
                    >
                      <RadioGroupItem value="B2C" />
                      <div>
                        <p className="font-medium">{t("b2c")}</p>
                        <p className="text-xs text-gray-500">
                          {t("b2cDescription")}
                        </p>
                      </div>
                    </div>
                    <div
                      className={cn(
                        "flex items-center space-x-3 p-4 border rounded-xl cursor-pointer transition-all",
                        watchUserType === "B2B"
                          ? "border-red-600 bg-red-50"
                          : "hover:border-gray-300",
                      )}
                      onClick={() => setValue("userType", "B2B")}
                    >
                      <RadioGroupItem value="B2B" />
                      <div>
                        <p className="font-medium">{t("b2b")}</p>
                        <p className="text-xs text-gray-500">
                          {t("b2bDescription")}
                        </p>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* Name Fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">{t("firstName")}</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="firstName"
                        placeholder="João"
                        className="pl-10"
                        {...register("firstName")}
                      />
                    </div>
                    {errors.firstName && (
                      <p className="text-sm text-red-500">
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">{t("lastName")}</Label>
                    <Input
                      id="lastName"
                      placeholder="Silva"
                      {...register("lastName")}
                    />
                    {errors.lastName && (
                      <p className="text-sm text-red-500">
                        {errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* B2B Company Fields */}
                <AnimatePresence>
                  {watchUserType === "B2B" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-4 overflow-hidden"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="companyName">{t("companyName")}</Label>
                        <div className="relative">
                          <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <Input
                            id="companyName"
                            placeholder="Empresa SL"
                            className="pl-10"
                            {...register("companyName")}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="companyTaxId">
                          {t("companyTaxId")}
                        </Label>
                        <Input
                          id="companyTaxId"
                          placeholder="B12345678"
                          {...register("companyTaxId")}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Email and Phone */}
                <div className="space-y-2">
                  <Label htmlFor="email">{t("email")}</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      className="pl-10"
                      {...register("email")}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">{t("phone")}</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="phone"
                      placeholder="+34 600 000 000"
                      className="pl-10"
                      {...register("phone")}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-sm text-red-500">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label htmlFor="password">{t("password")}</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="pl-10 pr-10"
                      {...register("password")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  {/* Password Requirements */}
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {passwordRequirements.map((req, index) => (
                      <div
                        key={index}
                        className={cn(
                          "flex items-center gap-2 text-xs",
                          req.regex.test(watchPassword)
                            ? "text-green-600"
                            : "text-gray-400",
                        )}
                      >
                        {req.regex.test(watchPassword) ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <X className="w-3 h-3" />
                        )}
                        {req.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">
                    {t("confirmPassword")}
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="pl-10 pr-10"
                      {...register("confirmPassword")}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-sm text-red-500">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <Separator />

                {/* Terms */}
                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="acceptTerms"
                      checked={watch("acceptTerms")}
                      onCheckedChange={(checked) =>
                        setValue("acceptTerms", checked === true)
                      }
                    />
                    <Label
                      htmlFor="acceptTerms"
                      className="text-sm text-gray-600 cursor-pointer leading-tight"
                    >
                      {t("termsText")}{" "}
                      <Link
                        href="/legal/termos"
                        className="text-red-600 hover:underline"
                      >
                        {t("termsLink")}
                      </Link>{" "}
                      {t("and")}{" "}
                      <Link
                        href="/legal/privacidade"
                        className="text-red-600 hover:underline"
                      >
                        {t("privacyLink")}
                      </Link>
                    </Label>
                  </div>
                  {errors.acceptTerms && (
                    <p className="text-sm text-red-500">
                      {errors.acceptTerms.message}
                    </p>
                  )}

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="acceptMarketing"
                      checked={watch("acceptMarketing")}
                      onCheckedChange={(checked) =>
                        setValue("acceptMarketing", checked === true)
                      }
                    />
                    <Label
                      htmlFor="acceptMarketing"
                      className="text-sm text-gray-600 cursor-pointer leading-tight"
                    >
                      {t("marketing")}
                    </Label>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 h-12 text-base"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      {t("submitting")}
                    </>
                  ) : (
                    <>
                      {t("submit")}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>

              <p className="text-center text-sm text-gray-600 mt-6">
                {t("hasAccount")}{" "}
                <Link
                  href="/auth/login"
                  className="text-red-600 hover:text-red-700 font-medium hover:underline"
                >
                  {t("login")}
                </Link>
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* CSS for blob animation */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}
