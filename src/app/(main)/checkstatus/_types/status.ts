export type UserStatus = "PENDING" | "ACTIVE" | "REJECTED";

export interface UserStatusData {
  name: string;
  phone: string;
  createdAt: string;
  status: UserStatus;
}
