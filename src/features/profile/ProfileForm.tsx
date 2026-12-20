'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { profileSchema, type Profile, type ProfileField, type ProfileInput } from './schema';
import { updateProfile } from './actions';

export default function ProfileForm({ initial }: { initial: Profile }) {
  const { register, handleSubmit, setError, reset,
    formState: { errors, isSubmitting } } =
    useForm<ProfileInput, unknown, Profile>({ resolver: zodResolver(profileSchema), defaultValues: initial });

  const [saved, setSaved] = useState(false);

  const onSubmit = async (values: Profile) => {
    setSaved(false);
    const result = await updateProfile(values);
    if (result.ok) { reset(values); setSaved(true); return; }
    // server-error mapping: field errors go on their fields, the rest on the form root
    let focused = false;
    for (const [field, message] of Object.entries(result.fieldErrors) as [ProfileField, string][]) {
      setError(field, { type: 'server', message }, { shouldFocus: !focused });
      focused = true;
    }
    setError('root.server', { type: result.code, message: `${result.code}: ${result.message}` });
  };

  const field = (name: ProfileField, label: string, props: React.ComponentProps<typeof Input> = {}, hint?: string) => {
    const err = errors[name]?.message;
    const describedBy = [hint && `${name}-hint`, err && `${name}-err`].filter(Boolean).join(' ') || undefined;
    return (
      <div className="space-y-1.5">
        <Label htmlFor={name}>{label}</Label>
        <Input id={name} aria-invalid={!!err} aria-describedby={describedBy}
          {...props} {...register(name, name === 'semester' ? { valueAsNumber: true } : {})} />
        {hint && <p id={`${name}-hint`} className="text-xs text-muted-foreground">{hint}</p>}
        {err && <p id={`${name}-err`} role="alert" className="text-sm text-destructive">{err}</p>}
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="max-w-md space-y-4" aria-describedby="form-status">
      {field('name', 'Full name', { autoComplete: 'name' })}
      {field('email', 'University email', { type: 'email', autoComplete: 'email', inputMode: 'email' }, 'For example fa23-bcs-045@cuilahore.edu.pk')}
      {field('semester', 'Semester', { type: 'number', min: 1, max: 8, inputMode: 'numeric' })}
      <div id="form-status">
        {errors.root?.server && <p role="alert" className="rounded-md border border-destructive/40 p-3 text-sm text-destructive">{errors.root.server.message}</p>}
        {saved && !errors.root && <p role="status" className="text-sm text-green-700 dark:text-green-400">Profile saved.</p>}
      </div>
      <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Save profile'}</Button>
    </form>
  );
}
