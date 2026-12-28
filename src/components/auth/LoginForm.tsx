'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { AlertCircle, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const loginSchema = z.object({
  email: z.string().email('Enter a valid work email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  branchCode: z.string().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const [notice, setNotice] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      branchCode: '',
    },
  });

  const onSubmit = async () => {
    setNotice(
      'Authentication endpoints are scheduled for Phase 2. You can inspect the operational shell in preview mode.',
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="space-y-1.5">
        <Label htmlFor="email">Work Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="clinician@aponhealth.org"
          aria-invalid={Boolean(errors.email)}
          {...register('email')}
        />
        {errors.email && (
          <p className="text-xs text-[#9B2C2C]">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••••••"
          aria-invalid={Boolean(errors.password)}
          {...register('password')}
        />
        {errors.password && (
          <p className="text-xs text-[#9B2C2C]">{errors.password.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="branchCode">Branch Code (Optional)</Label>
        <Input
          id="branchCode"
          type="text"
          placeholder="e.g. DHK-NORTH"
          className="font-mono text-xs uppercase"
          {...register('branchCode')}
        />
      </div>

      {notice && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-md border border-forest/20 bg-sage/60 px-3 py-2.5 text-xs text-ink"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
          <div className="space-y-1.5">
            <p>{notice}</p>
            <button
              type="button"
              onClick={() => router.push('/dashboard')}
              className="font-medium text-forest underline underline-offset-2 hover:text-forest-hover"
            >
              Open operational shell preview
            </button>
          </div>
        </div>
      )}

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        <Lock className="h-3.5 w-3.5" />
        Sign in to APON
      </Button>
    </form>
  );
}
