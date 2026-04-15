import Common "common";

module {
  public type PaymentRecord = {
    orderId : Text;
    clientName : Text;
    clientEmail : Text;
    projectType : Text;
    amountPaid : Nat;
    createdAt : Common.Timestamp;
  };

  public type CreatePaymentInput = {
    clientName : Text;
    clientEmail : Text;
    projectType : Text;
    amount : Nat; // in cents, minimum 10000
  };
};
