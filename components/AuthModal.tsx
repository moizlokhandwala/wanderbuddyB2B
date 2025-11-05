'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion'
import { useAgent } from '@/contexts/AgentContext'
import { AgentRegistrationRequest } from '@/services/agentAuthService'
import { BusinessAddress } from '@/types'
import X from 'lucide-react/dist/esm/icons/x';
import Mail from 'lucide-react/dist/esm/icons/mail';
import Lock from 'lucide-react/dist/esm/icons/lock';
import User from 'lucide-react/dist/esm/icons/user';
import Eye from 'lucide-react/dist/esm/icons/eye';
import EyeOff from 'lucide-react/dist/esm/icons/eye-off';
import Building from 'lucide-react/dist/esm/icons/building';
import Phone from 'lucide-react/dist/esm/icons/phone';
import MapPin from 'lucide-react/dist/esm/icons/map-pin';
import Globe from 'lucide-react/dist/esm/icons/globe';
import Award from 'lucide-react/dist/esm/icons/award';
import CheckCircle from 'lucide-react/dist/esm/icons/check-circle';
import AlertCircle from 'lucide-react/dist/esm/icons/alert-circle';
import ArrowLeft from 'lucide-react/dist/esm/icons/arrow-left';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right';

interface AuthModalProps {
  mode: 'login' | 'register' | 'forgot'
  onClose: () => void
  onModeChange: (mode: 'login' | 'register' | 'forgot') => void
}

type RegistrationStep = 'credentials' | 'agency' | 'address' | 'details'

export default function AuthModal({ mode, onClose, onModeChange }: AuthModalProps) {
  const router = useRouter()
  const { login, register, requestPasswordReset, isLoading } = useAgent()
  
  // UI state
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [currentStep, setCurrentStep] = useState<RegistrationStep>('credentials')

  // Login form data
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  })

  // Registration form data
  const [registrationData, setRegistrationData] = useState<AgentRegistrationRequest>({
    // Credentials
    email: '',
    password: '',
    confirmPassword: '',
    
    // Agency info
    agencyName: '',
    agentName: '',
    phone: '',
    
    // Address
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'USA'
    },
    
    // Optional details
    licenseNumber: '',
    website: '',
    specializations: [],
    yearsOfExperience: undefined,
    certifications: []
  })

  // Forgot password form
  const [forgotEmail, setForgotEmail] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const result = await login(loginData)
    
    if (result.success) {
      onClose()
      router.push('/dashboard')
    } else {
      setError(result.message || 'Login failed')
    }
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const result = await requestPasswordReset(forgotEmail)
    
    if (result.success) {
      setSuccess(result.message)
      setForgotEmail('')
    } else {
      setError(result.message)
    }
  }

  const handleRegistrationStep = () => {
    setError(null)

    switch (currentStep) {
      case 'credentials':
        if (validateCredentials()) {
          setCurrentStep('agency')
        }
        break
      case 'agency':
        if (validateAgencyInfo()) {
          setCurrentStep('address')
        }
        break
      case 'address':
        if (validateAddress()) {
          setCurrentStep('details')
        }
        break
      case 'details':
        handleRegistrationSubmit()
        break
    }
  }

  const handleRegistrationSubmit = async () => {
    const result = await register(registrationData)
    
    if (result.success) {
      setSuccess(result.message || 'Registration successful!')
      // Reset form and go back to login
      setTimeout(() => {
        onModeChange('login')
        setCurrentStep('credentials')
        resetRegistrationForm()
      }, 3000)
    } else {
      setError(result.message || 'Registration failed')
    }
  }

  const validateCredentials = (): boolean => {
    const { email, password, confirmPassword } = registrationData

    if (!email || !password || !confirmPassword) {
      setError('All fields are required')
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address')
      return false
    }

    // Business email check
    const personalDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com']
    const domain = email.toLowerCase().split('@')[1]
    if (personalDomains.includes(domain)) {
      setError('Please use a business email address')
      return false
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long')
      return false
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return false
    }

    return true
  }

  const validateAgencyInfo = (): boolean => {
    const { agencyName, agentName, phone } = registrationData

    if (!agencyName.trim() || !agentName.trim() || !phone.trim()) {
      setError('All agency information is required')
      return false
    }

    if (agencyName.trim().length < 2) {
      setError('Agency name must be at least 2 characters')
      return false
    }

    if (agentName.trim().length < 2) {
      setError('Agent name must be at least 2 characters')
      return false
    }

    if (phone.length < 10) {
      setError('Please enter a valid phone number')
      return false
    }

    return true
  }

  const validateAddress = (): boolean => {
    const { street, city, state, country } = registrationData.address

    if (!street.trim() || !city.trim() || !state.trim() || !country.trim()) {
      setError('Complete business address is required')
      return false
    }

    return true
  }

  const resetRegistrationForm = () => {
    setRegistrationData({
      email: '',
      password: '',
      confirmPassword: '',
      agencyName: '',
      agentName: '',
      phone: '',
      address: {
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'USA'
      },
      licenseNumber: '',
      website: '',
      specializations: [],
      yearsOfExperience: undefined,
      certifications: []
    })
  }

  const updateRegistrationData = (updates: Partial<AgentRegistrationRequest>) => {
    setRegistrationData(prev => ({ ...prev, ...updates }))
  }

  const updateAddress = (updates: Partial<BusinessAddress>) => {
    setRegistrationData(prev => ({
      ...prev,
      address: { ...prev.address, ...updates }
    }))
  }

  const addSpecialization = (spec: string) => {
    if (spec.trim() && !registrationData.specializations.includes(spec.trim())) {
      updateRegistrationData({
        specializations: [...registrationData.specializations, spec.trim()]
      })
    }
  }

  const removeSpecialization = (spec: string) => {
    updateRegistrationData({
      specializations: registrationData.specializations.filter(s => s !== spec)
    })
  }

  const addCertification = (cert: string) => {
    if (cert.trim() && !registrationData.certifications.includes(cert.trim())) {
      updateRegistrationData({
        certifications: [...registrationData.certifications, cert.trim()]
      })
    }
  }

  const removeCertification = (cert: string) => {
    updateRegistrationData({
      certifications: registrationData.certifications.filter(c => c !== cert)
    })
  }

  const getStepTitle = () => {
    switch (currentStep) {
      case 'credentials': return 'Account Credentials'
      case 'agency': return 'Agency Information'  
      case 'address': return 'Business Address'
      case 'details': return 'Additional Details'
      default: return 'Registration'
    }
  }

  const canGoBack = currentStep !== 'credentials'
  const isLastStep = currentStep === 'details'

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {mode === 'login' && 'Agent Sign In'}
                {mode === 'register' && 'Agent Registration'}
                {mode === 'forgot' && 'Reset Password'}
              </h2>
              {mode === 'register' && (
                <p className="text-sm text-gray-600 mt-1">{getStepTitle()}</p>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6">
            {/* Error/Success Messages */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2"
              >
                <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                <span className="text-red-700 text-sm">{error}</span>
              </motion.div>
            )}

            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2"
              >
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-green-700 text-sm">{success}</span>
              </motion.div>
            )}

            {/* Login Form */}
            {mode === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Business Email
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      value={loginData.email}
                      onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="agent@agency.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginData.password}
                      onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                      className="w-full pl-10 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </button>
              </form>
            )}

            {/* Registration Form */}
            {mode === 'register' && (
              <div className="space-y-4">
                {/* Step Content */}
                {currentStep === 'credentials' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Business Email *
                      </label>
                      <div className="relative">
                        <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                        <input
                          type="email"
                          value={registrationData.email}
                          onChange={(e) => updateRegistrationData({ email: e.target.value })}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="agent@agency.com"
                          required
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Use your business email, not personal email</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Password *
                      </label>
                      <div className="relative">
                        <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={registrationData.password}
                          onChange={(e) => updateRegistrationData({ password: e.target.value })}
                          className="w-full pl-10 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="••••••••"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Confirm Password *
                      </label>
                      <div className="relative">
                        <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                        <input
                          type="password"
                          value={registrationData.confirmPassword}
                          onChange={(e) => updateRegistrationData({ confirmPassword: e.target.value })}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="••••••••"
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 'agency' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Agency Name *
                      </label>
                      <div className="relative">
                        <Building className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                        <input
                          type="text"
                          value={registrationData.agencyName}
                          onChange={(e) => updateRegistrationData({ agencyName: e.target.value })}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="Travel Dreams Agency"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Your Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                        <input
                          type="text"
                          value={registrationData.agentName}
                          onChange={(e) => updateRegistrationData({ agentName: e.target.value })}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="John Smith"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Business Phone *
                      </label>
                      <div className="relative">
                        <Phone className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                        <input
                          type="tel"
                          value={registrationData.phone}
                          onChange={(e) => updateRegistrationData({ phone: e.target.value })}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="+1 (555) 123-4567"
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 'address' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Street Address *
                      </label>
                      <div className="relative">
                        <MapPin className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                        <input
                          type="text"
                          value={registrationData.address.street}
                          onChange={(e) => updateAddress({ street: e.target.value })}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="123 Business Street"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          City *
                        </label>
                        <input
                          type="text"
                          value={registrationData.address.city}
                          onChange={(e) => updateAddress({ city: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="New York"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          State *
                        </label>
                        <input
                          type="text"
                          value={registrationData.address.state}
                          onChange={(e) => updateAddress({ state: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="NY"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          ZIP Code
                        </label>
                        <input
                          type="text"
                          value={registrationData.address.zipCode}
                          onChange={(e) => updateAddress({ zipCode: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="10001"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Country *
                        </label>
                        <select
                          value={registrationData.address.country}
                          onChange={(e) => updateAddress({ country: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          required
                        >
                          <option value="USA">United States</option>
                          <option value="CAN">Canada</option>
                          <option value="UK">United Kingdom</option>
                          <option value="AUS">Australia</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 'details' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        License Number
                      </label>
                      <div className="relative">
                        <Award className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                        <input
                          type="text"
                          value={registrationData.licenseNumber}
                          onChange={(e) => updateRegistrationData({ licenseNumber: e.target.value })}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="TA-2024-001"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Agency Website
                      </label>
                      <div className="relative">
                        <Globe className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                        <input
                          type="url"
                          value={registrationData.website}
                          onChange={(e) => updateRegistrationData({ website: e.target.value })}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="https://youragency.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Years of Experience
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="50"
                        value={registrationData.yearsOfExperience || ''}
                        onChange={(e) => updateRegistrationData({ 
                          yearsOfExperience: e.target.value ? parseInt(e.target.value) : undefined 
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="5"
                      />
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      if (canGoBack) {
                        const steps: RegistrationStep[] = ['credentials', 'agency', 'address', 'details']
                        const currentIndex = steps.indexOf(currentStep)
                        setCurrentStep(steps[currentIndex - 1])
                      }
                    }}
                    className={`flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors ${
                      !canGoBack ? 'invisible' : ''
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>

                  <button
                    type="button"
                    onClick={handleRegistrationStep}
                    disabled={isLoading}
                    className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Processing...' : isLastStep ? 'Complete Registration' : 'Continue'}
                    {!isLastStep && <ArrowRight className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {/* Forgot Password Form */}
            {mode === 'forgot' && (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Business Email
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="agent@agency.com"
                      required
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    We'll send reset instructions to your registered email
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Sending...' : 'Send Reset Link'}
                </button>
              </form>
            )}

            {/* Footer Links */}
            <div className="mt-6 text-center space-y-2">
              {mode === 'login' && (
                <>
                  <button
                    onClick={() => onModeChange('forgot')}
                    className="text-primary-600 hover:text-primary-700 text-sm"
                  >
                    Forgot your password?
                  </button>
                  <div className="text-gray-600 text-sm">
                    New travel agent?{' '}
                    <button
                      onClick={() => onModeChange('register')}
                      className="text-primary-600 hover:text-primary-700 font-medium"
                    >
                      Register your agency
                    </button>
                  </div>
                </>
              )}

              {mode === 'register' && (
                <div className="text-gray-600 text-sm">
                  Already have an account?{' '}
                  <button
                    onClick={() => {
                      onModeChange('login')
                      setCurrentStep('credentials')
                    }}
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Sign in
                  </button>
                </div>
              )}

              {mode === 'forgot' && (
                <div className="text-gray-600 text-sm">
                  Remember your password?{' '}
                  <button
                    onClick={() => onModeChange('login')}
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Sign in
                  </button>
                </div>
              )}
            </div>

            {/* Demo Credentials Note */}
            {mode === 'login' && (
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-800 text-xs font-medium mb-1">Demo Credentials:</p>
                <p className="text-blue-700 text-xs">
                  Email: sarah.johnson@wanderlusttravel.com<br />
                  Password: password123
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
