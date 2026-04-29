import { gql } from '@apollo/client';

// ==================== AUTHENTICATION QUERIES ====================
export const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        email
        fullName
        role
        institution
        status
      }
    }
  }
`;

export const SIGNUP = gql`
  mutation Signup($input: SignupInput!) {
    signup(input: $input) {
      token
      user {
        id
        email
        fullName
        role
        institution
        researchPurpose
        status
      }
    }
  }
`;

export const GET_CURRENT_USER = gql`
  query GetCurrentUser {
    me {
      id
      email
      fullName
      role
      institution
      status
      createdAt
    }
  }
`;

// ==================== PUBLIC QUERIES ====================
export const GET_PUBLIC_STATS = gql`
  query GetPublicStats {
    publicStats {
      totalAccidents
      totalDeaths
      totalInjuries
      byWilaya {
        wilaya
        accidents
        deaths
        injuries
      }
      byMonth {
        month
        year
        accidents
        deaths
        injuries
      }
      byYear {
        year
        accidents
        deaths
        injuries
      }
    }
  }
`;

export const GET_WILAYA_HEATMAP = gql`
  query GetWilayaHeatmap {
    wilayaHeatmap {
      wilaya
      accidents
      deaths
      injuries
    }
  }
`;

// ==================== ACCIDENT QUERIES ====================
export const GET_ACCIDENTS = gql`
  query GetAccidents($filters: AccidentFilters) {
    accidents(filters: $filters) {
      id
      date
      time
      timestamp
      wilaya
      commune
      location
      latitude
      longitude
      roadType
      weather
      vehicleType
      severity
      deaths
      injuries
      description
      createdAt
    }
  }
`;

export const GET_ACCIDENT_BY_ID = gql`
  query GetAccidentById($id: ID!) {
    accident(id: $id) {
      id
      date
      time
      timestamp
      wilaya
      commune
      location
      latitude
      longitude
      roadType
      weather
      vehicleType
      severity
      deaths
      injuries
      description
      createdAt
      updatedAt
    }
  }
`;

export const GET_ACCIDENT_STATS = gql`
  query GetAccidentStats($filters: AccidentFilters) {
    accidentStats(filters: $filters) {
      totalAccidents
      totalDeaths
      totalInjuries
      byWilaya {
        wilaya
        accidents
        deaths
        injuries
      }
      byMonth {
        month
        year
        accidents
        deaths
        injuries
      }
      byYear {
        year
        accidents
        deaths
        injuries
      }
    }
  }
`;

// ==================== ACCIDENT MUTATIONS ====================
export const CREATE_ACCIDENT = gql`
  mutation CreateAccident($input: CreateAccidentInput!) {
    createAccident(input: $input) {
      id
      date
      time
      wilaya
      location
      severity
      deaths
      injuries
    }
  }
`;

export const UPDATE_ACCIDENT = gql`
  mutation UpdateAccident($input: UpdateAccidentInput!) {
    updateAccident(input: $input) {
      id
      date
      time
      wilaya
      location
      severity
      deaths
      injuries
    }
  }
`;

export const DELETE_ACCIDENT = gql`
  mutation DeleteAccident($id: ID!) {
    deleteAccident(id: $id)
  }
`;

// ==================== USER MANAGEMENT QUERIES ====================
export const GET_PENDING_USERS = gql`
  query GetPendingUsers {
    pendingUsers {
      id
      email
      fullName
      institution
      researchPurpose
      status
      createdAt
    }
  }
`;

export const GET_ALL_USERS = gql`
  query GetAllUsers {
    users {
      id
      email
      fullName
      role
      institution
      status
      createdAt
    }
  }
`;

export const APPROVE_USER = gql`
  mutation ApproveUser($userId: ID!) {
    approveUser(userId: $userId) {
      id
      email
      fullName
      status
    }
  }
`;

export const REJECT_USER = gql`
  mutation RejectUser($userId: ID!) {
    rejectUser(userId: $userId)
  }
`;

export const DELETE_USER = gql`
  mutation DeleteUser($userId: ID!) {
    deleteUser(userId: $userId)
  }
`;

// ==================== DATA REQUEST QUERIES ====================
export const GET_DATA_REQUESTS = gql`
  query GetDataRequests($status: String) {
    dataRequests(status: $status) {
      id
      researcher {
        id
        email
        fullName
      }
      requestMessage
      status
      adminResponse
      createdAt
      updatedAt
    }
  }
`;

export const CREATE_DATA_REQUEST = gql`
  mutation CreateDataRequest($requestMessage: String!) {
    createDataRequest(requestMessage: $requestMessage) {
      id
      requestMessage
      status
      createdAt
    }
  }
`;

export const APPROVE_DATA_REQUEST = gql`
  mutation ApproveDataRequest($requestId: ID!, $adminResponse: String) {
    approveDataRequest(requestId: $requestId, adminResponse: $adminResponse) {
      id
      status
      adminResponse
    }
  }
`;

export const REJECT_DATA_REQUEST = gql`
  mutation RejectDataRequest($requestId: ID!, $adminResponse: String) {
    rejectDataRequest(requestId: $requestId, adminResponse: $adminResponse) {
      id
      status
      adminResponse
    }
  }
`;

// ==================== AI PREDICTION QUERIES ====================
export const GET_AI_PREDICTION = gql`
  query GetAIPrediction($input: AIPredictionInput!) {
    aiPrediction(input: $input) {
      riskScore
      confidence
      riskLevel
      riskFactors
      hotspots {
        name
        latitude
        longitude
        risk
      }
    }
  }
`;

// ==================== EXPORT QUERIES ====================
export const EXPORT_ACCIDENTS_CSV = gql`
  query ExportAccidentsCSV($filters: AccidentFilters) {
    exportAccidentsCSV(filters: $filters)
  }
`;

export const EXPORT_ACCIDENTS_JSON = gql`
  query ExportAccidentsJSON($filters: AccidentFilters) {
    exportAccidentsJSON(filters: $filters)
  }
`;
