'use client'

import { User } from './types'
import { authApi } from './api'

export function saveTokens(access: string, refresh: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('accessToken', access)
    localStorage.setItem('refreshToken', refresh)
  }
}

export function clearTokens() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
  }
}

export function getAccessToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('accessToken')
  }
  return null
}

export function getRefreshToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('refreshToken')
  }
  return null
}

export function isAuthenticated(): boolean {
  return getAccessToken() !== null
}

export async function login(email: string, password: string): Promise<User | null> {
  try {
    const response = await authApi.login(email, password)
    saveTokens(response.access, response.refresh)

    // Get user profile
    const user = await authApi.getCurrentUser()
    return user
  } catch (error) {
    console.error('Login failed:', error)
    return null
  }
}

export async function register(data: {
  email: string
  username: string
  password: string
  password2: string
  first_name?: string
  last_name?: string
  phone?: string
}): Promise<User | null> {
  try {
    const response = await authApi.register(data)
    saveTokens(response.access, response.refresh)
    return response.user
  } catch (error) {
    console.error('Registration failed:', error)
    throw error
  }
}

export function logout() {
  clearTokens()
  if (typeof window !== 'undefined') {
    window.location.href = '/auth/login'
  }
}
