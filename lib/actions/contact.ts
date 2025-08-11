"use server";

import { redirect } from 'next/navigation';

export interface ContactFormState {
  success: boolean;
  error?: string;
}

/**
 * Server action to handle contact form submission using useFormState signature (2 args).
 */
export async function submitContact(prevState: ContactFormState | undefined, formData: FormData): Promise<ContactFormState> {
  // Honeypot: field named "company" should be empty for legitimate users
  if (formData.get('company')) {
    return { success: true }; // silently ignore bots
  }
  const name = String(formData.get('name') || '');
  const email = String(formData.get('email') || '');
  const projectType = String(formData.get('projectType') || '');
  const budget = String(formData.get('budget') || '');
  const city = String(formData.get('city') || '');
  const timeline = String(formData.get('timeline') || '');
  const message = String(formData.get('message') || '');
  try {
    // In a real implementation, you would send this data to an email service or database
    console.log('Contact submission', { name, email, projectType, budget, city, timeline, message });
    // Optionally redirect to thank you page
    return { success: true };
  } catch (error) {
    return { success: false, error: 'Failed to submit your message. Please try again later.' };
  }
}

/**
 * Server action wrapper compatible with <form action={...}> signature.
 */
export async function submitContactForm(formData: FormData): Promise<void> {
  await submitContact(undefined, formData);
}