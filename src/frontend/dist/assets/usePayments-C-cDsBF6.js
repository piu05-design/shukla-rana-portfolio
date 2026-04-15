import "./index-1C2OYTDk.js";
import { u as useActor, a as useMutation, c as createActor } from "./backend-CQ4vI7g1.js";
function useCreatePaymentIntent() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Actor not ready");
      const paymentActor = actor;
      return paymentActor.createPaymentIntent(
        args.clientName,
        args.clientEmail,
        args.projectType,
        BigInt(args.amount)
      );
    }
  });
}
function useConfirmPayment() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Actor not ready");
      const paymentActor = actor;
      return paymentActor.confirmPayment(
        args.orderId,
        args.clientName,
        args.clientEmail,
        args.projectType,
        BigInt(args.amountPaid)
      );
    }
  });
}
export {
  useConfirmPayment as a,
  useCreatePaymentIntent as u
};
