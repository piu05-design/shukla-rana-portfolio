import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation } from "@tanstack/react-query";
import { createActor } from "../backend";

type PaymentActor = {
  createPaymentIntent: (
    clientName: string,
    clientEmail: string,
    projectType: string,
    amount: bigint,
  ) => Promise<string>;
  confirmPayment: (
    orderId: string,
    clientName: string,
    clientEmail: string,
    projectType: string,
    amountPaid: bigint,
  ) => Promise<void>;
};

export interface CreatePaymentIntentArgs {
  clientName: string;
  clientEmail: string;
  projectType: string;
  amount: number;
}

export function useCreatePaymentIntent() {
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (args: CreatePaymentIntentArgs): Promise<string> => {
      if (!actor) throw new Error("Actor not ready");
      const paymentActor = actor as unknown as PaymentActor;
      return paymentActor.createPaymentIntent(
        args.clientName,
        args.clientEmail,
        args.projectType,
        BigInt(args.amount),
      );
    },
  });
}

export function useConfirmPayment() {
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (args: {
      orderId: string;
      clientName: string;
      clientEmail: string;
      projectType: string;
      amountPaid: number;
    }): Promise<void> => {
      if (!actor) throw new Error("Actor not ready");
      const paymentActor = actor as unknown as PaymentActor;
      return paymentActor.confirmPayment(
        args.orderId,
        args.clientName,
        args.clientEmail,
        args.projectType,
        BigInt(args.amountPaid),
      );
    },
  });
}
