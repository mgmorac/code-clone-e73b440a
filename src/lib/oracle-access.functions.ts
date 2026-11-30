// Thin RPC wrapper for the buyer-provisioning server helper. Keep this file
// to declarations + imports only; runtime logic lives in oracle-access.server.
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { provisionOracleBuyer as provision } from "./oracle-access.server";

export const provisionOracleBuyer = createServerFn({ method: "POST" })
  .validator((data) =>
    z
      .object({
        email: z.string().email(),
        name: z.string().optional(),
        orderId: z.string().min(1),
        amount: z.number().optional(),
        currency: z.string().optional(),
      })
      .parse(data),
  )
  .handler(async ({ data }) => provision(data));
