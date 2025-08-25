import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import { useForm } from 'react-hook-form';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

interface LoginFormInputs {
  email: string;
  password: string;
}

const Login: NextPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>();

  const onSubmit = (data: LoginFormInputs) => {
    // Handle login logic here
    console.log(data);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Head>
        <title>Login</title>
      </Head>
      <h1 className="text-3xl font-bold mb-4">Login</h1>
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
        <Button type="submit">Login</Button>
      </form>
    </div>
  );
};

export default Login;
