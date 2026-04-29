import { useMutation, useQuery, useLazyQuery } from '@apollo/client';
import {
  LOGIN,
  SIGNUP,
  GET_CURRENT_USER,
  GET_PUBLIC_STATS,
  GET_WILAYA_HEATMAP,
  GET_ACCIDENTS,
  GET_ACCIDENT_BY_ID,
  GET_ACCIDENT_STATS,
  CREATE_ACCIDENT,
  UPDATE_ACCIDENT,
  DELETE_ACCIDENT,
  GET_PENDING_USERS,
  GET_ALL_USERS,
  APPROVE_USER,
  REJECT_USER,
  DELETE_USER,
  GET_DATA_REQUESTS,
  CREATE_DATA_REQUEST,
  APPROVE_DATA_REQUEST,
  REJECT_DATA_REQUEST,
  GET_AI_PREDICTION,
  EXPORT_ACCIDENTS_CSV,
  EXPORT_ACCIDENTS_JSON,
} from './queries';
import type {
  LoginInput,
  SignupInput,
  AccidentFilters,
  CreateAccidentInput,
  UpdateAccidentInput,
  AIPredictionInput,
} from './types';

// ==================== AUTHENTICATION HOOKS ====================
export const useLogin = () => {
  const [login, { data, loading, error }] = useMutation(LOGIN);

  const handleLogin = async (input: LoginInput) => {
    const result = await login({ variables: input });
    if (result.data?.login?.token) {
      localStorage.setItem('auth_token', result.data.login.token);
    }
    return result;
  };

  return { login: handleLogin, data, loading, error };
};

export const useSignup = () => {
  const [signup, { data, loading, error }] = useMutation(SIGNUP);

  const handleSignup = async (input: SignupInput) => {
    const result = await signup({ variables: { input } });
    if (result.data?.signup?.token) {
      localStorage.setItem('auth_token', result.data.signup.token);
    }
    return result;
  };

  return { signup: handleSignup, data, loading, error };
};

export const useCurrentUser = () => {
  return useQuery(GET_CURRENT_USER, {
    skip: !localStorage.getItem('auth_token'),
  });
};

export const useLogout = () => {
  const logout = () => {
    localStorage.removeItem('auth_token');
    window.location.href = '/';
  };
  return { logout };
};

// ==================== PUBLIC DATA HOOKS ====================
export const usePublicStats = () => {
  return useQuery(GET_PUBLIC_STATS);
};

export const useWilayaHeatmap = () => {
  return useQuery(GET_WILAYA_HEATMAP);
};

// ==================== ACCIDENT HOOKS ====================
export const useAccidents = (filters?: AccidentFilters) => {
  return useQuery(GET_ACCIDENTS, {
    variables: { filters },
  });
};

export const useAccidentById = (id: string) => {
  return useQuery(GET_ACCIDENT_BY_ID, {
    variables: { id },
    skip: !id,
  });
};

export const useAccidentStats = (filters?: AccidentFilters) => {
  return useQuery(GET_ACCIDENT_STATS, {
    variables: { filters },
  });
};

export const useCreateAccident = () => {
  const [createAccident, { data, loading, error }] = useMutation(CREATE_ACCIDENT, {
    refetchQueries: [{ query: GET_ACCIDENTS }, { query: GET_PUBLIC_STATS }],
  });

  const handleCreate = async (input: CreateAccidentInput) => {
    return await createAccident({ variables: { input } });
  };

  return { createAccident: handleCreate, data, loading, error };
};

export const useUpdateAccident = () => {
  const [updateAccident, { data, loading, error }] = useMutation(UPDATE_ACCIDENT, {
    refetchQueries: [{ query: GET_ACCIDENTS }],
  });

  const handleUpdate = async (input: UpdateAccidentInput) => {
    return await updateAccident({ variables: { input } });
  };

  return { updateAccident: handleUpdate, data, loading, error };
};

export const useDeleteAccident = () => {
  const [deleteAccident, { data, loading, error }] = useMutation(DELETE_ACCIDENT, {
    refetchQueries: [{ query: GET_ACCIDENTS }, { query: GET_PUBLIC_STATS }],
  });

  const handleDelete = async (id: string) => {
    return await deleteAccident({ variables: { id } });
  };

  return { deleteAccident: handleDelete, data, loading, error };
};

// ==================== USER MANAGEMENT HOOKS ====================
export const usePendingUsers = () => {
  return useQuery(GET_PENDING_USERS);
};

export const useAllUsers = () => {
  return useQuery(GET_ALL_USERS);
};

export const useApproveUser = () => {
  const [approveUser, { data, loading, error }] = useMutation(APPROVE_USER, {
    refetchQueries: [{ query: GET_PENDING_USERS }],
  });

  const handleApprove = async (userId: string) => {
    return await approveUser({ variables: { userId } });
  };

  return { approveUser: handleApprove, data, loading, error };
};

export const useRejectUser = () => {
  const [rejectUser, { data, loading, error }] = useMutation(REJECT_USER, {
    refetchQueries: [{ query: GET_PENDING_USERS }],
  });

  const handleReject = async (userId: string) => {
    return await rejectUser({ variables: { userId } });
  };

  return { rejectUser: handleReject, data, loading, error };
};

export const useDeleteUser = () => {
  const [deleteUser, { data, loading, error }] = useMutation(DELETE_USER, {
    refetchQueries: [{ query: GET_ALL_USERS }],
  });

  const handleDelete = async (userId: string) => {
    return await deleteUser({ variables: { userId } });
  };

  return { deleteUser: handleDelete, data, loading, error };
};

// ==================== DATA REQUEST HOOKS ====================
export const useDataRequests = (status?: string) => {
  return useQuery(GET_DATA_REQUESTS, {
    variables: { status },
  });
};

export const useCreateDataRequest = () => {
  const [createDataRequest, { data, loading, error }] = useMutation(CREATE_DATA_REQUEST, {
    refetchQueries: [{ query: GET_DATA_REQUESTS }],
  });

  const handleCreate = async (requestMessage: string) => {
    return await createDataRequest({ variables: { requestMessage } });
  };

  return { createDataRequest: handleCreate, data, loading, error };
};

export const useApproveDataRequest = () => {
  const [approveDataRequest, { data, loading, error }] = useMutation(APPROVE_DATA_REQUEST, {
    refetchQueries: [{ query: GET_DATA_REQUESTS }],
  });

  const handleApprove = async (requestId: string, adminResponse?: string) => {
    return await approveDataRequest({ variables: { requestId, adminResponse } });
  };

  return { approveDataRequest: handleApprove, data, loading, error };
};

export const useRejectDataRequest = () => {
  const [rejectDataRequest, { data, loading, error }] = useMutation(REJECT_DATA_REQUEST, {
    refetchQueries: [{ query: GET_DATA_REQUESTS }],
  });

  const handleReject = async (requestId: string, adminResponse?: string) => {
    return await rejectDataRequest({ variables: { requestId, adminResponse } });
  };

  return { rejectDataRequest: handleReject, data, loading, error };
};

// ==================== AI PREDICTION HOOKS ====================
export const useAIPrediction = () => {
  const [getPrediction, { data, loading, error }] = useLazyQuery(GET_AI_PREDICTION);

  const predict = async (input: AIPredictionInput) => {
    return await getPrediction({ variables: { input } });
  };

  return { predict, prediction: data?.aiPrediction, loading, error };
};

// ==================== EXPORT HOOKS ====================
export const useExportCSV = () => {
  const [exportCSV, { data, loading, error }] = useLazyQuery(EXPORT_ACCIDENTS_CSV);

  const handleExport = async (filters?: AccidentFilters) => {
    const result = await exportCSV({ variables: { filters } });
    if (result.data?.exportAccidentsCSV) {
      // Download the CSV
      const blob = new Blob([result.data.exportAccidentsCSV], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `accidents-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    }
    return result;
  };

  return { exportCSV: handleExport, data, loading, error };
};

export const useExportJSON = () => {
  const [exportJSON, { data, loading, error }] = useLazyQuery(EXPORT_ACCIDENTS_JSON);

  const handleExport = async (filters?: AccidentFilters) => {
    const result = await exportJSON({ variables: { filters } });
    if (result.data?.exportAccidentsJSON) {
      // Download the JSON
      const blob = new Blob([result.data.exportAccidentsJSON], { type: 'application/json' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `accidents-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      window.URL.revokeObjectURL(url);
    }
    return result;
  };

  return { exportJSON: handleExport, data, loading, error };
};
