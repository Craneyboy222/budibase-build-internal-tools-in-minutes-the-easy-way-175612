import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import { useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import { fetchUserProfile, updateUserProfile } from '../lib/api';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

interface ProfileFormInputs {
  name: string;
  email: string;
}

const Profile: NextPage = () => {
  const { data: user, error, isLoading } = useQuery('userProfile', fetchUserProfile);
  const { register, handleSubmit, formState: { errors } } = useForm<ProfileFormInputs>({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || ''
    }
  });

  const onSubmit = async (data: ProfileFormInputs) => {
    await updateUserProfile(data);
    alert('Profile updated successfully');
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading profile</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <Head>
        <title>User Profile</title>
      </Head>
      <h1 className="text-3xl font-bold mb-4">User Profile</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Name"
          type="text"
          {...register('name', { required: 'Name is required' })}
          error={errors.name?.message}
        />
        <Input
          label="Email"
          type="email"
          {...register('email', { required: 'Email is required' })}
          error={errors.email?.message}
        />
        <Button type="submit">Update Profile</Button>
      </form>
    </div>
  );
};

export default Profile;
