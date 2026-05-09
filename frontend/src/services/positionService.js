const API_BASE_URL = 'http://localhost:3010';

const handleResponse = async (response) => {
  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const errorBody = await response.json();
      if (errorBody?.message) {
        message = errorBody.message;
      }
    } catch (_error) {
      // Keep fallback message when body is not JSON.
    }
    throw new Error(message);
  }

  return response.json();
};

export const fetchInterviewFlowByPositionId = async (positionId) => {
  const response = await fetch(`${API_BASE_URL}/position/${positionId}/interviewflow`);
  const data = await handleResponse(response);

  // Backend currently wraps payload as { interviewFlow: { positionName, interviewFlow } }.
  return data.interviewFlow ?? data;
};

export const fetchCandidatesByPositionId = async (positionId) => {
  const response = await fetch(`${API_BASE_URL}/position/${positionId}/candidates`);
  return handleResponse(response);
};

export const updateCandidateStage = async (candidateId, payload) => {
  const response = await fetch(`${API_BASE_URL}/candidates/${candidateId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  return handleResponse(response);
};
