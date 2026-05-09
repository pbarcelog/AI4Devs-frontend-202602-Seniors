import { Request, Response } from 'express';
import { getCandidatesByPositionService, getInterviewFlowByPositionService } from '../../application/services/positionService';

/**
 * Handles retrieval of candidates associated with a position.
 *
 * Why: this endpoint provides a recruiter-ready projection while keeping
 * HTTP error translation separate from query logic in the service layer.
 *
 * @param req Express request with position id param.
 * @param res Express response with candidate list or error payload.
 */
export const getCandidatesByPosition = async (req: Request, res: Response) => {
    try {
        const positionId = parseInt(req.params.id);
        const candidates = await getCandidatesByPositionService(positionId);
        res.status(200).json(candidates);
    } catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: 'Error retrieving candidates', error: error.message });
        } else {
            res.status(500).json({ message: 'Error retrieving candidates', error: String(error) });
        }
    }
};

/**
 * Handles retrieval of a position interview flow definition.
 *
 * Why: clients depend on this flow to render and drive hiring stages
 * consistently, so controller response shape is kept stable here.
 *
 * @param req Express request with position id param.
 * @param res Express response with interview flow payload or errors.
 */
export const getInterviewFlowByPosition = async (req: Request, res: Response) => {
    try {
        const positionId = parseInt(req.params.id);
        const interviewFlow = await getInterviewFlowByPositionService(positionId);
        res.status(200).json({ interviewFlow });
    } catch (error) {
        if (error instanceof Error) {
            res.status(404).json({ message: 'Position not found', error: error.message });
        } else {
            res.status(500).json({ message: 'Server error', error: String(error) });
        }
    }
};