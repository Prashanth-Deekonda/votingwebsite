"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Vote, CheckCircle, AlertCircle, Clock } from "lucide-react"
import Link from "next/link"

interface Candidate {
  id: string
  name: string
  party: string
  symbol: string
  description: string
  color: string
}

export default function VotePage() {
  const [selectedCandidate, setSelectedCandidate] = useState<string>("")
  const [hasVoted, setHasVoted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)

  const candidates: Candidate[] = [
    {
      id: "1",
      name: "Dr. Alice Johnson",
      party: "Progressive Alliance Party",
      symbol: "🌱",
      description: "Focused on environmental sustainability, healthcare reform, and education development",
      color: "border-green-200 bg-green-50",
    },
    {
      id: "2",
      name: "Mr. Bob Smith",
      party: "Economic Development Party",
      symbol: "🏭",
      description: "Promoting industrial growth, job creation, and infrastructure development",
      color: "border-blue-200 bg-blue-50",
    },
    {
      id: "3",
      name: "Ms. Carol Davis",
      party: "Unity & Progress Party",
      symbol: "🤝",
      description: "Building social harmony, women empowerment, and rural development",
      color: "border-purple-200 bg-purple-50",
    },
  ]

  const handleVoteSubmit = async () => {
    if (!selectedCandidate) return

    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setHasVoted(true)
    setIsSubmitting(false)
    setShowConfirmation(false)
  }

  const selectedCandidateData = candidates.find((c) => c.id === selectedCandidate)

  if (hasVoted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/">
                <Button variant="outline">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <h1 className="text-xl font-bold text-gray-900">Vote Confirmation</h1>
              <div></div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4">Vote Successfully Cast!</h2>
            <p className="text-xl text-gray-600 mb-8">Thank you for participating in the democratic process.</p>

            <Card className="border-0 shadow-lg mb-8">
              <CardContent className="p-8">
                <div className="flex items-center justify-center space-x-4 mb-6">
                  <div className="text-4xl">{selectedCandidateData?.symbol}</div>
                  <div className="text-left">
                    <h3 className="text-xl font-bold text-gray-900">{selectedCandidateData?.name}</h3>
                    <p className="text-gray-600">{selectedCandidateData?.party}</p>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 font-medium">Your vote has been recorded securely</p>
                  <p className="text-green-600 text-sm mt-1">
                    Vote ID: VT-2024-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Link href="/results">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 mr-4">
                  View Results
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline" size="lg">
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div className="text-center">
              <h1 className="text-xl font-bold text-gray-900">Cast Your Vote</h1>
              <p className="text-sm text-gray-600">Select your preferred candidate</p>
            </div>
            <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
              <Clock className="h-3 w-3 mr-1" />
              2h 45m left
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Instructions */}
        <Card className="mb-8 border-0 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Voting Instructions</h3>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Select one candidate by clicking on their card</li>
                  <li>• Review your selection carefully before submitting</li>
                  <li>• Your vote cannot be changed once submitted</li>
                  <li>• Keep your Vote ID safe for future reference</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Candidates */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Your Candidate</h2>

          <RadioGroup value={selectedCandidate} onValueChange={setSelectedCandidate}>
            <div className="space-y-4">
              {candidates.map((candidate) => (
                <div key={candidate.id}>
                  <Label htmlFor={candidate.id} className="cursor-pointer">
                    <Card
                      className={`border-2 transition-all hover:shadow-md ${
                        selectedCandidate === candidate.id
                          ? `${candidate.color} border-current`
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-4">
                          <RadioGroupItem value={candidate.id} id={candidate.id} className="mt-1" />

                          <div className="flex items-center space-x-4 flex-1">
                            <div className="text-4xl">{candidate.symbol}</div>

                            <div className="flex-1">
                              <h3 className="text-xl font-bold text-gray-900 mb-1">{candidate.name}</h3>
                              <p className="text-blue-600 font-medium mb-2">{candidate.party}</p>
                              <p className="text-gray-600 text-sm">{candidate.description}</p>
                            </div>
                          </div>

                          {selectedCandidate === candidate.id && <CheckCircle className="h-6 w-6 text-green-600" />}
                        </div>
                      </CardContent>
                    </Card>
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>

          {/* Submit Button */}
          <div className="mt-8 text-center">
            <Button
              onClick={() => setShowConfirmation(true)}
              disabled={!selectedCandidate}
              size="lg"
              className="bg-green-600 hover:bg-green-700 px-8"
            >
              <Vote className="h-5 w-5 mr-2" />
              Submit My Vote
            </Button>
          </div>
        </div>

        {/* Confirmation Modal */}
        {showConfirmation && selectedCandidateData && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="max-w-md w-full border-0 shadow-xl">
              <CardHeader className="text-center">
                <CardTitle className="text-xl text-gray-900">Confirm Your Vote</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl mb-2">{selectedCandidateData.symbol}</div>
                  <h3 className="font-bold text-gray-900">{selectedCandidateData.name}</h3>
                  <p className="text-gray-600">{selectedCandidateData.party}</p>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-yellow-800 text-sm font-medium">
                    ⚠️ Important: Your vote cannot be changed once submitted
                  </p>
                </div>

                <div className="flex space-x-3">
                  <Button variant="outline" onClick={() => setShowConfirmation(false)} className="flex-1">
                    Cancel
                  </Button>
                  <Button
                    onClick={handleVoteSubmit}
                    disabled={isSubmitting}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    {isSubmitting ? "Submitting..." : "Confirm Vote"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
