'use client'

import React, { useState, useEffect } from 'react'
import { Shuffle, Sparkles, Gift, Clock, Star, Heart, Zap, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface MysteryGift {
  id: string
  name: string
  description: string
  price: number
  category: string
  imageUrl: string
  mysteryScore: number // 1-100
  surpriseLevel: 'mild' | 'moderate' | 'wild'
  tags: string[]
  revealHints: string[]
  isRevealed: boolean
}

interface MysteryModeProps {
  onGiftSelect?: (gift: MysteryGift) => void
  className?: string
}

const MYSTERY_GIFTS: MysteryGift[] = [
  {
    id: 'mystery_1',
    name: 'Levitating Moon Lamp',
    description: 'A mesmerizing 3D printed moon that floats and rotates above its wooden base using magnetic levitation',
    price: 89,
    category: 'Home Decor',
    imageUrl: '/images/moon-lamp.jpg',
    mysteryScore: 95,
    surpriseLevel: 'wild',
    tags: ['unique', 'tech', 'ambient', 'conversation-starter'],
    revealHints: [
      '🌙 Brings celestial wonder indoors',
      '✨ Defies gravity in the most elegant way',
      '🏠 Perfect for creating magical ambiance'
    ],
    isRevealed: false
  },
  {
    id: 'mystery_2',
    name: 'DNA Ancestry + Traits Kit',
    description: 'Discover your genetic heritage and learn about inherited traits, health predispositions, and family connections',
    price: 129,
    category: 'Science & Discovery',
    imageUrl: '/images/dna-kit.jpg',
    mysteryScore: 88,
    surpriseLevel: 'wild',
    tags: ['discovery', 'personal', 'science', 'family'],
    revealHints: [
      '🧬 Unlock the secrets written in your genes',
      '🌍 Journey through your ancestral past',
      '👨‍👩‍👧‍👦 Connect with relatives you never knew existed'
    ],
    isRevealed: false
  },
  {
    id: 'mystery_3',
    name: 'Artisan Chocolate Making Kit',
    description: 'Complete kit with premium cocoa, molds, and tools to create professional-quality chocolates at home',
    price: 67,
    category: 'Food & Craft',
    imageUrl: '/images/chocolate-kit.jpg',
    mysteryScore: 72,
    surpriseLevel: 'moderate',
    tags: ['craft', 'food', 'creative', 'delicious'],
    revealHints: [
      '🍫 Transform simple ingredients into pure joy',
      '👨‍🍳 Become a chocolatier in your own kitchen',
      '🎨 Edible art that melts hearts'
    ],
    isRevealed: false
  },
  {
    id: 'mystery_4',
    name: 'Smart Plant Care System',
    description: 'AI-powered system that monitors soil, light, and humidity to keep plants thriving with automated care',
    price: 156,
    category: 'Smart Home',
    imageUrl: '/images/plant-care.jpg',
    mysteryScore: 81,
    surpriseLevel: 'moderate',
    tags: ['tech', 'plants', 'smart', 'care'],
    revealHints: [
      '🌱 Gives even black thumbs a green touch',
      '🤖 AI becomes your personal plant whisperer',
      '📱 Your garden, managed from anywhere'
    ],
    isRevealed: false
  },
  {
    id: 'mystery_5',
    name: 'Vintage Polaroid Camera Bundle',
    description: 'Restored vintage Polaroid camera with film packs and accessories for instant photography magic',
    price: 94,
    category: 'Photography',
    imageUrl: '/images/polaroid.jpg',
    mysteryScore: 76,
    surpriseLevel: 'mild',
    tags: ['vintage', 'photography', 'instant', 'nostalgia'],
    revealHints: [
      '📸 Captures moments with vintage charm',
      '⚡ Instant gratification in a digital world',
      '🎞️ Every shot becomes a tangible memory'
    ],
    isRevealed: false
  },
  {
    id: 'mystery_6',
    name: 'Meditation Sound Bowl Set',
    description: 'Hand-crafted Tibetan singing bowls with mallets and cushion for meditation and sound therapy',
    price: 78,
    category: 'Wellness',
    imageUrl: '/images/sound-bowls.jpg',
    mysteryScore: 69,
    surpriseLevel: 'mild',
    tags: ['wellness', 'meditation', 'sound', 'mindfulness'],
    revealHints: [
      '🧘‍♀️ Ancient wisdom meets modern wellness',
      '🎵 Vibrations that heal the soul',
      '☮️ Find inner peace through sacred sound'
    ],
    isRevealed: false
  }
]

export default function MysteryMode({ onGiftSelect, className = '' }: MysteryModeProps) {
  const [currentGift, setCurrentGift] = useState<MysteryGift | null>(null)
  const [isSpinning, setIsSpinning] = useState(false)
  const [revealedHints, setRevealedHints] = useState<number>(0)
  const [isRevealed, setIsRevealed] = useState(false)
  const [spinCount, setSpinCount] = useState(0)

  const getRandomGift = (): MysteryGift => {
    const availableGifts = MYSTERY_GIFTS.filter(gift => gift.id !== currentGift?.id)
    return availableGifts[Math.floor(Math.random() * availableGifts.length)]
  }

  const spinForGift = async () => {
    if (isSpinning) return

    setIsSpinning(true)
    setIsRevealed(false)
    setRevealedHints(0)
    setSpinCount(prev => prev + 1)

    // Simulate spinning animation delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    const newGift = getRandomGift()
    setCurrentGift(newGift)
    setIsSpinning(false)

    // Auto-reveal first hint after spin
    setTimeout(() => {
      setRevealedHints(1)
    }, 500)
  }

  const revealNextHint = () => {
    if (!currentGift || revealedHints >= currentGift.revealHints.length) return
    setRevealedHints(prev => prev + 1)
  }

  const revealGift = () => {
    setIsRevealed(true)
    if (currentGift && onGiftSelect) {
      onGiftSelect({ ...currentGift, isRevealed: true })
    }
  }

  const getSurpriseLevelColor = (level: string) => {
    switch (level) {
      case 'mild': return 'bg-green-100 text-green-800 border-green-200'
      case 'moderate': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'wild': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getSurpriseLevelIcon = (level: string) => {
    switch (level) {
      case 'mild': return <Heart className="h-3 w-3" />
      case 'moderate': return <Zap className="h-3 w-3" />
      case 'wild': return <Target className="h-3 w-3" />
      default: return <Star className="h-3 w-3" />
    }
  }

  useEffect(() => {
    // Initialize with a random gift
    if (!currentGift) {
      setCurrentGift(getRandomGift())
    }
  }, [])

  return (
    <motion.div 
      className={cn('relative', className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 border-2 border-purple-200 shadow-xl rounded-3xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div 
                className="p-3 bg-white/20 rounded-full"
                animate={{ rotate: isSpinning ? 360 : 0 }}
                transition={{ duration: 2, repeat: isSpinning ? Infinity : 0, ease: "linear" }}
              >
                <Gift className="h-6 w-6" />
              </motion.div>
              <div>
                <CardTitle className="text-xl font-bold">Mystery Mode</CardTitle>
                <p className="text-purple-100 text-sm">Discover unexpected gifts • Spin {spinCount}/∞</p>
              </div>
            </div>
            <Badge className="bg-white/20 text-white border-white/30 px-3 py-1">
              <Sparkles className="h-3 w-3 mr-1" />
              Surprise Level
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          {/* Spinning Wheel Area */}
          <div className="text-center mb-6">
            <motion.div
              className="relative mx-auto mb-4"
              animate={{ 
                scale: isSpinning ? [1, 1.05, 1] : 1,
                rotate: isSpinning ? 360 : 0
              }}
              transition={{ 
                duration: isSpinning ? 2 : 0.3,
                repeat: isSpinning ? Infinity : 0,
                ease: isSpinning ? "linear" : "easeOut"
              }}
            >
              <div className="w-32 h-32 bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400 rounded-full flex items-center justify-center shadow-2xl">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                  {isSpinning ? (
                    <Shuffle className="h-8 w-8 text-purple-500" />
                  ) : (
                    <Gift className="h-8 w-8 text-purple-500" />
                  )}
                </div>
              </div>
            </motion.div>

            <Button
              onClick={spinForGift}
              disabled={isSpinning}
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-8 py-3 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              {isSpinning ? (
                <>
                  <Shuffle className="h-5 w-5 mr-2 animate-spin" />
                  Spinning...
                </>
              ) : (
                <>
                  <Shuffle className="h-5 w-5 mr-2" />
                  Spin for Mystery Gift
                </>
              )}
            </Button>
          </div>

          {/* Gift Reveal Area */}
          <AnimatePresence mode="wait">
            {currentGift && !isSpinning && (
              <motion.div
                key={currentGift.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                {/* Mystery Score & Surprise Level */}
                <div className="flex items-center justify-center gap-4 mb-4">
                  <Badge variant="outline" className="px-3 py-1">
                    <Star className="h-3 w-3 mr-1 text-yellow-500" />
                    Mystery Score: {currentGift.mysteryScore}/100
                  </Badge>
                  <Badge className={cn('px-3 py-1 border', getSurpriseLevelColor(currentGift.surpriseLevel))}>
                    {getSurpriseLevelIcon(currentGift.surpriseLevel)}
                    <span className="ml-1 capitalize">{currentGift.surpriseLevel} Surprise</span>
                  </Badge>
                </div>

                {/* Hints Section */}
                <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-purple-200">
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Clock className="h-4 w-4 text-purple-500" />
                    Mystery Clues ({revealedHints}/{currentGift.revealHints.length})
                  </h3>
                  
                  <div className="space-y-2 mb-4">
                    <AnimatePresence>
                      {currentGift.revealHints.slice(0, revealedHints).map((hint, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.2 }}
                          className="flex items-center gap-2 p-2 bg-purple-50 rounded-lg"
                        >
                          <span className="text-sm">{hint}</span>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  <div className="flex gap-2">
                    {revealedHints < currentGift.revealHints.length && (
                      <Button
                        onClick={revealNextHint}
                        variant="outline"
                        size="sm"
                        className="border-purple-300 text-purple-600 hover:bg-purple-50"
                      >
                        <Sparkles className="h-3 w-3 mr-1" />
                        Reveal Next Clue
                      </Button>
                    )}
                    
                    {revealedHints >= 2 && (
                      <Button
                        onClick={revealGift}
                        size="sm"
                        className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                      >
                        <Gift className="h-3 w-3 mr-1" />
                        Reveal Gift!
                      </Button>
                    )}
                  </div>
                </div>

                {/* Revealed Gift */}
                <AnimatePresence>
                  {isRevealed && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="bg-white rounded-2xl p-6 border-2 border-green-200 shadow-lg"
                    >
                      <div className="text-center mb-4">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                          className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center mx-auto mb-3"
                        >
                          <Gift className="h-8 w-8 text-white" />
                        </motion.div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">{currentGift.name}</h2>
                        <p className="text-gray-600 mb-3">{currentGift.description}</p>
                        
                        <div className="flex items-center justify-center gap-4 mb-4">
                          <Badge variant="secondary" className="text-lg px-3 py-1">
                            ${currentGift.price}
                          </Badge>
                          <Badge variant="outline">{currentGift.category}</Badge>
                        </div>
                        
                        <div className="flex flex-wrap justify-center gap-2 mb-4">
                          {currentGift.tags.map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        
                        <Button
                          onClick={() => onGiftSelect?.(currentGift)}
                          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-2 rounded-xl"
                        >
                          Add to Wishlist
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  )
}