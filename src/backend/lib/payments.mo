import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/payments";

module {
  /// Creates a new PaymentRecord and appends it to the store.
  /// Returns the stored record.
  public func confirmPayment(
    payments : List.List<Types.PaymentRecord>,
    orderId : Text,
    clientName : Text,
    clientEmail : Text,
    projectType : Text,
    amountPaid : Nat,
    timestamp : Int,
  ) : Types.PaymentRecord {
    let record : Types.PaymentRecord = {
      orderId = orderId;
      clientName = clientName;
      clientEmail = clientEmail;
      projectType = projectType;
      amountPaid = amountPaid;
      createdAt = timestamp;
    };
    payments.add(record);
    record;
  };

  /// Returns all payment records as an immutable array.
  public func listPayments(
    payments : List.List<Types.PaymentRecord>,
  ) : [Types.PaymentRecord] {
    payments.toArray();
  };
};
