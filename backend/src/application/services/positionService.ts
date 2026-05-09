import { PrismaClient } from '@prisma/client';
import { Position } from '../../domain/models/Position';

const prisma = new PrismaClient();

/**
 * Calculates candidate average interview score from interview records.
 *
 * Why: score aggregation is isolated here so all position candidate views use
 * the same scoring behavior and avoid drift across response mappers.
 *
 * @param interviews Interview records with optional score values.
 * @returns Average score, or 0 when no interviews exist.
 */
const calculateAverageScore = (interviews: any[]) => {
    if (interviews.length === 0) return 0;
    const totalScore = interviews.reduce((acc, interview) => acc + (interview.score || 0), 0);
    return totalScore / interviews.length;
};

/**
 * Retrieves candidates assigned to a position and maps a recruiter-focused view.
 *
 * Why: the UI needs candidate name, current step, and aggregate score in one
 * response to avoid multiple round-trips and duplicate mapping logic.
 *
 * @param positionId Position identifier.
 * @returns Candidate summaries for the position.
 * @throws Error When the query fails.
 */
export const getCandidatesByPositionService = async (positionId: number) => {
    try {
        const applications = await prisma.application.findMany({
            where: { positionId },
            include: {
                candidate: true,
                interviews: true,
                interviewStep: true
            }
        });

        return applications.map(app => ({
            fullName: `${app.candidate.firstName} ${app.candidate.lastName}`,
            currentInterviewStep: app.interviewStep.name,
            averageScore: calculateAverageScore(app.interviews),
            id: app.candidate.id,
            applicationId: app.id
        }));
    } catch (error) {
        console.error('Error retrieving candidates by position:', error);
        throw new Error('Error retrieving candidates by position');
    }
};

/**
 * Retrieves the interview flow configured for a position.
 *
 * Why: position progression depends on interview flow ordering, so returning
 * the flow with ordered steps keeps the process definition explicit for clients.
 *
 * @param positionId Position identifier.
 * @returns Position interview flow details including steps.
 * @throws Error When the position is not found.
 */
export const getInterviewFlowByPositionService = async (positionId: number) => {
    const positionWithInterviewFlow = await prisma.position.findUnique({
        where: { id: positionId },
        include: {
            interviewFlow: {
                include: {
                    interviewSteps: true
                }
            }
        }
    });

    if (!positionWithInterviewFlow) {
        throw new Error('Position not found');
    }

    // Formatear la respuesta para incluir el nombre de la posición y el flujo de entrevistas
    return {
        positionName: positionWithInterviewFlow.title,
        interviewFlow: {
            id: positionWithInterviewFlow.interviewFlow.id,
            description: positionWithInterviewFlow.interviewFlow.description,
            interviewSteps: positionWithInterviewFlow.interviewFlow.interviewSteps.map(step => ({
                id: step.id,
                interviewFlowId: step.interviewFlowId,
                interviewTypeId: step.interviewTypeId,
                name: step.name,
                orderIndex: step.orderIndex
            }))
        }
    };
};
