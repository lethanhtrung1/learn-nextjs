import z from "zod";

const configScheme = z.object({
    NEXT_PUBLIC_API_ENDPOINT: z.string(),
});

const configProject = configScheme.safeParse({
    NEXT_PUBLIC_API_ENDPOINT: process.env.NEXT_PUBLIC_API_ENDPOINT,
});

if (!configProject.success) {
    console.error(configProject.error.issues);
    throw new Error("Khai báo các giá trị trong file .env không hơp lệ");
}

const envConfig = configProject.data;
export default envConfig;
