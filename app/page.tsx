"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Vote, Shield, BarChart3, Users, CheckCircle, Lock, Eye, Clock, MessageSquare, Flag, Star, Award, Zap, Globe, Heart } from 'lucide-react'
import Link from "next/link"

export default function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginForm, setLoginForm] = useState({ voterId: "", mobile: "" })
  const [showOtpStep, setShowOtpStep] = useState(false)
  const [otp, setOtp] = useState("")
  const [isVerifying, setIsVerifying] = useState(false)
  const [isSendingOtp, setIsSendingOtp] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [countdown, setCountdown] = useState(0)

  const handleInitialSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loginForm.voterId && loginForm.mobile) {
      setIsSendingOtp(true)
      
      // Simulate API call to send OTP
      await new Promise((resolve) => setTimeout(resolve, 2000))
      
      setShowOtpStep(true)
      setOtpSent(true)
      setIsSendingOtp(false)
      setCountdown(30) // 30 second countdown
      
      // Start countdown timer
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
  }

  const handleOtpVerification = async (e: React.FormEvent) => {
    e.preventDefault()
    if (otp.length === 6) {
      setIsVerifying(true)
      
      // Simulate OTP verification
      await new Promise((resolve) => setTimeout(resolve, 2000))
      
      // For demo, accept any 6-digit OTP
      setIsLoggedIn(true)
      setIsVerifying(false)
      setShowOtpStep(false)
    }
  }

  const resendOtp = async () => {
    setIsSendingOtp(true)
    
    // Simulate resending OTP
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSendingOtp(false)
    setCountdown(30)
    
    // Start countdown timer again
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const goBackToLogin = () => {
    setShowOtpStep(false)
    setOtp("")
    setOtpSent(false)
    setCountdown(0)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* Enhanced Header with Indian Flag Colors */}
      <header className="bg-gradient-to-r from-orange-500 via-white to-green-500 shadow-xl border-b-4 border-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 via-transparent to-green-400/20"></div>
        <div className="container mx-auto px-4 py-6 relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg">
                <Vote className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-800 to-indigo-900 bg-clip-text text-transparent">
                  Digital Voting Portal
                </h1>
                <p className="text-blue-700 font-medium">भारत निर्वाचन आयोग | Election Commission of India</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0 px-4 py-2 shadow-lg">
                <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                Election Active
              </Badge>
              {isLoggedIn && (
                <Badge className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0 px-4 py-2">
                  <Star className="h-3 w-3 mr-1" />
                  Voter ID: {loginForm.voterId}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {!isLoggedIn ? (
          <>
            {/* Enhanced Hero Section */}
            <div className="text-center mb-16 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-100/50 via-transparent to-green-100/50 rounded-3xl"></div>
              <div className="max-w-4xl mx-auto relative">
                <div className="flex items-center justify-center space-x-4 mb-6">
                  <Flag className="h-12 w-12 text-orange-500" />
                  <h2 className="text-5xl font-bold bg-gradient-to-r from-orange-600 via-blue-700 to-green-600 bg-clip-text text-transparent">
                    Secure Digital Voting Platform
                  </h2>
                  <Flag className="h-12 w-12 text-green-500" />
                </div>
                <p className="text-xl text-gray-700 mb-8 font-medium">
                  Cast your vote securely and transparently. Your voice matters in building our democracy.
                </p>
                <div className="text-center mb-8">
                  <p className="text-lg text-blue-700 font-semibold">🇮🇳 सत्यमेव जयते | Truth Alone Triumphs 🇮🇳</p>
                </div>

                {/* Enhanced Key Features */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                  <div className="bg-gradient-to-br from-orange-100 to-orange-50 p-8 rounded-2xl shadow-xl border border-orange-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                      <Shield className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-bold text-orange-800 mb-3 text-xl">100% Secure</h3>
                    <p className="text-orange-700 text-sm leading-relaxed">Advanced encryption and blockchain technology protect your vote with military-grade security</p>
                  </div>

                  <div className="bg-gradient-to-br from-green-100 to-green-50 p-8 rounded-2xl shadow-xl border border-green-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                      <Eye className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-bold text-green-800 mb-3 text-xl">Transparent</h3>
                    <p className="text-green-700 text-sm leading-relaxed">Real-time results and complete transparency in the democratic process with public verification</p>
                  </div>

                  <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-8 rounded-2xl shadow-xl border border-blue-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-bold text-blue-800 mb-3 text-xl">Easy to Use</h3>
                    <p className="text-blue-700 text-sm leading-relaxed">Simple interface designed for all citizens with multilingual support and accessibility features</p>
                  </div>
                </div>

                {/* Trust Indicators */}
                <div className="grid md:grid-cols-4 gap-6 mb-12">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Zap className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-orange-600">99.9%</div>
                    <div className="text-sm text-gray-600">Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Globe className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-green-600">50M+</div>
                    <div className="text-sm text-gray-600">Voters</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-blue-600">100%</div>
                    <div className="text-sm text-gray-600">Verified</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Heart className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-purple-600">24/7</div>
                    <div className="text-sm text-gray-600">Support</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Login Section */}
            <div className="max-w-lg mx-auto">
              <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-blue-50 overflow-hidden">
                <div className="bg-gradient-to-r from-orange-500 via-white to-green-500 h-2"></div>
                <CardHeader className="text-center pb-6 bg-gradient-to-br from-blue-50 to-indigo-50">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    {showOtpStep ? (
                      <MessageSquare className="h-10 w-10 text-white" />
                    ) : (
                      <Vote className="h-10 w-10 text-white" />
                    )}
                  </div>
                  <CardTitle className="text-3xl bg-gradient-to-r from-blue-700 to-indigo-800 bg-clip-text text-transparent">
                    {showOtpStep ? "Verify OTP" : "Voter Login"}
                  </CardTitle>
                  <p className="text-gray-600 mt-2">
                    {showOtpStep 
                      ? `Enter the 6-digit OTP sent to ${loginForm.mobile.replace(/(\d{2})(\d{4})(\d{4})/, '$1****$3')}`
                      : "Enter your details to access the voting portal"
                    }
                  </p>
                </CardHeader>
                <CardContent className="p-8">
                  {!showOtpStep ? (
                    // Enhanced Initial Login Form
                    <form onSubmit={handleInitialSubmit} className="space-y-6">
                      <div>
                        <Label htmlFor="voterId" className="text-gray-700 font-semibold text-lg">
                          Voter ID Number *
                        </Label>
                        <Input
                          id="voterId"
                          type="text"
                          placeholder="Enter your Voter ID"
                          value={loginForm.voterId}
                          onChange={(e) => setLoginForm((prev) => ({ ...prev, voterId: e.target.value }))}
                          className="mt-2 h-14 text-lg border-2 border-blue-200 focus:border-blue-500 rounded-xl"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="mobile" className="text-gray-700 font-semibold text-lg">
                          Registered Mobile Number *
                        </Label>
                        <Input
                          id="mobile"
                          type="tel"
                          placeholder="Enter your mobile number"
                          value={loginForm.mobile}
                          onChange={(e) => setLoginForm((prev) => ({ ...prev, mobile: e.target.value }))}
                          className="mt-2 h-14 text-lg border-2 border-blue-200 focus:border-blue-500 rounded-xl"
                          maxLength={10}
                          required
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full h-14 bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-semibold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                        disabled={isSendingOtp}
                      >
                        {isSendingOtp ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                            Sending OTP...
                          </>
                        ) : (
                          <>
                            <MessageSquare className="h-5 w-5 mr-3" />
                            Send OTP
                          </>
                        )}
                      </Button>
                    </form>
                  ) : (
                    // Enhanced OTP Verification Form
                    <form onSubmit={handleOtpVerification} className="space-y-6">
                      <div>
                        <Label htmlFor="otp" className="text-gray-700 font-semibold text-lg">
                          Enter OTP *
                        </Label>
                        <Input
                          id="otp"
                          type="text"
                          placeholder="Enter 6-digit OTP"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          className="mt-2 h-14 text-center text-2xl tracking-widest border-2 border-green-200 focus:border-green-500 rounded-xl"
                          maxLength={6}
                          required
                        />
                        <p className="text-sm text-blue-600 mt-2 text-center font-medium">
                          For demo: Enter any 6-digit number
                        </p>
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full h-14 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-semibold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                        disabled={isVerifying || otp.length !== 6}
                      >
                        {isVerifying ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                            Verifying...
                          </>
                        ) : (
                          <>
                            <CheckCircle className="h-5 w-5 mr-3" />
                            Verify & Login
                          </>
                        )}
                      </Button>

                      <div className="flex items-center justify-between text-sm">
                        <button
                          type="button"
                          onClick={goBackToLogin}
                          className="text-orange-600 hover:text-orange-700 font-semibold flex items-center"
                        >
                          ← Change Details
                        </button>
                        
                        <div className="text-right">
                          {countdown > 0 ? (
                            <span className="text-gray-500 font-medium">
                              Resend in {countdown}s
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={resendOtp}
                              disabled={isSendingOtp}
                              className="text-green-600 hover:text-green-700 font-semibold disabled:opacity-50"
                            >
                              {isSendingOtp ? "Sending..." : "Resend OTP"}
                            </button>
                          )}
                        </div>
                      </div>
                    </form>
                  )}

                  <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                    <div className="flex items-start space-x-4">
                      <Lock className="h-6 w-6 text-blue-600 mt-1" />
                      <div>
                        <p className="text-sm font-semibold text-blue-900">Secure Login</p>
                        <p className="text-xs text-blue-700 mt-1">
                          {showOtpStep 
                            ? "OTP is valid for 10 minutes and can only be used once"
                            : "Your information is encrypted and secure with 256-bit SSL"
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        ) : (
          <>
            {/* Enhanced Dashboard */}
            <div className="mb-12">
              <div className="bg-gradient-to-r from-orange-100 via-white to-green-100 rounded-2xl shadow-xl border border-gray-200 p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-indigo-800 bg-clip-text text-transparent mb-2">
                      Welcome, Verified Voter
                    </h2>
                    <p className="text-gray-700 text-lg">Your secure voting dashboard is ready</p>
                    <p className="text-blue-600 font-medium mt-1">🇮🇳 Ready to participate in democracy</p>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0 mb-3 px-4 py-2 text-lg">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Verified Voter
                    </Badge>
                    <p className="text-lg font-semibold text-gray-700">ID: {loginForm.voterId}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Quick Actions */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Link href="/vote">
                <Card className="hover:shadow-2xl transition-all duration-300 cursor-pointer border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-50 hover:-translate-y-3 group overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2"></div>
                  <CardContent className="p-8 text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Vote className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="font-bold text-blue-800 mb-3 text-xl">Cast Your Vote</h3>
                    <p className="text-blue-700 text-sm mb-6 leading-relaxed">Select your preferred candidate and make your voice heard</p>
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-semibold py-3 rounded-xl shadow-lg">
                      Start Voting
                    </Button>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/results">
                <Card className="hover:shadow-2xl transition-all duration-300 cursor-pointer border-0 shadow-xl bg-gradient-to-br from-green-50 to-emerald-50 hover:-translate-y-3 group overflow-hidden">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-600 h-2"></div>
                  <CardContent className="p-8 text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <BarChart3 className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="font-bold text-green-800 mb-3 text-xl">View Results</h3>
                    <p className="text-green-700 text-sm mb-6 leading-relaxed">Check live election results and vote counting progress</p>
                    <Button variant="outline" className="w-full border-2 border-green-500 text-green-700 hover:bg-green-500 hover:text-white font-semibold py-3 rounded-xl">
                      View Results
                    </Button>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/admin">
                <Card className="hover:shadow-2xl transition-all duration-300 cursor-pointer border-0 shadow-xl bg-gradient-to-br from-orange-50 to-red-50 hover:-translate-y-3 group overflow-hidden">
                  <div className="bg-gradient-to-r from-orange-500 to-red-600 h-2"></div>
                  <CardContent className="p-8 text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Shield className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="font-bold text-orange-800 mb-3 text-xl">Admin Panel</h3>
                    <p className="text-orange-700 text-sm mb-6 leading-relaxed">Election management and administrative controls</p>
                    <Button variant="outline" className="w-full border-2 border-orange-500 text-orange-700 hover:bg-orange-500 hover:text-white font-semibold py-3 rounded-xl">
                      Access Panel
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            </div>

            {/* Enhanced Election Info */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-50 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2"></div>
                <CardHeader className="bg-gradient-to-r from-blue-100 to-indigo-100">
                  <CardTitle className="flex items-center text-blue-800 text-xl">
                    <Clock className="h-6 w-6 mr-3" />
                    Election Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm">
                      <span className="text-gray-700 font-medium">Voting Started</span>
                      <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0 px-3 py-1">
                        <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                        Active
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm">
                      <span className="text-gray-700 font-medium">Voting Ends</span>
                      <span className="font-bold text-orange-600">Dec 15, 2024 - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm">
                      <span className="text-gray-700 font-medium">Results Declaration</span>
                      <span className="font-bold text-blue-600">Dec 16, 2024 - 10:00 AM</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-xl bg-gradient-to-br from-green-50 to-emerald-50 overflow-hidden">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 h-2"></div>
                <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-100">
                  <CardTitle className="flex items-center text-green-800 text-xl">
                    <Users className="h-6 w-6 mr-3" />
                    Live Statistics
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm">
                      <span className="text-gray-700 font-medium">Total Candidates</span>
                      <span className="font-bold text-3xl text-blue-600">3</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm">
                      <span className="text-gray-700 font-medium">Votes Cast</span>
                      <span className="font-bold text-3xl text-green-600">2,847</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm">
                      <span className="text-gray-700 font-medium">Voter Turnout</span>
                      <span className="font-bold text-3xl text-orange-600">68.2%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>

      {/* Enhanced Footer */}
      <footer className="bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 text-white py-12 mt-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Vote className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-xl">Digital Voting Portal</h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">A secure and transparent platform for democratic participation in the digital age.</p>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-orange-400">Quick Links</h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Voter Guidelines</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help & Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-green-400">Support</h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">24/7 Helpline</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Technical Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-blue-400">Contact</h3>
              <div className="text-gray-300 text-sm space-y-2">
                <p>📧 support@digitalvoting.gov.in</p>
                <p>📞 1800-XXX-XXXX (Toll Free)</p>
                <p>🏛️ Election Commission of India</p>
                <p>🇮🇳 New Delhi, India</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-6 text-center">
            <p className="text-sm text-gray-400">
              © 2024 Digital Voting Portal. All rights reserved. | भारत निर्वाचन आयोग | Government of India
            </p>
            <p className="text-xs text-gray-500 mt-2">
              🇮🇳 Proudly serving the world's largest democracy
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
