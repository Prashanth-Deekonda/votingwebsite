"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ArrowLeft, BarChart3, RefreshCw, Trophy, TrendingUp, Users, Clock } from "lucide-react"
import Link from "next/link"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Cell, PieChart, Pie } from "recharts"

interface Candidate {
  id: string
  name: string
  party: string
  symbol: string
  votes: number
  percentage: number
  color: string
}

export default function ResultsPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [totalVotes, setTotalVotes] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  useEffect(() => {
    loadResults()
  }, [])

  const loadResults = async () => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockResults = [
        {
          id: "1",
          name: "Dr. Alice Johnson",
          party: "Progressive Alliance Party",
          symbol: "🌱",
          votes: 1847,
          color: "#10b981",
        },
        {
          id: "2",
          name: "Mr. Bob Smith",
          party: "Economic Development Party",
          symbol: "🏭",
          votes: 1234,
          color: "#3b82f6",
        },
        {
          id: "3",
          name: "Ms. Carol Davis",
          party: "Unity & Progress Party",
          symbol: "🤝",
          votes: 892,
          color: "#8b5cf6",
        },
      ]

      const total = mockResults.reduce((sum, candidate) => sum + candidate.votes, 0)
      const resultsWithPercentage = mockResults.map((candidate) => ({
        ...candidate,
        percentage: total > 0 ? (candidate.votes / total) * 100 : 0,
      }))

      setCandidates(resultsWithPercentage.sort((a, b) => b.votes - a.votes))
      setTotalVotes(total)
      setLastUpdated(new Date())
    } catch (error) {
      console.error("Error loading results:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const chartData = candidates.map((candidate) => ({
    name: candidate.name.split(" ")[1], // Last name
    votes: candidate.votes,
    fill: candidate.color,
  }))

  const pieData = candidates.map((candidate) => ({
    name: candidate.name.split(" ")[1],
    value: candidate.votes,
    fill: candidate.color,
  }))

  const winner = candidates.length > 0 ? candidates[0] : null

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
              <h1 className="text-xl font-bold text-gray-900">Election Results</h1>
              <p className="text-sm text-gray-600">Live vote counting</p>
            </div>
            <Button onClick={loadResults} disabled={isLoading} variant="outline">
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Status Banner */}
        <Card className="mb-8 border-0 shadow-sm bg-gradient-to-r from-blue-50 to-green-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Live Results</h2>
                  <p className="text-gray-600">Updated every 30 seconds</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{totalVotes.toLocaleString()}</div>
                <p className="text-gray-600">Total Votes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Winner Announcement */}
        {winner && totalVotes > 0 && (
          <Card className="mb-8 border-0 shadow-lg bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-l-yellow-400">
            <CardContent className="p-8">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Trophy className="h-8 w-8 text-yellow-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Leading Candidate</h3>
                  <div className="flex items-center space-x-4">
                    <span className="text-3xl">{winner.symbol}</span>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">{winner.name}</h4>
                      <p className="text-gray-600">{winner.party}</p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-yellow-600">{winner.votes.toLocaleString()}</div>
                  <p className="text-gray-600">{winner.percentage.toFixed(1)}% of votes</p>
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 mt-2">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Leading
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Charts */}
          <div className="lg:col-span-2 space-y-8">
            {/* Bar Chart */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Vote Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                {totalVotes > 0 ? (
                  <ChartContainer
                    config={{
                      votes: {
                        label: "Votes",
                        color: "#3b82f6",
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="votes" radius={[4, 4, 0, 0]}>
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                ) : (
                  <div className="h-[300px] flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No votes recorded yet</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Pie Chart */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-gray-900">Vote Share</CardTitle>
              </CardHeader>
              <CardContent>
                {totalVotes > 0 ? (
                  <ChartContainer
                    config={{
                      votes: {
                        label: "Votes",
                        color: "#3b82f6",
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                        <ChartTooltip content={<ChartTooltipContent />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                ) : (
                  <div className="h-[300px] flex items-center justify-center text-gray-500">
                    <p>No data available</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Detailed Results */}
          <div className="space-y-6">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-gray-900">Detailed Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {candidates.map((candidate, index) => (
                    <div key={candidate.id} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <div className="text-2xl">{candidate.symbol}</div>
                          <div>
                            <p className="font-semibold text-gray-900">{candidate.name}</p>
                            <p className="text-sm text-gray-600">{candidate.party}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium text-gray-900">{candidate.votes.toLocaleString()} votes</span>
                          <span className="text-gray-600">{candidate.percentage.toFixed(1)}%</span>
                        </div>
                        <Progress value={candidate.percentage} className="h-2" />
                      </div>
                    </div>
                  ))}

                  {candidates.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No results available</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Statistics */}
            <div className="grid gap-4">
              <Card className="border-0 shadow-sm bg-blue-50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">{totalVotes.toLocaleString()}</div>
                  <div className="text-blue-800 text-sm font-medium">Total Votes</div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm bg-green-50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">{candidates.length}</div>
                  <div className="text-green-800 text-sm font-medium">Candidates</div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm bg-purple-50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">72.4%</div>
                  <div className="text-purple-800 text-sm font-medium">Voter Turnout</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center mt-8">
          <Badge variant="outline" className="text-gray-600">
            <Clock className="h-3 w-3 mr-1" />
            Last updated: {lastUpdated.toLocaleString()}
          </Badge>
        </div>
      </div>
    </div>
  )
}
