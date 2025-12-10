import { z } from "zod";

export const registerSchema = z.object({
    fullName: z.string().min(2, "Tên quá ngắn"),
    email: z.string().email("Email không hợp lệ"),
    password: z.string().min(6, "Tối thiểu 6 ký tự"),
    confirmPassword: z.string().min(6, "Tối thiểu 6 ký tự"),
});
