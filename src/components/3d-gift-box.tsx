"use client"

import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Mail, Phone, User, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface GiftBoxProps {
  className?: string
}

const occasions = [
  { name: 'Birthday', color: 'from-pink-400 to-rose-500', emoji: '🎂' },
  { name: 'Anniversary', color: 'from-red-400 to-pink-500', emoji: '💕' },
  { name: 'Wedding', color: 'from-purple-400 to-indigo-500', emoji: '💒' },
  { name: 'Christmas', color: 'from-green-400 to-emerald-500', emoji: '🎄' },
  { name: 'Graduation', color: 'from-blue-400 to-cyan-500', emoji: '🎓' },
  { name: 'Baby Shower', color: 'from-yellow-400 to-orange-500', emoji: '👶' }
]

const Confetti = ({ isActive }: { isActive: boolean }) => {
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 2,
    color: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'][Math.floor(Math.random() * 6)]
  }))

  return (
    <AnimatePresence>
      {isActive && (
        <div className="fixed inset-0 pointer-events-none z-40">
          {confettiPieces.map((piece) => (
            <motion.div
              key={piece.id}
              className="absolute w-2 h-2 rounded-full"
              style={{
                backgroundColor: piece.color,
                left: `${piece.x}%`,
                top: '-10px'
              }}
              initial={{ y: -10, rotate: 0, opacity: 1 }}
              animate={{
                y: window.innerHeight + 10,
                rotate: 360,
                opacity: 0
              }}
              transition={{
                duration: piece.duration,
                delay: piece.delay,
                ease: 'easeOut'
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  )
}

const ContactForm = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Handle form submission here
    onClose()
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={onClose}
          />
          
          {/* Sliding Form */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto"
          >
            <Card className="h-full rounded-none border-0">
              <CardHeader className="border-b bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="h-5 w-5" />
                    Contact Us
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    className="text-white hover:bg-white/20"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Full Name
                    </label>
                    <Input
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email Address
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email address"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Phone Number
                    </label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <MessageCircle className="h-4 w-4" />
                      Message
                    </label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Tell us how we can help you..."
                      rows={4}
                      required
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
                
                <div className="mt-8 pt-6 border-t">
                  <h3 className="font-medium mb-4">Other Ways to Reach Us</h3>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      support@gifli.com
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      +1 (555) 123-4567
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default function GiftBox3D({ className = '' }: GiftBoxProps) {
  const [isSpinning, setIsSpinning] = useState(true)
  const [showConfetti, setShowConfetti] = useState(false)
  const [showContactForm, setShowContactForm] = useState(false)
  const [currentSide, setCurrentSide] = useState(0)
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      if (isSpinning) {
        setCurrentSide(prev => (prev + 1) % occasions.length)
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [isSpinning])

  const handleBoxClick = () => {
    setIsSpinning(false)
    setShowConfetti(true)
    
    // Hide confetti and show contact form after 1.5 seconds
    setTimeout(() => {
      setShowConfetti(false)
      setShowContactForm(true)
    }, 1500)
  }

  const handleCloseContactForm = () => {
    setShowContactForm(false)
    setIsSpinning(true)
  }

  return (
    <>
      <div className={`relative ${className}`}>
        {/* 3D Gift Box */}
        <motion.div
          ref={boxRef}
          className="relative w-32 h-32 cursor-pointer perspective-1000"
          onClick={handleBoxClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="relative w-full h-full transform-style-preserve-3d"
            animate={{
              rotateY: isSpinning ? currentSide * 60 : 0,
              rotateX: isSpinning ? Math.sin(Date.now() * 0.001) * 5 : 0
            }}
            transition={{
              duration: isSpinning ? 1 : 0.5,
              ease: 'easeInOut'
            }}
          >
            {occasions.map((occasion, index) => {
              const rotateY = index * 60
              return (
                <div
                  key={occasion.name}
                  className={`absolute inset-0 w-32 h-32 bg-gradient-to-br ${occasion.color} rounded-lg shadow-lg flex flex-col items-center justify-center text-white font-bold border-2 border-white/20`}
                  style={{
                    transform: `rotateY(${rotateY}deg) translateZ(64px)`,
                    backfaceVisibility: 'hidden'
                  }}
                >
                  <div className="text-2xl mb-1">{occasion.emoji}</div>
                  <div className="text-xs text-center px-2">{occasion.name}</div>
                </div>
              )
            })}
          </motion.div>
          
          {/* Glow Effect */}
          <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-blue-400/20 to-purple-400/20 blur-xl -z-10 animate-pulse" />
        </motion.div>
        
        {/* Floating Text */}
        <motion.div
          className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-xs text-gray-600 font-medium">Click for gifts!</p>
        </motion.div>
      </div>
      
      {/* Confetti Animation */}
      <Confetti isActive={showConfetti} />
      
      {/* Contact Form */}
      <ContactForm isOpen={showContactForm} onClose={handleCloseContactForm} />
      
      {/* Custom CSS for 3D transforms */}
      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-preserve-3d {
          transform-style: preserve-3d;
        }
      `}</style>
    </>
  )
}