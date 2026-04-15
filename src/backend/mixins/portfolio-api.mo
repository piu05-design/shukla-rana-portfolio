import List "mo:core/List";
import PortfolioLib "../lib/portfolio";
import Types "../types/portfolio";

mixin (
  portfolioItems : List.List<Types.PortfolioItem>,
  caseStudies : List.List<Types.CaseStudy>,
  contactSubmissions : List.List<Types.ContactSubmission>,
) {
  public query func getPortfolioItems() : async [Types.PortfolioItem] {
    Runtime.trap("not implemented");
  };

  public query func getCaseStudies() : async [Types.CaseStudy] {
    Runtime.trap("not implemented");
  };

  public query func getContactSubmissions() : async [Types.ContactSubmission] {
    Runtime.trap("not implemented");
  };

  public shared func submitContact(input : Types.ContactInput) : async Nat {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func addPortfolioItem(item : Types.PortfolioItem) : async Nat {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func addCaseStudy(study : Types.CaseStudy) : async Nat {
    Runtime.trap("not implemented");
  };
};
