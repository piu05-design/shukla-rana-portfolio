import List "mo:core/List";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import PaymentsLib "../lib/payments";
import Types "../types/payments";

mixin (
  payments : List.List<Types.PaymentRecord>,
) {
  type HttpMethod = { #get; #post; #head };
  type HttpHeader = { name : Text; value : Text };
  type HttpTransformArgs = { response : HttpResponse; context : Blob };
  type HttpResponse = {
    status : Nat;
    headers : [HttpHeader];
    body : Blob;
  };
  type HttpRequest = {
    url : Text;
    max_response_bytes : ?Nat64;
    headers : [HttpHeader];
    body : ?Blob;
    method : HttpMethod;
    transform : ?{ function : shared query (HttpTransformArgs) -> async HttpResponse; context : Blob };
  };

  let ic = actor "aaaaa-aa" : actor {
    http_request : HttpRequest -> async HttpResponse;
  };

  let stripeSecretKey : Text = "sk_test_placeholder";
  let stripeApiBase : Text = "https://api.stripe.com/v1";

  func urlEncode(s : Text) : Text {
    var result = s;
    result := result.replace(#text " ", "+");
    result := result.replace(#text "&", "%26");
    result := result.replace(#text "=", "%3D");
    result := result.replace(#text "#", "%23");
    result := result.replace(#text "%", "%25");
    result;
  };

  func extractJsonField(json : Text, field : Text) : ?Text {
    let target = "\"" # field # "\":\"";
    let parts = json.split(#text target).toArray();
    if (parts.size() < 2) {
      null;
    } else {
      let afterField = parts[1];
      let valueParts = afterField.split(#text "\"").toArray();
      if (valueParts.size() > 0) {
        ?valueParts[0];
      } else {
        null;
      };
    };
  };

  /// Strips response headers to make responses deterministic across replicas.
  public shared query func stripHeaders(args : HttpTransformArgs) : async HttpResponse {
    {
      status = args.response.status;
      headers = [];
      body = args.response.body;
    };
  };

  /// Creates a Stripe checkout session and returns the checkout URL.
  /// amount is in cents, minimum 10000 (i.e. $100).
  public shared func createPaymentIntent(
    clientName : Text,
    clientEmail : Text,
    projectType : Text,
    amount : Nat,
  ) : async Text {
    let encodedClientName = urlEncode(clientName);
    let encodedProjectType = urlEncode(projectType);
    let amountText = amount.toText();

    let successUrl = "https://yourapp.icp0.io/payment-success?orderId={CHECKOUT_SESSION_ID}&projectType=" # encodedProjectType # "&amount=" # amountText # "&clientName=" # encodedClientName;
    let cancelUrl = "https://yourapp.icp0.io/payment-cancelled";

    let formBody = "mode=payment"
      # "&payment_method_types[]=card"
      # "&line_items[0][price_data][currency]=usd"
      # "&line_items[0][price_data][unit_amount]=" # amountText
      # "&line_items[0][price_data][product_data][name]=" # urlEncode("Content Writing: " # projectType)
      # "&line_items[0][quantity]=1"
      # "&customer_email=" # urlEncode(clientEmail)
      # "&success_url=" # urlEncode(successUrl)
      # "&cancel_url=" # urlEncode(cancelUrl)
      # "&metadata[clientName]=" # encodedClientName
      # "&metadata[projectType]=" # encodedProjectType;

    let bodyBlob = formBody.encodeUtf8();

    let request : HttpRequest = {
      url = stripeApiBase # "/checkout/sessions";
      max_response_bytes = ?10_000;
      headers = [
        { name = "Authorization"; value = "Bearer " # stripeSecretKey },
        { name = "Content-Type"; value = "application/x-www-form-urlencoded" },
        { name = "Stripe-Version"; value = "2023-10-16" },
      ];
      body = ?bodyBlob;
      method = #post;
      transform = ?{
        function = stripHeaders;
        context = "";
      };
    };

    let response = await (with cycles = 100_000_000) ic.http_request(request);

    if (response.status < 200 or response.status >= 300) {
      Runtime.trap("Stripe API error: status " # response.status.toText());
    };

    let bodyText = switch (response.body.decodeUtf8()) {
      case (?t) { t };
      case (null) { Runtime.trap("Failed to decode Stripe response") };
    };

    let checkoutUrl = switch (extractJsonField(bodyText, "url")) {
      case (?url) { url };
      case (null) { Runtime.trap("Stripe response missing url: " # bodyText) };
    };

    checkoutUrl;
  };

  /// Called after Stripe payment success — stores the payment record.
  public shared func confirmPayment(
    orderId : Text,
    clientName : Text,
    clientEmail : Text,
    projectType : Text,
    amountPaid : Nat,
  ) : async () {
    let timestamp = Time.now();
    let _ = PaymentsLib.confirmPayment(
      payments,
      orderId,
      clientName,
      clientEmail,
      projectType,
      amountPaid,
      timestamp,
    );
  };

  /// Returns all payment records. For admin use only.
  public query func getPayments() : async [Types.PaymentRecord] {
    PaymentsLib.listPayments(payments);
  };
};
