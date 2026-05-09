import { Request, Response } from 'express';
import { addCandidate, findCandidateById, updateCandidateStage } from '../../application/services/candidateService';

/**
 * Handles candidate creation requests.
 *
 * Why: this controller keeps HTTP concerns (status codes and payload shape)
 * separate from candidate creation business logic in the service layer.
 *
 * @param req Express request containing candidate payload.
 * @param res Express response with creation result or validation errors.
 */
export const addCandidateController = async (req: Request, res: Response) => {
    try {
        const candidateData = req.body;
        const candidate = await addCandidate(candidateData);
        res.status(201).json({ message: 'Candidate added successfully', data: candidate });
    } catch (error: unknown) {
        if (error instanceof Error) {
            res.status(400).json({ message: 'Error adding candidate', error: error.message });
        } else {
            res.status(400).json({ message: 'Error adding candidate', error: 'Unknown error' });
        }
    }
};

/**
 * Handles candidate lookup by identifier.
 *
 * Why: normalizing id parsing and not-found responses at controller level keeps
 * API behavior predictable while delegating retrieval details to the service.
 *
 * @param req Express request with candidate id in params.
 * @param res Express response with candidate data or error response.
 */
export const getCandidateById = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }
        const candidate = await findCandidateById(id);
        if (!candidate) {
            return res.status(404).json({ error: 'Candidate not found' });
        }
        res.json(candidate);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

/**
 * Handles interview stage updates for a candidate application.
 *
 * Why: stage updates require strict request validation before reaching service
 * logic to prevent invalid interview flow transitions from malformed payloads.
 *
 * @param req Express request with candidate id and stage update payload.
 * @param res Express response with updated application stage or errors.
 */
export const updateCandidateStageController = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        const { applicationId, currentInterviewStep } = req.body;
        const applicationIdNumber = parseInt(applicationId);
        if (isNaN(applicationIdNumber)) {
            return res.status(400).json({ error: 'Invalid position ID format' });
        }
        const currentInterviewStepNumber = parseInt(currentInterviewStep);
        if (isNaN(currentInterviewStepNumber)) {
            return res.status(400).json({ error: 'Invalid currentInterviewStep format' });
        }
        const updatedCandidate = await updateCandidateStage(id, applicationIdNumber, currentInterviewStepNumber);
        res.status(200).json({ message: 'Candidate stage updated successfully', data: updatedCandidate });
    } catch (error: unknown) {
        if (error instanceof Error) {
            if (error.message === 'Error: Application not found') {
                res.status(404).json({ message: 'Application not found', error: error.message });
            } else {
                res.status(400).json({ message: 'Error updating candidate stage', error: error.message });
            }
        } else {
            res.status(500).json({ message: 'Error updating candidate stage', error: 'Unknown error' });
        }
    }
};
export { addCandidate };
