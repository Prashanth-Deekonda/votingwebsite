// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Voting {
    struct Candidate {
        uint256 id;
        string name;
        string party;
        uint256 voteCount;
    }
    
    struct Voter {
        bool hasVoted;
        uint256 votedFor;
    }
    
    address public admin;
    bool public electionActive;
    uint256 public candidateCount;
    
    mapping(uint256 => Candidate) public candidates;
    mapping(address => Voter) public voters;
    
    event VoteCast(address indexed voter, uint256 indexed candidateId);
    event CandidateAdded(uint256 indexed candidateId, string name, string party);
    event ElectionStarted();
    event ElectionStopped();
    
    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }
    
    modifier electionIsActive() {
        require(electionActive, "Election is not active");
        _;
    }
    
    modifier hasNotVoted() {
        require(!voters[msg.sender].hasVoted, "You have already voted");
        _;
    }
    
    constructor() {
        admin = msg.sender;
        electionActive = false;
        candidateCount = 0;
    }
    
    function addCandidate(string memory _name, string memory _party) public onlyAdmin {
        candidateCount++;
        candidates[candidateCount] = Candidate(candidateCount, _name, _party, 0);
        emit CandidateAdded(candidateCount, _name, _party);
    }
    
    function startElection() public onlyAdmin {
        require(!electionActive, "Election is already active");
        electionActive = true;
        emit ElectionStarted();
    }
    
    function stopElection() public onlyAdmin {
        require(electionActive, "Election is not active");
        electionActive = false;
        emit ElectionStopped();
    }
    
    function vote(uint256 _candidateId) public electionIsActive hasNotVoted {
        require(_candidateId > 0 && _candidateId <= candidateCount, "Invalid candidate ID");
        
        voters[msg.sender].hasVoted = true;
        voters[msg.sender].votedFor = _candidateId;
        candidates[_candidateId].voteCount++;
        
        emit VoteCast(msg.sender, _candidateId);
    }
    
    function getCandidate(uint256 _candidateId) public view returns (uint256, string memory, string memory, uint256) {
        require(_candidateId > 0 && _candidateId <= candidateCount, "Invalid candidate ID");
        Candidate memory candidate = candidates[_candidateId];
        return (candidate.id, candidate.name, candidate.party, candidate.voteCount);
    }
    
    function hasVoted(address _voter) public view returns (bool) {
        return voters[_voter].hasVoted;
    }
    
    function getVotedFor(address _voter) public view returns (uint256) {
        require(voters[_voter].hasVoted, "Voter has not voted yet");
        return voters[_voter].votedFor;
    }
    
    function getTotalVotes() public view returns (uint256) {
        uint256 totalVotes = 0;
        for (uint256 i = 1; i <= candidateCount; i++) {
            totalVotes += candidates[i].voteCount;
        }
        return totalVotes;
    }
    
    function getAllCandidates() public view returns (Candidate[] memory) {
        Candidate[] memory allCandidates = new Candidate[](candidateCount);
        for (uint256 i = 1; i <= candidateCount; i++) {
            allCandidates[i-1] = candidates[i];
        }
        return allCandidates;
    }
}
