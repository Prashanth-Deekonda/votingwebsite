"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Shield, UserPlus, Play, Square, FileText, AlertTriangle, CheckCircle, XCircle, Settings, Users, BarChart3, Clock, Edit3, Trash2, Save, X, Plus, Award, Flag, Star } from 'lucide-react'
import Link from "next/link"

interface Candidate {
  id: number
  name: string
  party: string
  symbol: string
  description: string
  age: number
  education: string
  constituency: string
  manifesto: string
}

interface LogEntry {
  id: number
  timestamp: Date
  action: string
  details: string
  type: "info" | "warning" | "error" | "success"
}

export default function AdminPage() {
  const [isAdmin, setIsAdmin] = useState(true)
  const [electionActive, setElectionActive] = useState(true)
  const [editingCandidate, setEditingCandidate] = useState<number | null>(null)
  const [candidates, setCandidates] = useState<Candidate[]>([])

  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      timestamp: new Date(),
      action: "Election Started",
      details: "Voting process initiated successfully",
      type: "success",
    },
    {
      id: 2,
      timestamp: new Date(Date.now() - 3600000),
      action: "System Check",
      details: "All systems operational",
      type: "success",
    },
  ])

  const [newCandidate, setNewCandidate] = useState({
    name: "",
    party: "",
    symbol: "",
    description: "",
    age: "",
    education: "",
    constituency: "",
    manifesto: "",
  })

  const [editForm, setEditForm] = useState<Candidate | null>(null)

  const addLog = (action: string, details: string, type: LogEntry["type"] = "info") => {
    const newLog: LogEntry = {
      id: logs.length + 1,
      timestamp: new Date(),
      action,
      details,
      type,
    }
    setLogs((prev) => [newLog, ...prev])
  }

  const addCandidate = async () => {
    if (!newCandidate.name || !newCandidate.party || !newCandidate.symbol) {
      alert("Please fill in all required fields (Name, Party, Symbol)")
      return
    }

    const candidate: Candidate = {
      id: candidates.length + 1,
      name: newCandidate.name,
      party: newCandidate.party,
      symbol: newCandidate.symbol,
      description: newCandidate.description,
      age: parseInt(newCandidate.age) || 0,
      education: newCandidate.education,
      constituency: newCandidate.constituency,
      manifesto: newCandidate.manifesto,
    }

    setCandidates((prev) => [...prev, candidate])
    setNewCandidate({
      name: "",
      party: "",
      symbol: "",
      description: "",
      age: "",
      education: "",
      constituency: "",
      manifesto: "",
    })
    addLog("Nomination Added", `${candidate.name} from ${candidate.party} registered successfully`, "success")
  }

  const startEdit = (candidate: Candidate) => {
    setEditingCandidate(candidate.id)
    setEditForm({ ...candidate })
  }

  const cancelEdit = () => {
    setEditingCandidate(null)
    setEditForm(null)
  }

  const saveEdit = () => {
    if (!editForm) return

    setCandidates((prev) =>
      prev.map((candidate) => (candidate.id === editForm.id ? editForm : candidate))
    )
    setEditingCandidate(null)
    setEditForm(null)
    addLog("Nomination Updated", `${editForm.name}'s details have been updated`, "info")
  }

  const removeCandidate = async (candidateId: number) => {
    if (electionActive) {
      alert("Cannot remove nominations while election is active. Please stop the election first.")
      return
    }

    const candidateToRemove = candidates.find((c) => c.id === candidateId)
    if (candidateToRemove && confirm(`Are you sure you want to remove ${candidateToRemove.name}'s nomination? This action cannot be undone.`)) {
      setCandidates((prev) => prev.filter((candidate) => candidate.id !== candidateId))
      addLog(
        "Nomination Removed",
        `${candidateToRemove.name} from ${candidateToRemove.party} has been removed from the election`,
        "warning"
      )
    }
  }

  const toggleElection = async () => {
    setElectionActive(!electionActive)
    const action = electionActive ? "Election Stopped" : "Election Started"
    const details = electionActive ? "Voting has been disabled" : "Voting is now active"
    addLog(action, details, electionActive ? "warning" : "success")
  }

  const getLogIcon = (type: LogEntry["type"]) => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-orange-600" />
      case "error":
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <FileText className="h-4 w-4 text-blue-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* Header with Indian Flag Colors */}
      <header className="bg-gradient-to-r from-orange-500 via-white to-green-500 shadow-lg border-b-4 border-blue-600">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="outline" className="bg-white/90 border-blue-200 hover:bg-blue-50">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-3 mb-2">
                <Flag className="h-8 w-8 text-blue-600" />
                <h1 className="text-2xl font-bold text-blue-900">Election Commission Portal</h1>
                <Flag className="h-8 w-8 text-blue-600" />
              </div>
              <p className="text-blue-700 font-medium">भारत निर्वाचन आयोग | Election Commission of India</p>
            </div>
            <Badge className="bg-red-100 text-red-800 border-red-300 px-4 py-2">
              <Shield className="h-4 w-4 mr-2" />
              Admin Access
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Quick Stats with Indian Colors */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-100 to-orange-50 border-l-4 border-l-orange-500">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-orange-800">{candidates.length}</div>
              <div className="text-orange-700 text-sm font-medium">Nominations</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-green-100 to-green-50 border-l-4 border-l-green-500">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-green-800">2,847</div>
              <div className="text-green-700 text-sm font-medium">Total Votes</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-100 to-blue-50 border-l-4 border-l-blue-500">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Award className="h-6 w-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-blue-800">68.2%</div>
              <div className="text-blue-700 text-sm font-medium">Turnout</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-100 to-purple-50 border-l-4 border-l-purple-500">
            <CardContent className="p-6 text-center">
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${
                  electionActive ? "bg-green-500" : "bg-gray-500"
                }`}
              >
                {electionActive ? (
                  <Play className="h-6 w-6 text-white" />
                ) : (
                  <Square className="h-6 w-6 text-white" />
                )}
              </div>
              <div className="text-2xl font-bold text-purple-800">{electionActive ? "Active" : "Stopped"}</div>
              <div className="text-purple-700 text-sm font-medium">Election Status</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="nominations" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gradient-to-r from-orange-100 via-white to-green-100 border border-blue-200">
            <TabsTrigger value="nominations" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              Nominations
            </TabsTrigger>
            <TabsTrigger value="control" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              Election Control
            </TabsTrigger>
            <TabsTrigger value="logs" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              Activity Logs
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Enhanced Nominations Management */}
          <TabsContent value="nominations">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Add New Nomination */}
              <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-50">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
                  <CardTitle className="flex items-center">
                    <UserPlus className="h-5 w-5 mr-2" />
                    Add New Nomination
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-gray-700 font-medium">
                        Candidate Name *
                      </Label>
                      <Input
                        id="name"
                        value={newCandidate.name}
                        onChange={(e) => setNewCandidate((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter full name"
                        className="mt-1 border-blue-200 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <Label htmlFor="party" className="text-gray-700 font-medium">
                        Political Party *
                      </Label>
                      <Input
                        id="party"
                        value={newCandidate.party}
                        onChange={(e) => setNewCandidate((prev) => ({ ...prev, party: e.target.value }))}
                        placeholder="Enter party name"
                        className="mt-1 border-blue-200 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="symbol" className="text-gray-700 font-medium">
                        Election Symbol *
                      </Label>
                      <Input
                        id="symbol"
                        value={newCandidate.symbol}
                        onChange={(e) => setNewCandidate((prev) => ({ ...prev, symbol: e.target.value }))}
                        placeholder="🏛️"
                        className="mt-1 border-blue-200 focus:border-blue-500 text-center text-2xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="age" className="text-gray-700 font-medium">
                        Age
                      </Label>
                      <Input
                        id="age"
                        type="number"
                        value={newCandidate.age}
                        onChange={(e) => setNewCandidate((prev) => ({ ...prev, age: e.target.value }))}
                        placeholder="35"
                        className="mt-1 border-blue-200 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <Label htmlFor="constituency" className="text-gray-700 font-medium">
                        Constituency
                      </Label>
                      <Input
                        id="constituency"
                        value={newCandidate.constituency}
                        onChange={(e) => setNewCandidate((prev) => ({ ...prev, constituency: e.target.value }))}
                        placeholder="Delhi Central"
                        className="mt-1 border-blue-200 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="education" className="text-gray-700 font-medium">
                      Educational Qualification
                    </Label>
                    <Input
                      id="education"
                      value={newCandidate.education}
                      onChange={(e) => setNewCandidate((prev) => ({ ...prev, education: e.target.value }))}
                      placeholder="Masters in Political Science"
                      className="mt-1 border-blue-200 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description" className="text-gray-700 font-medium">
                      Brief Description
                    </Label>
                    <Textarea
                      id="description"
                      value={newCandidate.description}
                      onChange={(e) => setNewCandidate((prev) => ({ ...prev, description: e.target.value }))}
                      placeholder="Brief background and key focus areas"
                      rows={2}
                      className="mt-1 border-blue-200 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <Label htmlFor="manifesto" className="text-gray-700 font-medium">
                      Key Manifesto Points
                    </Label>
                    <Textarea
                      id="manifesto"
                      value={newCandidate.manifesto}
                      onChange={(e) => setNewCandidate((prev) => ({ ...prev, manifesto: e.target.value }))}
                      placeholder="Key promises and agenda items"
                      rows={3}
                      className="mt-1 border-blue-200 focus:border-blue-500"
                    />
                  </div>

                  <Button 
                    onClick={addCandidate} 
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-medium py-3"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Nomination
                  </Button>
                </CardContent>
              </Card>

              {/* Nominations List */}
              <Card className="border-0 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-t-lg">
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Users className="h-5 w-5 mr-2" />
                      Registered Nominations
                    </span>
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                      {candidates.length} Total
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {candidates.map((candidate, index) => (
                      <div key={candidate.id} className="border border-gray-200 rounded-lg p-4 bg-gradient-to-r from-gray-50 to-blue-50">
                        {editingCandidate === candidate.id ? (
                          // Edit Mode
                          <div className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-3">
                              <Input
                                value={editForm?.name || ""}
                                onChange={(e) => setEditForm(prev => prev ? {...prev, name: e.target.value} : null)}
                                placeholder="Name"
                                className="border-blue-200"
                              />
                              <Input
                                value={editForm?.party || ""}
                                onChange={(e) => setEditForm(prev => prev ? {...prev, party: e.target.value} : null)}
                                placeholder="Party"
                                className="border-blue-200"
                              />
                            </div>
                            <div className="grid md:grid-cols-3 gap-3">
                              <Input
                                value={editForm?.symbol || ""}
                                onChange={(e) => setEditForm(prev => prev ? {...prev, symbol: e.target.value} : null)}
                                placeholder="Symbol"
                                className="border-blue-200 text-center text-xl"
                              />
                              <Input
                                type="number"
                                value={editForm?.age || ""}
                                onChange={(e) => setEditForm(prev => prev ? {...prev, age: parseInt(e.target.value) || 0} : null)}
                                placeholder="Age"
                                className="border-blue-200"
                              />
                              <Input
                                value={editForm?.constituency || ""}
                                onChange={(e) => setEditForm(prev => prev ? {...prev, constituency: e.target.value} : null)}
                                placeholder="Constituency"
                                className="border-blue-200"
                              />
                            </div>
                            <Textarea
                              value={editForm?.description || ""}
                              onChange={(e) => setEditForm(prev => prev ? {...prev, description: e.target.value} : null)}
                              placeholder="Description"
                              rows={2}
                              className="border-blue-200"
                            />
                            <div className="flex space-x-2">
                              <Button onClick={saveEdit} size="sm" className="bg-green-600 hover:bg-green-700">
                                <Save className="h-4 w-4 mr-1" />
                                Save
                              </Button>
                              <Button onClick={cancelEdit} variant="outline" size="sm">
                                <X className="h-4 w-4 mr-1" />
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          // View Mode
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center font-bold text-white">
                                {index + 1}
                              </div>
                              <div className="text-3xl">{candidate.symbol}</div>
                              <div>
                                <h4 className="font-bold text-gray-900 text-lg">{candidate.name}</h4>
                                <p className="text-blue-600 font-medium">{candidate.party}</p>
                                {candidate.constituency && (
                                  <p className="text-sm text-gray-600">📍 {candidate.constituency}</p>
                                )}
                                {candidate.age > 0 && (
                                  <p className="text-sm text-gray-600">Age: {candidate.age}</p>
                                )}
                                {candidate.description && (
                                  <p className="text-xs text-gray-500 mt-1 max-w-md">{candidate.description}</p>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                ID: {candidate.id}
                              </Badge>
                              <Button
                                onClick={() => startEdit(candidate)}
                                variant="outline"
                                size="sm"
                                className="text-blue-600 border-blue-200 hover:bg-blue-50"
                              >
                                <Edit3 className="h-4 w-4 mr-1" />
                                Edit
                              </Button>
                              <Button
                                onClick={() => removeCandidate(candidate.id)}
                                variant="outline"
                                size="sm"
                                className="text-red-600 border-red-200 hover:bg-red-50"
                                disabled={electionActive}
                              >
                                <Trash2 className="h-4 w-4 mr-1" />
                                Remove
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}

                    {candidates.length === 0 && (
                      <div className="text-center py-12 text-gray-500">
                        <Users className="h-16 w-16 mx-auto mb-4 opacity-50" />
                        <h3 className="text-lg font-medium mb-2">No Nominations Yet</h3>
                        <p className="text-sm">Add candidates using the form on the left</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Election Control */}
          <TabsContent value="control">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-xl bg-gradient-to-br from-green-50 to-emerald-50">
                <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-t-lg">
                  <CardTitle className="flex items-center">
                    <Settings className="h-5 w-5 mr-2" />
                    Election Controls
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">Election Status</h3>
                      <Badge className={`mt-2 ${electionActive ? "bg-green-100 text-green-800 border-green-300" : "bg-gray-100 text-gray-800 border-gray-300"}`}>
                        <div className={`w-2 h-2 rounded-full mr-2 ${electionActive ? "bg-green-500" : "bg-gray-500"}`}></div>
                        {electionActive ? "Active" : "Stopped"}
                      </Badge>
                    </div>
                    <Button
                      onClick={toggleElection}
                      className={`px-6 py-3 font-medium ${electionActive 
                        ? "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800" 
                        : "bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                      }`}
                    >
                      {electionActive ? (
                        <>
                          <Square className="h-4 w-4 mr-2" />
                          Stop Election
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Start Election
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="space-y-4 bg-white p-4 rounded-lg border border-gray-200">
                    <h4 className="font-semibold text-gray-900 flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      Election Timeline
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Voting Started</span>
                        <span className="font-medium text-green-600">Dec 10, 2024 - 8:00 AM</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Voting Ends</span>
                        <span className="font-medium text-orange-600">Dec 15, 2024 - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Results Declaration</span>
                        <span className="font-medium text-blue-600">Dec 16, 2024 - 10:00 AM</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-xl bg-gradient-to-br from-orange-50 to-yellow-50">
                <CardHeader className="bg-gradient-to-r from-orange-600 to-yellow-600 text-white rounded-t-lg">
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Live Statistics
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-lg border border-blue-200 text-center">
                      <div className="text-2xl font-bold text-blue-600">4,156</div>
                      <div className="text-sm text-gray-600">Registered Voters</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-green-200 text-center">
                      <div className="text-2xl font-bold text-green-600">2,847</div>
                      <div className="text-sm text-gray-600">Votes Cast</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-orange-200 text-center">
                      <div className="text-2xl font-bold text-orange-600">68.2%</div>
                      <div className="text-sm text-gray-600">Turnout</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-purple-200 text-center">
                      <div className="text-2xl font-bold text-purple-600">1,309</div>
                      <div className="text-sm text-gray-600">Remaining</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Activity Logs */}
          <TabsContent value="logs">
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  System Activity Logs
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {logs.map((log) => (
                    <div key={log.id} className="flex items-start space-x-4 p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-200">
                      {getLogIcon(log.type)}
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{log.action}</p>
                        <p className="text-sm text-gray-600">{log.details}</p>
                        <p className="text-xs text-gray-500 mt-1">{log.timestamp.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings">
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  System Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-gray-700 font-medium">Election Name</Label>
                      <Input
                        defaultValue="Lok Sabha General Election 2024"
                        className="mt-1 border-blue-200 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700 font-medium">Election Type</Label>
                      <Input
                        defaultValue="Parliamentary Election"
                        className="mt-1 border-blue-200 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-gray-700 font-medium">Voting Start Date</Label>
                      <Input
                        type="datetime-local"
                        className="mt-1 border-blue-200 focus:border-blue-500"
                        defaultValue="2024-12-10T08:00"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700 font-medium">Voting End Date</Label>
                      <Input
                        type="datetime-local"
                        className="mt-1 border-blue-200 focus:border-blue-500"
                        defaultValue="2024-12-15T18:00"
                      />
                    </div>
                  </div>

                  <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-8 py-3">
                    <Save className="h-4 w-4 mr-2" />
                    Save Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
