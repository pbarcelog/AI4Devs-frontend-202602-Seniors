import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Badge, Card, Container, Spinner } from 'react-bootstrap';
import { ArrowLeft } from 'react-bootstrap-icons';
import { Link, useParams } from 'react-router-dom';
import {
  fetchCandidatesByPositionId,
  fetchInterviewFlowByPositionId,
  updateCandidateStage,
} from '../services/positionService';
import './Position.css';

const Position = () => {
  const { id } = useParams();
  const [positionName, setPositionName] = useState('');
  const [steps, setSteps] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [draggingCandidate, setDraggingCandidate] = useState(null);
  const [updatingCandidateId, setUpdatingCandidateId] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      setError('');

      try {
        const [flowData, candidatesData] = await Promise.all([
          fetchInterviewFlowByPositionId(id),
          fetchCandidatesByPositionId(id),
        ]);

        const orderedSteps = [...(flowData?.interviewFlow?.interviewSteps ?? [])].sort((a, b) => {
          if (a.orderIndex !== b.orderIndex) {
            return a.orderIndex - b.orderIndex;
          }
          return a.id - b.id;
        });

        setPositionName(flowData?.positionName ?? 'Position');
        setSteps(orderedSteps);
        setCandidates(Array.isArray(candidatesData) ? candidatesData : []);
      } catch (loadError) {
        setError(loadError.message || 'Error loading position process information.');
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [id]);

  const stepNameToId = useMemo(() => {
    const map = new Map();
    for (const step of steps) {
      map.set(step.name, step.id);
    }
    return map;
  }, [steps]);

  const candidatesByStep = useMemo(() => {
    const grouped = new Map();
    for (const step of steps) {
      grouped.set(step.name, []);
    }

    for (const candidate of candidates) {
      const stepCandidates = grouped.get(candidate.currentInterviewStep);
      if (stepCandidates) {
        stepCandidates.push(candidate);
      }
    }

    return grouped;
  }, [steps, candidates]);

  const renderScore = (averageScore) => {
    const safeScore = Number.isFinite(averageScore) ? averageScore : 0;
    const dots = Math.max(0, Math.min(5, Math.round(safeScore)));

    return (
      <div className="position-score">
        <span className="position-score-value">Score: {safeScore.toFixed(1)}</span>
        <div className="position-score-dots" aria-hidden="true">
          {Array.from({ length: dots }).map((_, index) => (
            <span key={index} className="position-score-dot" />
          ))}
        </div>
      </div>
    );
  };

  const handleDrop = async (targetStepName) => {
    if (!draggingCandidate) {
      return;
    }

    if (draggingCandidate.currentInterviewStep === targetStepName) {
      setDraggingCandidate(null);
      return;
    }

    const targetStepId = stepNameToId.get(targetStepName);
    if (!targetStepId) {
      setError('Cannot move candidate: target step is not valid.');
      setDraggingCandidate(null);
      return;
    }

    if (!draggingCandidate.id || !draggingCandidate.applicationId) {
      setError('Cannot move candidate: missing candidate/application identifiers from API.');
      setDraggingCandidate(null);
      return;
    }

    const previousCandidates = candidates;
    const updatedCandidates = candidates.map((candidate) =>
      candidate === draggingCandidate
        ? { ...candidate, currentInterviewStep: targetStepName }
        : candidate
    );

    setCandidates(updatedCandidates);
    setUpdatingCandidateId(draggingCandidate.id);
    setDraggingCandidate(null);
    setError('');

    try {
      await updateCandidateStage(draggingCandidate.id, {
        applicationId: draggingCandidate.applicationId,
        currentInterviewStep: targetStepId,
      });
    } catch (updateError) {
      setCandidates(previousCandidates);
      setError(updateError.message || 'Error updating candidate stage.');
    } finally {
      setUpdatingCandidateId(null);
    }
  };

  if (isLoading) {
    return (
      <Container className="mt-5">
        <div className="d-flex align-items-center gap-2">
          <Spinner animation="border" size="sm" />
          <span>Loading position process...</span>
        </div>
      </Container>
    );
  }

  if (error && steps.length === 0) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-5">
      <div className="position-header">
        <Link to="/positions" className="position-back-link" aria-label="Back to positions">
          <ArrowLeft />
        </Link>
        <h1 className="position-title">{positionName}</h1>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <div
        className="position-board"
        role="region"
        aria-label="Position interview process board"
        data-testid="position-kanban-board"
      >
        {steps.map((step) => (
          <section
            key={step.id}
            className="position-column"
            data-testid={`position-column-${step.id}`}
            data-step-name={step.name}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => handleDrop(step.name)}
          >
            <h2 className="position-column-title">{step.name}</h2>

            {(candidatesByStep.get(step.name) ?? []).map((candidate) => (
              <Card
                key={`${candidate.applicationId ?? 'unknown'}-${candidate.fullName}`}
                className="position-candidate-card"
                data-testid={`position-candidate-card-${candidate.applicationId ?? candidate.fullName}`}
                draggable={updatingCandidateId !== candidate.id}
                onDragStart={() => setDraggingCandidate(candidate)}
                onDragEnd={() => setDraggingCandidate(null)}
              >
                <Card.Body>
                  <Card.Title className="position-candidate-name">{candidate.fullName}</Card.Title>
                  {renderScore(candidate.averageScore)}
                  {updatingCandidateId === candidate.id && (
                    <Badge bg="info" className="mt-2">
                      Updating...
                    </Badge>
                  )}
                </Card.Body>
              </Card>
            ))}
          </section>
        ))}
      </div>
    </Container>
  );
};

export default Position;
