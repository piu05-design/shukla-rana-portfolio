import List "mo:core/List";
import PortfolioMixin "mixins/portfolio-api";
import PaymentsMixin "mixins/payments-api";
import PortfolioTypes "types/portfolio";
import PaymentTypes "types/payments";

actor {
  let portfolioItems = List.empty<PortfolioTypes.PortfolioItem>();
  let caseStudies = List.empty<PortfolioTypes.CaseStudy>();
  let contactSubmissions = List.empty<PortfolioTypes.ContactSubmission>();
  let payments = List.empty<PaymentTypes.PaymentRecord>();

  include PortfolioMixin(
    portfolioItems,
    caseStudies,
    contactSubmissions,
  );

  include PaymentsMixin(payments);
};
