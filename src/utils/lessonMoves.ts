export const isLessonAnswer = (move: { kind: string; slip?: boolean }) => move.kind !== 'deviation' && !move.slip
