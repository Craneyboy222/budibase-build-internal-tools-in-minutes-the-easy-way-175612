import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import { useForm } from 'react-hook-form';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

interface RegisterFormInputs {
  email: string;
  password: string;
  confirmPassword: string;
}

const Register: NextPage = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterFormInputs>();
  const password = watch('password');

  const onSubmit = (data: RegisterFormInputs) => {
    // Handle registration logic here
    console.log(data);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Head>
        <title>Register</title>
      </Head>
      <h1 className="text-3xl font-bold mb-4">Register</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email"
          type="email"
          {...register('email', { required: 'Email is required' })}
          error={errors.email?.message}
        />
        <Input
          label="Password"
          type="password"
          {...register('password', { required: 'Password is required' })}
          error={errors.password?.message}
        />
        <Input
          label="Confirm Password"
          type="password"
          {...register('confirmPassword', {
            validate: value => value === password || 'Passwords do not match'
          })}
          error={errors.confirmPassword?.message}
        />
        <Button type="submit">Register</Button>
      </form>
    </div>
  );
};

export default Register;
