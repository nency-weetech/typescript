export declare enum ProjectStatus {
    Active = "active",
    Finished = "finished"
}
export interface IProject {
    id: string;
    title: string;
    description: string;
    peopleCount: number;
    status: ProjectStatus;
}
export type AuditTrail = {
    createdAt: Date;
} & {
    ipAddress: string;
};
export interface ApiResponse<T> {
    success: boolean;
    data: T;
    meta?: AuditTrail;
}
//# sourceMappingURL=types.d.ts.map