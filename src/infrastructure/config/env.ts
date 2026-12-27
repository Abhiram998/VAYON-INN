import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.string().default("3000"),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  const invalidKeys = Object.keys(z.flattenError(_env.error).fieldErrors);
  console.error(
    `Invalid environment variables: ${invalidKeys.length > 0 ? invalidKeys.join(", ") : "unknown configuration error"}`
  );
  throw new Error("Invalid environment variables");
}

export const env = _env.data;
